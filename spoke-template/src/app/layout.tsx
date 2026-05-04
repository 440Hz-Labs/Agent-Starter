import type { Metadata } from "next"
import { Auth0Provider } from "@auth0/nextjs-auth0"
import { AGENT_IDENTITY } from "@/config/agent"
import "./globals.css"

export const metadata: Metadata = {
  title:       `${AGENT_IDENTITY.name} — 440hz`,
  description: AGENT_IDENTITY.description,
  robots:      "noindex, nofollow",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#080808] text-[#f0ede8] min-h-screen">
        <Auth0Provider>
          {children}
        </Auth0Provider>
      </body>
    </html>
  )
}
