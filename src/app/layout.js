import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Anurag Gupta — Full Stack Developer",
  description:
    "Full Stack Developer with expertise in Angular, Reactjs, React Native, Nextjs, Node.js, Python, MySQL, PostgreSQL, MongoDB, and SQL. Building reliable and scalable software solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
