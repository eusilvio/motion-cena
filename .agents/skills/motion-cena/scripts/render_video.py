# /// script
# requires-python = ">=3.10"
# dependencies = []
# ///
"""Render a HyperFrames project using the GPU: on this machine or on Google Colab.

Usage:
  uv run render_video.py projects/<slug>/video -o creatives/reels/<slug>-<preset>.mp4
  uv run render_video.py projects/<slug>/video -o out.mp4 --on colab [--colab-gpu T4]
  uv run render_video.py --check [--on colab]      # what is ready; renders nothing, creates no session

Any other option goes straight to `hyperframes render` (--quality draft, --fps 60, --workers 2,
-c compositions/x.html, relative to the project folder).

local (default): HyperFrames probes the GPU by itself. On Linux over SSH, without a graphical login,
/dev/dri/renderD* is often closed and it silently falls back to the CPU: this script opens it through
`sg` when the user is already in the group, or prints the command that fixes it.

colab: packs the project folder, creates a GPU session, renders, downloads the video and ALWAYS stops
the session. Needs Google's `colab` CLI logged in, an Ed25519 SSH key and usually paid compute units.
Setup: references/render-gpu.md. Never uploaded: .env*, keys, node_modules, .git, earlier renders.
Environment: COLAB_AUTH (oauth2 | adc), COLAB_SSH_KEY.

HyperFrames version: the one pinned in the project's package.json, else the ref in skills-lock.json.
"""
from __future__ import annotations

import argparse
import fnmatch
import glob
import json
import os
import re
import shlex
import shutil
import signal
import subprocess
import sys
import tarfile
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[4]
REMOTE_SCRIPT = Path(__file__).resolve().parent / "render_colab_remote.sh"
SKIP_DIRS = {"node_modules", ".git", ".hyperframes", "__pycache__", ".venv"}
SKIP_TOP = {"renders", "snapshots", "out"}  # generated, only at the project root
SECRETS = (".env", ".env.*", "*.pem", "*.key", "*.p12", "id_rsa*", "id_ed25519*", ".npmrc", ".netrc",
           "application_default_credentials.json")


def say(text: str) -> None:
    print(text, flush=True)


def hyperframes_package(project: Path) -> str:
    pkg = project / "package.json"
    if pkg.is_file():
        text = pkg.read_text(encoding="utf-8")
        m = re.search(r"hyperframes@(\d[\w.\-]*)", text)
        if m:
            return f"hyperframes@{m.group(1)}"
        try:
            data = json.loads(text)
        except ValueError:
            data = {}
        for section in ("dependencies", "devDependencies"):
            v = (data.get(section) or {}).get("hyperframes")
            if v and re.match(r"[\^~=v]*\d", v):
                return "hyperframes@" + re.sub(r"^[\^~=v]+", "", v)
    lock = REPO / "skills-lock.json"
    if lock.is_file():
        ref = json.loads(lock.read_text(encoding="utf-8"))["skills"]["hyperframes"]["ref"]
        return "hyperframes@" + ref.lstrip("v")
    return "hyperframes"


# ── local ────────────────────────────────────────────────────────────────

def linux_gpu(nodes: list[str] | None = None) -> tuple[str, str | None]:
    """(state, group) of the render nodes: ok | none | sg (group usable through sg) | denied."""
    nodes = sorted(glob.glob("/dev/dri/renderD*")) if nodes is None else nodes
    if not nodes:
        return "none", None
    if any(os.access(n, os.R_OK | os.W_OK) for n in nodes):
        return "ok", None
    import grp
    import pwd
    me = pwd.getpwuid(os.getuid())
    group = None
    for node in nodes:
        try:
            g = grp.getgrgid(os.stat(node).st_gid)
        except KeyError:
            continue
        group = group or g.gr_name
        if (me.pw_name in g.gr_mem or me.pw_gid == g.gr_gid) and shutil.which("sg"):
            return "sg", g.gr_name
    return "denied", group


def gpu_report(state: str, group: str | None) -> str:
    return {
        "ok": "GPU: /dev/dri is accessible; HyperFrames probes it on launch.",
        "none": "GPU: no /dev/dri/renderD* on this machine; Chrome draws on the CPU unless it finds another driver.",
        "sg": f"GPU: this session lacks the '{group}' group; opening the GPU through sg.",
        "denied": "GPU: found, but this user cannot open it, so Chrome will draw on the CPU. To fix it, run "
                  f"`sudo usermod -aG {group or 'render'} $USER` and render again.",
    }[state]


