import "lenis/dist/lenis.css";
import "../src/index.css";
import "../src/components/Admin/admin.css";

export const metadata = {
  title: "Dr. Nittin K.A. | Building Global Legacies",
  description: "The portfolio and business ecosystem of Dr. Nittin K.A.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}