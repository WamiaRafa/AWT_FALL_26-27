
 import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "FST Portal | AIUB",
  description: "Faculty of Science & Technology Academic Workspace",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
