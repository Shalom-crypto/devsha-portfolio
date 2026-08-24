import { useEffect, useState } from "react";
import AmbientBackground from "./components/AmbientBackground";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Approach from "./components/Approach";
import Services from "./components/Services";
import Philosophy from "./components/Philosophy";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import Tone from "./components/Tone";
import SeamDivider from "./components/SeamDivider";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Loader visible={loading} />
      <div className="grain-overlay" />
      <AmbientBackground />
      <CustomCursor />
      <Navbar />
      <main>
        <Tone tone="dark"><Hero /></Tone>
        <SeamDivider from="dark" to="light" />

        <Tone tone="light"><About /></Tone>
        <SeamDivider from="light" to="dark" />

        <Tone tone="dark"><Skills /></Tone>
        <SeamDivider from="dark" to="light" />

        <Tone tone="light"><Projects /></Tone>
        <SeamDivider from="light" to="dark" />

        <Tone tone="dark"><Experience /></Tone>
        <SeamDivider from="dark" to="light" />

        <Tone tone="light"><Approach /></Tone>
        <SeamDivider from="light" to="dark" />

        <Tone tone="dark"><Services /></Tone>
        <SeamDivider from="dark" to="light" />

        <Tone tone="light"><Philosophy /></Tone>
        <SeamDivider from="light" to="dark" />

        <Tone tone="dark"><Contact /></Tone>
      </main>
      <Tone tone="dark"><Footer /></Tone>
    </div>
  );
}
