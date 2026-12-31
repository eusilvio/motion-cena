"""render_video.py: fake `npx`, `sg` and `colab` first on PATH, so nothing renders and no session is created."""
import json
import os
import signal
import subprocess
import sys
import tarfile
import time

import pytest

from conftest import REPO, SCRIPTS, load_script, read_json, run_script

rv = load_script("render_video.py")
LOCK_REF = read_json(REPO / "skills-lock.json")["skills"]["hyperframes"]["ref"].lstrip("v")
pytestmark = pytest.mark.skipif(os.name == "nt", reason="the fake commands are shell scripts")

FAKE = '''#!{python}
import json, os, shutil, sys, time
from pathlib import Path
name, args = Path(sys.argv[0]).name, sys.argv[1:]
with open(os.environ["FAKE_LOG"], "a") as f:
    f.write(json.dumps([name, *args]) + "\\n")
sub = next((a for a in args if not a.startswith("-")), "")
if name == "npx":
    Path(args[args.index("-o") + 1]).write_bytes(b"local")
if name == "colab":
    if sub == "upload":
        shutil.copy(args[-2], Path(os.environ["FAKE_REMOTE"]) / Path(args[-1]).name)
    if sub == "ssh" and os.environ.get("FAKE_SLOW"):
        time.sleep(60)
    if sub == "download":
        Path(args[-1]).write_bytes(b"from colab")
    if sub == os.environ.get("FAKE_FAIL"):
        sys.exit(3)
'''


@pytest.fixture
def fake(tmp_path):
    bindir, remote, project = tmp_path / "bin", tmp_path / "remote", tmp_path / "my video"
    for d in (bindir, remote, project / "assets"):
        d.mkdir(parents=True)
    for name in ("npx", "colab"):
        (bindir / name).write_text(FAKE.replace("{python}", sys.executable), encoding="utf-8")
        (bindir / name).chmod(0o755)
    (project / "index.html").write_text("<!doctype html>", encoding="utf-8")
    (project / "assets" / "mix.wav").write_bytes(b"RIFF")
    key = tmp_path / "key"
    key.write_text("fake", encoding="utf-8")
    log = tmp_path / "calls.jsonl"
    env = {**os.environ, "PATH": f"{bindir}{os.pathsep}{os.environ['PATH']}", "FAKE_LOG": str(log),
           "FAKE_REMOTE": str(remote), "COLAB_SSH_KEY": str(key)}
    env.pop("COLAB_AUTH", None)

    class Fake:
        out = tmp_path / "creatives" / "piece.mp4"

        def run(self, *args, check=True, **extra):
            return run_script("render_video.py", *args, check=check, env={**env, **extra})

        def calls(self):
            return [json.loads(x) for x in log.read_text().splitlines()] if log.exists() else []

        def steps(self):
            return [next(a for a in c[1:] if not a.startswith("-")) for c in self.calls() if c[0] == "colab"]

    f = Fake()
    f.project, f.remote, f.env = project, remote, env
    return f


def test_local_passes_options_through_and_uses_the_pinned_version(fake):
    (fake.project / "package.json").write_text('{"scripts": {"render": "npx hyperframes@0.8.181 render"}}')
    fake.run(fake.project, "-o", fake.out, "--quality", "draft", "--fps", "60")
    assert fake.out.read_bytes() == b"local"
    assert fake.calls() == [["npx", "--yes", "hyperframes@0.8.181", "render", "-o", str(fake.out),
                             "--quality", "draft", "--fps", "60"]]


def test_colab_full_cycle(fake):
    (fake.project / "node_modules").mkdir()
    (fake.project / "node_modules" / "x.js").write_text("")
    (fake.project / ".env.local").write_text("ELEVENLABS_API_KEY=x")
    (fake.project / "renders").mkdir()
    (fake.project / "renders" / "old.mp4").write_bytes(b"old")
    (fake.project / "assets" / "renders").mkdir()  # only the root one is generated
    (fake.project / "assets" / "renders" / "a.png").write_bytes(b"png")
    proc = fake.run(fake.project, "-o", fake.out, "--on", "colab", "-c", "compositions/a b;c.html",
                    COLAB_AUTH="adc")
    assert fake.out.read_bytes() == b"from colab"
    assert [p.name for p in fake.out.parent.iterdir()] == ["piece.mp4"]  # no partial file left
    assert fake.steps() == ["sessions", "new", "upload", "upload", "upload", "ssh", "download", "stop"]
    assert all(c[1] == "--auth=adc" for c in fake.calls())
    with tarfile.open(fake.remote / "job.tgz") as tar:
        assert sorted(tar.getnames()) == ["assets/mix.wav", "assets/renders/a.png", "index.html"]
    assert "not sending .env.local" in proc.stdout
    args = (fake.remote / "job.args").read_text().splitlines()
    assert args[:4] == [f"hyperframes@{LOCK_REF}", "render", "-o", "/content/output.mp4"]
    assert args[-2:] == ["-c", "compositions/a b;c.html"] and "--gpu" in args
    ssh = next(c for c in fake.calls() if "ssh" in c)
    assert ssh[ssh.index("--") + 1:] == ["bash", "/content/render.sh"]  # nothing typed reaches the remote shell


