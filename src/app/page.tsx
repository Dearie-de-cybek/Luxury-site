import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Showcase from "@/components/Showcase";
import VideoShowcase from "@/components/VideoShowcase";
import Services from "@/components/Services";
import AtelierChat from "@/components/AtelierChat";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Categories />
        <Showcase />
        <VideoShowcase />
        <Services />
        <AtelierChat />
      </main>
    </>
  );
}
