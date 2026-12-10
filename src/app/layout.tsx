import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { requireSession } from "@/lib/auth";

import type { CSSProperties, ReactNode } from "react"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Anu Admin",
    template: "%s | Anu Admin",
  },
  description: "Anu Admin console",
};

// export default async function RootLayout({ children }: LayoutProps<"/">) {

//   return (
//     <html
//       lang="en"
//       suppressHydrationWarning
//       className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
//     >
//       <body className="min-h-svh">
//         <ThemeProvider
//           attribute="data-theme"
//           defaultTheme="system"
//           enableSystem
//           enableColorScheme
//           disableTransitionOnChange
//         >
//           <TooltipProvider>{children}</TooltipProvider>
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }


export default async function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  const session = await requireSession();
  return (
    <html>
      <body>
        <SidebarProvider
          style={
            {
              "--sidebar-width": "calc(var(--spacing) * 72)",
              "--header-height": "calc(var(--spacing) * 12)",
            } as CSSProperties
          }
        >
          <AppSidebar name={session.name || ""} email={session.email || ""} variant="inset" />
          <SidebarInset>
            <SiteHeader />
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
                {children}
              </div>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </body>
    </html>
  )
}
