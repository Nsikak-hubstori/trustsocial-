import "./globals.css"
export const metadata = { title: "TrustSocial - Prove You Are Real", description: "Get your trusted link. Verify once, use everywhere." }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body style={{margin:0, fontFamily:'sans-serif'}}>{children}</body></html>)
}
