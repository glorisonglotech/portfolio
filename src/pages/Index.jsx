import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Blog } from "@/components/Blog";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Certifications } from "@/components/Certifications";
import { Services } from "@/components/Services";


const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
         <Services/>
        <Projects />
        <Skills />
       <Certifications/>
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
