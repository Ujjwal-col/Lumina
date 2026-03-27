import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lumina | Your AI Desk Familiar',
  description: 'The smart, cloud-connected desktop companion with a personalized learning system.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30">
        {children}
      </body>
    </html>
  )
}