import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { AssignmentsProvider } from "./context/assignments-context"

const _inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "EduHub",
  description: "Created with Edu",
  generator: "Edu.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className={`font-sans antialiased`}>
        <AssignmentsProvider>{children}</AssignmentsProvider>
        <Analytics />
      </body>
    </html>
  )
}
