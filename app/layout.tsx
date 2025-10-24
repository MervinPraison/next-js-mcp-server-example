import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LayoutDashboard, Settings, Wrench } from "lucide-react";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Developer Dashboard - Next.js 16 MCP",
  description: "Monitor your Next.js app with AI-powered insights using Model Context Protocol",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          <header className="border-b">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <LayoutDashboard className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold">AI Developer Dashboard</h1>
                    <p className="text-xs text-muted-foreground">Next.js 16 with MCP Integration</p>
                  </div>
                </div>
                <nav className="flex items-center gap-4">
                  <Link
                    href="/"
                    className="text-sm font-medium hover:text-primary transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/mcp-config"
                    className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1"
                  >
                    <Wrench className="w-4 h-4" />
                    MCP Config
                  </Link>
                  <Link
                    href="/settings"
                    className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </Link>
                </nav>
              </div>
            </div>
          </header>
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>
          <footer className="border-t mt-12">
            <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
              <p>Built with Next.js 16 • Model Context Protocol (MCP) • AI-Powered Insights</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