def render_local(project: Path, out: Path, extra: list[str]) -> int:
    npx = shutil.which("npx")  # on Windows it is npx.cmd, which subprocess does not find by bare name
    if not npx:
        raise SystemExit("npx not found: install Node 22+ (https://nodejs.org)")
    cmd = [npx, "--yes", hyperframes_package(project), "render", "-o", str(out), *extra]
    if sys.platform.startswith("linux"):
        state, group = linux_gpu()
        say(gpu_report(state, group))
        if state == "sg":
            cmd = ["sg", group, "-c", shlex.join(cmd)]
    return subprocess.run(cmd, cwd=project).returncode


# ── colab ────────────────────────────────────────────────────────────────

def is_secret(name: str) -> bool:
    return any(fnmatch.fnmatch(name.lower(), p) for p in SECRETS)


def files_to_send(project: Path) -> tuple[list[tuple[Path, str]], list[str]]:
    """((file, name in the package) sorted, secrets left out). Links to files are sent as real files."""
    files, secrets = [], []
    for base, dirs, names in os.walk(project):
        rel = Path(base).relative_to(project)
        top = rel == Path(".")
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not (top and d in SKIP_TOP))
        for d in dirs:
            if (Path(base) / d).is_symlink():
                raise SystemExit(f"{rel / d} is a link to a folder and would be missing on Colab: "
                                 "copy the folder into the project.")
        for name in sorted(names):
            path = Path(base) / name
            if is_secret(name) or is_secret(path.resolve().name):
                secrets.append((rel / name).as_posix())
            elif not path.is_file():
                raise SystemExit(f"{rel / name} is a broken link or not a regular file.")
            else:
                files.append((path, (rel / name).as_posix()))
    return files, secrets


def has_option(extra: list[str], *names: str) -> bool:
    return any(a == n or a.startswith(n + "=") for a in extra for n in names)


def remote_args(ext: str, extra: list[str]) -> list[str]:
    args = ["render", "-o", f"/content/output{ext}"]
    if ext == ".mp4" and not has_option(extra, "--gpu", "--no-gpu"):
        args.append("--gpu")  # NVENC
    if not has_option(extra, "--workers", "-w"):
        args += ["--workers", "1"]  # the T4 runtime has 2 vCPUs
    if not has_option(extra, "--player-ready-timeout"):
        args += ["--player-ready-timeout", "300000"]
    return args + extra


class Colab:
    def __init__(self, auth: str | None, key: str | None):
        if sys.platform == "win32":
            raise SystemExit("Google's colab CLI does not support native Windows: run this inside WSL 2 "
                             "(setup in references/render-gpu.md). Rendering on this machine works here.")
        exe = shutil.which("colab")
        if not exe:
            raise SystemExit("colab CLI not found: `uv tool install google-colab-cli` "
                             "(setup in references/render-gpu.md)")
        self.base = [exe, *([f"--auth={auth}"] if auth else [])]
        self.key = self.find_key(key)

    @staticmethod
    def find_key(key: str | None) -> Path:
        ssh = Path.home() / ".ssh"
        options = [Path(key).expanduser()] if key else [ssh / "colab_ed25519", ssh / "id_ed25519"]
        for path in options:
            if path.is_file():
                return path
        raise SystemExit(f"SSH key not found ({options[0]}). Create one just for Colab: "
                         "ssh-keygen -t ed25519 -f ~/.ssh/colab_ed25519 -C colab-render")

    def check_login(self) -> str:
        # stdin closed: without a login the CLI asks for a code, and an agent would wait forever
        try:
            p = subprocess.run([*self.base, "sessions"], stdin=subprocess.DEVNULL, capture_output=True,
                               text=True, encoding="utf-8", errors="replace", timeout=90)
        except subprocess.TimeoutExpired:
            p = None
        if p is None or p.returncode != 0:
            tail = "\n".join((p.stdout + p.stderr).strip().splitlines()[-5:]) if p else "no answer in 90 s"
            raise SystemExit(f"colab is not logged in. Run `{shlex.join(self.base)} sessions` in a terminal, "
                             f"approve the access and try again.\n{tail}")
        return p.stdout.strip()

    def run(self, step: str, *args: str) -> None:
        p = subprocess.run([*self.base, *args], stdin=subprocess.DEVNULL)
        if p.returncode != 0:
            raise SystemExit(f"Colab: {step} failed (exit {p.returncode}).")

    def stop(self, session: str) -> None:
        cmd = [*self.base, "stop", "-s", session]
        try:
            ok = subprocess.run(cmd, stdin=subprocess.DEVNULL, capture_output=True, timeout=120).returncode == 0
        except subprocess.TimeoutExpired:
            ok = False
        if ok:
            say(f"Colab: session {session} stopped.")
        else:
            say(f"WARNING: could not confirm that session {session} stopped; it may keep using compute units.\n"
                f"  Check: {shlex.join([*self.base, 'sessions'])}\n  Stop:  {shlex.join(cmd)}")


