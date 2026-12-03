import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PageShell({ currentPath, children }) {
  return (
    <div className="flex min-h-dvh flex-col bg-rotary-cream text-rotary-muted">
      <Navbar currentPath={currentPath} />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
