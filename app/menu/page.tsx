import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MenuIcerik from "@/components/MenuIcerik";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menü | Arome Ankara",
  description: "Arome Ankara kruvasan ve fırın lezzetleri menüsü.",
};

export default function MenuPage() {
  return (
    <div style={{ backgroundColor: "var(--light)", minHeight: "100vh", overflowX: "hidden" }}>
      <Navbar />
      <main>
        <MenuIcerik />
      </main>
      <Footer />
    </div>
  );
}
