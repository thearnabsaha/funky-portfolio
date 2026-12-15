import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Projects from "@/components/sections/Projects";
import Stack from "@/components/sections/Stack";
import Experience from "@/components/sections/Experience";
import Certificates from "@/components/sections/Certificates";
import XPosts from "@/components/sections/XPosts";
import MyStory from "@/components/sections/MyStory";
import Finish from "@/components/sections/Finish";
import RideLayer from "@/features/ride/RideLayer";

/** Everything here is server-rendered from src/config; the ride layer hydrates on top. */
export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Experience />
        <Story />
        <Projects />
        <Stack />
        <Certificates />
        <XPosts />
        <Finish />
        <MyStory />
      </main>
      <RideLayer />
    </>
  );
}
