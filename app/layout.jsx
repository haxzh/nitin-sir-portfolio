import "lenis/dist/lenis.css";
import "./_styles/index.css";
import "./_components/Admin/admin.css";
import LenisProvider from "./_components/LenisProvider";

export const metadata = {
  title: "Dr. Nittin K.A. | Building Global Legacies",
  description: "The portfolio and business ecosystem of Dr. Nittin K.A.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}