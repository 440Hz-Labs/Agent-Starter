/**
 * Auth0 app setup script.
 *
 * Creates a new Auth0 application for your spoke agent
 * and writes the credentials to .env.local.
 *
 * Prerequisites:
 *   1. You have AUTH0_M2M_CLIENT_ID and AUTH0_M2M_CLIENT_SECRET
 *      from the 440hz NeMo Hub M2M app — ask Steve.
 *   2. Your .env.local exists (copy from .env.local.example)
 *
 * Run: npm run setup
 */

import { readFileSync, writeFileSync } from "fs"
import { resolve }                     from "path"
import { randomBytes }                 from "crypto"
import * as readline                   from "readline"

const rl = readline.createInterface({
  input:  process.stdin,
  output: process.stdout,
})

const ask = (q) => new Promise(resolve => rl.question(q, resolve))

async function main() {
  console.log("\n🎯  440hz Spoke Agent Setup\n")

  const agentName   = await ask("Agent name (e.g. 'My Agent'): ")
  const agentId     = await ask("Agent ID (slug, e.g. 'my-agent'): ")
  const appUrl      = await ask("App URL (e.g. 'http://localhost:3002'): ")
  const m2mClientId = await ask("Hub M2M Client ID (from hub .env): ")
  const m2mSecret   = await ask("Hub M2M Client Secret (from hub .env): ")

  console.log("\nFetching Auth0 management token...")

  const tokenRes = await fetch(
    "https://440hz.us.auth0.com/oauth/token",
    {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({
        client_id:     m2mClientId,
        client_secret: m2mSecret,
        audience:      "https://440hz.us.auth0.com/api/v2/",
        grant_type:    "client_credentials",
      }),
    }
  )

  if (!tokenRes.ok) {
    console.error("❌  Failed to get management token")
    console.error("    Check your M2M credentials")
    process.exit(1)
  }

  const { access_token } = await tokenRes.json()
  console.log("✓  Got management token")

  console.log(`\nCreating Auth0 app: ${agentName}...`)

  const appRes = await fetch(
    "https://440hz.us.auth0.com/api/v2/clients",
    {
      method:  "POST",
      headers: {
        "Authorization": `Bearer ${access_token}`,
        "Content-Type":  "application/json",
      },
      body: JSON.stringify({
        name:                `${agentName} (440hz Spoke)`,
        app_type:            "regular_web",
        callbacks:           [`${appUrl}/auth/callback`],
        allowed_logout_urls: [appUrl],
        web_origins:         [appUrl],
        grant_types: [
          "authorization_code",
          "refresh_token",
        ],
        token_endpoint_auth_method: "client_secret_post",
      }),
    }
  )

  if (!appRes.ok) {
    const err = await appRes.text()
    console.error("❌  Failed to create Auth0 app:", err)
    process.exit(1)
  }

  const app = await appRes.json()
  console.log(`✓  Created Auth0 app: ${app.name}`)
  console.log(`   Client ID: ${app.client_id}`)

  const auth0Secret = randomBytes(32).toString("hex")

  const envPath = resolve(process.cwd(), ".env.local")
  let env = ""
  try {
    env = readFileSync(envPath, "utf8")
  } catch {
    env = readFileSync(
      resolve(process.cwd(), ".env.local.example"),
      "utf8"
    )
  }

  const updates = {
    NEXT_PUBLIC_APP_NAME: agentName,
    NEXT_PUBLIC_APP_URL:  appUrl,
    AUTH0_BASE_URL:       appUrl,
    AUTH0_SECRET:         auth0Secret,
    AUTH0_CLIENT_ID:      app.client_id,
    AUTH0_CLIENT_SECRET:  app.client_secret,
    AGENT_ID:             agentId,
  }

  for (const [key, value] of Object.entries(updates)) {
    const regex = new RegExp(`^${key}=.*$`, "m")
    if (regex.test(env)) {
      env = env.replace(regex, `${key}=${value}`)
    } else {
      env += `\n${key}=${value}`
    }
  }

  writeFileSync(envPath, env)
  console.log("\n✓  Updated .env.local with Auth0 credentials")

  const envVarName = agentId.toUpperCase().replace(/-/g, "_")
  console.log(`
✅  Setup complete!

Next steps:
  1. Add your Hub secrets to .env.local:
     NEMO_HUB_SECRET=<from steve>
     NEMO_A2A_SECRET=<from steve>

  2. Fill in config/agent.ts with your agent's identity

  3. Start building:
     npm run dev

  4. When deployed, register with the hub:
     Add AGENT_${envVarName}_URL=https://your-agent.440hz.uk
     to the NeMo hub .env

  440hz docs: 440hz.uk
`)

  rl.close()
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
