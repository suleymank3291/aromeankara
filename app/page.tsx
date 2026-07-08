import Navbar                from "@/components/Navbar";
import Hero                  from "@/components/Hero";
import Karsilama             from "@/components/Karsilama";
import FlexA                 from "@/components/sections/FlexA";
import FlexB                 from "@/components/sections/FlexB";
import AraYazi               from "@/components/sections/AraYazi";
import DogalTazeLezzetli     from "@/components/sections/DogalTazeLezzetli";
import FlexKatman            from "@/components/sections/FlexKatman";
import SosyalMedya           from "@/components/SosyalMedya";
import MusteriYorumlari      from "@/components/MusteriYorumlari";
import Footer                from "@/components/Footer";

export default function AnaSayfa() {
  return (
    <>
      <Navbar />
      <Hero />
      <Karsilama />
      <FlexA />
      <FlexB />
      <AraYazi />
      <DogalTazeLezzetli />
      <FlexKatman />
      <SosyalMedya />
      <MusteriYorumlari />
      <Footer />
    </>
  );
}
