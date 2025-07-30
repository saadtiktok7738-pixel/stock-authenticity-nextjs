export const metadata = {
  title: "Stock Photo Authenticity",
  description: "A quick pre-purchase check for AI-generated or recycled stock images.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
