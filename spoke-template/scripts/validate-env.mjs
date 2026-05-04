/**
 * Validates required environment variables before starting.
 * Runs automatically on: npm run dev
 *
 * Add your agent-specific required vars to AGENT_REQUIRED.
 */

import { readFileSync } from "fs"
import { resolve }      from "path"

// Load .env.local
try {
  const env = readFileSync(resolve(process.cwd(), ".env.local"), "utf8")
  for (const line of env.split("\n")) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith("#")) continue
    const [key, ...rest] = trimmed.split("=")
    if (key && !(key in process.env)) {
      process.env[key] = rest.join("=")
    }
  }
} catch {
  console.error("⚠️  No .env.local found — copy .env.local.example")
  process.exit(1)
}

// ── Required for all spokes ───────────────────────────────────
const BASE_REQUIRED = [
  "NEMO_HUB_URL",
  "NEMO_HUB_SECRET",
  "NEMO_A2A_SECRET",
  "AUTH0_SECRET",
  "AUTH0_CLIENT_ID",
  "AUTH0_CLIENT_SECRET",
  "AUTH0_ISSUER_BASE_URL",
  "AUTH0_BASE_URL",
]

// ── Add your agent-specific required vars here ────────────────
const AGENT_REQUIRED = [
  // "ASSEMBLYAI_API_KEY",
  // "RECALL_API_KEY",
]

const ALL_REQUIRED = [...BASE_REQUIRED, ...AGENT_REQUIRED]
const missing = ALL_REQUIRED.filter(
  key => !process.env[key] || process.env[key] === "replace_me"
)

if (missing.length > 0) {
  console.error("\n❌  Missing environment variables:\n")
  for (const key of missing) {
    console.error(`   ${key}`)
  }
  console.error("\n   Run: npm run setup\n")
  process.exit(1)
}

console.log("✓  Environment validated")
