import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Sofa, Armchair, Bed, Lamp, UtensilsCrossed } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Living Room",
    icon: Sofa,
    count: "125+ items"
  },
  {
    id: 2,
    name: "Dining Room",
    icon: UtensilsCrossed,
    count: "80+ items"
  },
  {
    id: 3,
    name: "Bedroom",
    icon: Bed,
    count: "150+ items"
  },
  {
    id: 4,
    name: "Office",
    icon: Armchair,
    count: "60+ items"
  },
  {
    id: 5,
    name: "Outdoor",
    icon: Lamp,
    count: "45+ items"
  }
];

export function Categories() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">Shop by Category</h2>
          <p className="text-gray-600">
            Browse our extensive range of furniture for every room in your home
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4 group-hover:bg-black transition-colors">
                  <Icon className="size-8 text-gray-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.count}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}