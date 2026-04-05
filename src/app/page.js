import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Tools from "@/components/Tools";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Hero />
          <Projects />
          <Tools />
          <Testimonials />
          <Blog />
          <FAQ />
          <CTA />
          <Footer />
        </main>
      </div>
    </>
  );
}
