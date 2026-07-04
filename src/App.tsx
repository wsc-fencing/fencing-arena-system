import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Concept } from "./components/Concept";
import { Products } from "./components/Products";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/30">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Concept />
        <Products />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
