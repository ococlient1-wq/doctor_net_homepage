import { Header } from "@/components/homepage/Header";
import { Footer } from "@/components/homepage/Footer";
import { AuthProvider } from "@/components/providers/AuthProvider";

export default function HomepageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
