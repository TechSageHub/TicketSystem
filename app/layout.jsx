import "./globals.css";

export const metadata = {
  title: "Support Ticket System",
  description: "Public ticket submission and admin dashboard for support teams."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
