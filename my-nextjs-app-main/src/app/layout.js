import "./globals.css";
import Nav from "./components/Nav";

export const metadata = {
  title: "Jaine Falar",
  description: "Jaine Falar's first Next.js project.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
