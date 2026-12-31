/** Agents shown on the site. Logos: ../../assets/agents (sources in its CREDITS.md). */
export interface Agent {
  name: string;
  logo: string;
  company: string;
  /** only when the company has a mark different from the agent's */
  companyLogo?: string;
}

export const AGENTS: Agent[] = [
  { name: "Claude Code", logo: "claude-code", company: "Anthropic", companyLogo: "anthropic" },
  { name: "Codex", logo: "codex", company: "OpenAI", companyLogo: "openai" },
  { name: "Antigravity", logo: "antigravity", company: "Google", companyLogo: "google" },
  { name: "Gemini CLI", logo: "gemini-cli", company: "Google", companyLogo: "google" },
  { name: "GitHub Copilot", logo: "github-copilot", company: "GitHub", companyLogo: "github" },
  { name: "Cursor", logo: "cursor", company: "Anysphere" },
  { name: "Windsurf", logo: "windsurf", company: "Cognition" },
  { name: "OpenCode", logo: "opencode", company: "Anomaly" },
];

export const agentLogo = (name: string) => AGENTS.find((a) => a.name === name)?.logo;
