import Header from "./components/Header";
import Hero from "./components/Hero";
import Programme from "./components/Programme";
import Project from "./components/Project";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Programme />
        <Project />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
