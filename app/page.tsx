import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Rooms from "@/components/Rooms";
import Pricing from "@/components/Pricing";
import Amenities from "@/components/Amenities";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Rooms />
      <Pricing />
      <Amenities />
      <Contact />
      <Footer />
    </>
  );
}
