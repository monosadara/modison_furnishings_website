import { Button } from "./ui/button";
import { Search, ShoppingCart } from "lucide-react";
import heroBackground from "figma:asset/f883a1514df1794aa6be70f07e0c69f6e00efed7.png";

export function Hero() {
  return (
    <div className="relative h-screen">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-6">
          <div className="flex items-center gap-12">
            <a href="#" className="text-white text-2xl hover:opacity-90 transition-opacity">Modison Furnishings</a>
            <div className="hidden md:flex items-center gap-8 text-sm text-white/90">
              <a href="#" className="hover:text-white transition-colors">Furniture</a>
              <a href="#" className="hover:text-white transition-colors">Shop</a>
              <a href="#" className="hover:text-white transition-colors">About Us</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <a href="#" className="relative w-10 h-10 flex items-center justify-center hover:opacity-80 transition-opacity">
            <ShoppingCart className="size-6 text-white" />
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs">
              0
            </div>
          </a>
        </div>
      </nav>

      {/* Background Image */}
      <img
        src={heroBackground}
        alt="Modern interior"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      
      {/* Whitish Fade from Bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/20 via-30% to-transparent" />
      
      {/* Hero Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-white max-w-2xl text-center">
          <h2 className="text-5xl md:text-6xl lg:text-7xl mb-6">
            Make Your Interior More Minimalistic & Modern
          </h2>
          <p className="mb-8 text-lg text-white/80">
            Turn your room with Modison Furnishings into a lot more minimalist and modern with ease and speed
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search furniture"
              className="w-full px-6 py-4 pr-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white/40 transition-colors"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-orange-500 hover:bg-orange-600 transition-colors flex items-center justify-center">
              <Search className="size-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}