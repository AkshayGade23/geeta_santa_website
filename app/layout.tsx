import "./globals.css";

export const metadata = {
  title: "Geeta Santha",
  description: "Offline Bhagavad Gita Audio App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
