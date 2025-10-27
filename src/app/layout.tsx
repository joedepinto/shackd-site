// src/app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "Shack’d — Reserve Your Spot",
  description: "Your board’s home between sessions. Join the Shack’d waitlist.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
