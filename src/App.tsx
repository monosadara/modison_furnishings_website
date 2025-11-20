import { Hero } from "./components/Hero";
import { Categories } from "./components/Categories";
import { About } from "./components/About";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Categories />
      <About />
      <Footer />
    </div>
  );
}