def render_colab(project: Path, out: Path, extra: list[str], gpu: str, colab: Colab) -> int:
    started = time.monotonic()
    files, secrets = files_to_send(project)
    if secrets:
        say(f"Colab: not sending {', '.join(secrets)}")
    colab.check_login()
    session = f"motion-cena-{time.strftime('%H%M%S')}-{os.getpid()}"
    ext = out.suffix.lower() or ".mp4"
    partial = out.with_name(f".{out.stem}.partial{ext}")

    def interrupted(signum, _frame):
        raise SystemExit(128 + signum)

    signals = [getattr(signal, n) for n in ("SIGINT", "SIGTERM", "SIGHUP") if hasattr(signal, n)]
    previous = {s: signal.signal(s, interrupted) for s in signals}
    try:
        with tempfile.TemporaryDirectory(prefix="motion-cena-") as tmp:
            package, job = Path(tmp) / "job.tgz", Path(tmp) / "job.args"
            with tarfile.open(package, "w:gz", dereference=True) as tar:
                for path, name in files:
                    tar.add(path, arcname=name, recursive=False)
            # one argument per line: nothing from the command line goes through the remote shell
            job.write_text("\n".join([hyperframes_package(project), *remote_args(ext, extra)]) + "\n",
                           encoding="utf-8", newline="\n")
            say(f"Colab: {len(files)} files, {package.stat().st_size / 1e6:.1f} MB; "
                f"creating session {session} ({gpu})")
            try:
                colab.run("creating the session", "new", "-s", session, "--gpu", gpu)
                for local, remote in ((package, "job.tgz"), (job, "job.args"), (REMOTE_SCRIPT, "render.sh")):
                    colab.run(f"uploading {remote}", "upload", "-s", session, str(local), f"/content/{remote}")
                colab.run("the render", "ssh", "-s", session, "-i", str(colab.key), "--",
                          "bash", "/content/render.sh")
                colab.run("the download", "download", "-s", session, f"/content/output{ext}", str(partial))
            finally:
                for s in signals:  # a second signal must not interrupt the stop
                    signal.signal(s, signal.SIG_IGN)
                colab.stop(session)
        if not partial.is_file() or partial.stat().st_size == 0:
            raise SystemExit("Colab: the downloaded video is empty.")
        partial.replace(out)
    finally:
        partial.unlink(missing_ok=True)
        for s, handler in previous.items():
            signal.signal(s, handler)
    say(f"Colab: {out} ready in {time.monotonic() - started:.0f} s (upload, install, render and download)")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter,
                                 allow_abbrev=False)
    ap.add_argument("project", nargs="?", type=Path, help="HyperFrames project folder (put it first)")
    ap.add_argument("-o", "--output", type=Path)
    ap.add_argument("--on", choices=("local", "colab"), default="local")
    ap.add_argument("--check", action="store_true", help="report what is ready, without rendering")
    ap.add_argument("--colab-gpu", default="T4", help="T4 (default), L4, A100...")
    ap.add_argument("--colab-auth", default=os.environ.get("COLAB_AUTH"), choices=("oauth2", "adc"))
    ap.add_argument("--colab-key", default=os.environ.get("COLAB_SSH_KEY"))
    a, extra = ap.parse_known_args()

    if a.check:
        if a.on == "colab":
            colab = Colab(a.colab_auth, a.colab_key)
            say(f"Colab: CLI and login ok, SSH key {colab.key}\n{colab.check_login()}")
        elif sys.platform.startswith("linux"):
            say(gpu_report(*linux_gpu()))
        else:
            say("GPU: HyperFrames probes it on launch; the render summary says which one it used.")
        return 0

    if not a.project or not a.output:
        ap.error("the project folder and -o are required")
    project, out = a.project.resolve(), a.output.resolve()
    if not project.is_dir():
        ap.error(f"folder not found: {a.project}")
    if any("\n" in x for x in extra):
        ap.error("options cannot contain line breaks")
    out.parent.mkdir(parents=True, exist_ok=True)
    if a.on == "colab":
        return render_colab(project, out, extra, a.colab_gpu, Colab(a.colab_auth, a.colab_key))
    return render_local(project, out, extra)


if __name__ == "__main__":
    sys.exit(main())
