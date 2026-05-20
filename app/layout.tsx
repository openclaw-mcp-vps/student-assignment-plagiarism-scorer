import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PlagiarismScore — Score Assignment Originality',
  description: 'Check student submissions against web content, previous submissions, and AI-generated text patterns. No expensive enterprise tools needed.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="243c1bc5-c445-442a-8e8e-38f149740fdc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
