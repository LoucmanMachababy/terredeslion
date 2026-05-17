import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Manifeste } from "@/components/sections/Manifeste";
import { Actions } from "@/components/sections/Actions";
import { Impact } from "@/components/sections/Impact";
import { VideoManifesto } from "@/components/sections/VideoManifesto";
import { Gallery } from "@/components/sections/Gallery";
import { Founders } from "@/components/sections/Founders";
import { VideoMosaic } from "@/components/sections/VideoMosaic";
import { Projects } from "@/components/sections/Projects";
import { UpcomingTeaser } from "@/components/sections/UpcomingTeaser";
import { Transparency } from "@/components/sections/Transparency";
import { Engage } from "@/components/sections/Engage";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Manifeste />
        <Actions />
        <Impact />
        <VideoManifesto />
        <Gallery />
        <Founders />
        <VideoMosaic />
        <Projects />
        <UpcomingTeaser />
        <Transparency />
        <Engage />
      </main>
      <Footer />
    </>
  );
}
