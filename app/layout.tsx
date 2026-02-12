import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "OpenClaw Dashboard",
  description: "Multi-agent task management for Soni + Qwen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <nav className="bg-gray-900 border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center">
                  <Link href="/" className="text-xl font-bold text-white">
                    🤓 OpenClaw Dashboard
                  </Link>
                </div>
                <div className="flex space-x-4">
                  <Link href="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                    Dashboard
                  </Link>
                  <Link href="/projects" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                    Projects
                  </Link>
                  <Link href="/board" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                    Kanban
                  </Link>
                  <Link href="/logs" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                    Logs
                  </Link>
                  <Link href="/metrics" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                    Metrics
                  </Link>
                </div>
              </div>
            </div>
          </nav>
          <main className="flex-1">
            {children}
          </main>
          <footer className="bg-gray-900 border-t border-gray-800 py-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
              OpenClaw Multi-Agent Dashboard • Soni 🤓 + Qwen 🤖
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