@pytest.mark.parametrize("step", ["new", "upload", "ssh", "download"])
def test_a_failure_stops_the_session_and_keeps_the_previous_video(fake, step):
    fake.out.parent.mkdir()
    fake.out.write_bytes(b"previous")
    proc = fake.run(fake.project, "-o", fake.out, "--on", "colab", check=False, FAKE_FAIL=step)
    assert proc.returncode != 0 and "failed (exit 3)" in proc.stderr
    assert fake.steps()[-1] == "stop"
    assert [p.name for p in fake.out.parent.iterdir()] == ["piece.mp4"]
    assert fake.out.read_bytes() == b"previous"


def test_an_interrupted_render_stops_the_session(fake):
    proc = subprocess.Popen([sys.executable, str(SCRIPTS / "render_video.py"), str(fake.project), "-o", str(fake.out),
                             "--on", "colab"], env={**fake.env, "FAKE_SLOW": "1"}, stdout=subprocess.DEVNULL)
    deadline = time.time() + 20
    while "ssh" not in fake.steps() and time.time() < deadline:
        time.sleep(0.05)
    proc.send_signal(signal.SIGTERM)
    assert proc.wait(timeout=20) == 128 + signal.SIGTERM
    assert fake.steps()[-1] == "stop"


def test_warns_when_the_session_may_still_be_running(fake):
    proc = fake.run(fake.project, "-o", fake.out, "--on", "colab", FAKE_FAIL="stop")
    assert "may keep using compute units" in proc.stdout and "stop -s motion-cena-" in proc.stdout


def test_without_login_no_session_is_created(fake):
    proc = fake.run(fake.project, "-o", fake.out, "--on", "colab", check=False, FAKE_FAIL="sessions")
    assert proc.returncode != 0 and "not logged in" in proc.stderr
    assert fake.steps() == ["sessions"]


def test_check_creates_nothing(fake):
    assert "login ok" in fake.run("--check", "--on", "colab").stdout
    fake.run("--check")
    assert fake.steps() == ["sessions"]


def test_native_windows_points_to_wsl(monkeypatch):
    monkeypatch.setattr(rv.sys, "platform", "win32")
    with pytest.raises(SystemExit, match="WSL 2"):
        rv.Colab(None, None)


def test_links(fake, tmp_path):
    (tmp_path / "secret.pem").write_text("k")
    (fake.project / "logo.png").symlink_to(tmp_path / "secret.pem")  # a harmless name on a key
    files, secrets = rv.files_to_send(fake.project)
    assert secrets == ["logo.png"] and "logo.png" not in [n for _, n in files]
    (fake.project / "kit").symlink_to(tmp_path / "remote")
    with pytest.raises(SystemExit, match="link to a folder"):
        rv.files_to_send(fake.project)


def test_linux_gpu_states(tmp_path, monkeypatch):
    import grp
    import pwd
    from types import SimpleNamespace as NS
    node = tmp_path / "renderD128"
    node.touch()
    assert rv.linux_gpu([]) == ("none", None)
    assert rv.linux_gpu([str(node)]) == ("ok", None)
    monkeypatch.setattr(rv.os, "access", lambda *a: False)
    monkeypatch.setattr(rv.shutil, "which", lambda x: "/usr/bin/sg")
    monkeypatch.setattr(pwd, "getpwuid", lambda uid: NS(pw_name="ana", pw_gid=-1))
    monkeypatch.setattr(grp, "getgrgid", lambda gid: NS(gr_name="render", gr_mem=["ana"], gr_gid=992))
    assert rv.linux_gpu([str(node)]) == ("sg", "render")
    monkeypatch.setattr(grp, "getgrgid", lambda gid: NS(gr_name="render", gr_mem=[], gr_gid=992))
    assert rv.linux_gpu([str(node)]) == ("denied", "render")
    assert "usermod -aG render" in rv.gpu_report("denied", "render")


def test_sg_wraps_the_whole_command(tmp_path, monkeypatch):
    seen = []
    monkeypatch.setattr(rv.sys, "platform", "linux")
    monkeypatch.setattr(rv, "linux_gpu", lambda: ("sg", "render"))
    monkeypatch.setattr(rv.shutil, "which", lambda x: "/usr/bin/npx")
    monkeypatch.setattr(rv.subprocess, "run", lambda cmd, **k: seen.append(cmd) or subprocess.CompletedProcess(cmd, 0))
    assert rv.render_local(tmp_path, tmp_path / "a b.mp4", []) == 0
    assert seen[0][:3] == ["sg", "render", "-c"] and f"'{tmp_path}/a b.mp4'" in seen[0][3]
