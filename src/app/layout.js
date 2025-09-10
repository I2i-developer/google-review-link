import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata = {
  title: "Ideas2invest - Google Review Link",
  description: "Client Google Review Request Page Ideas2invest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
      {/* <body className={`${inter.variable}`}>
        {children}
      </body> */}
    </html>
  );
}
