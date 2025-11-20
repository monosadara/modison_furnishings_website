import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { ShoppingCart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Luxury Sofa",
    price: "$2,499",
    image: "https://images.unsplash.com/photo-1680774445948-ec3614f7579b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzb2ZhJTIwY291Y2h8ZW58MXx8fHwxNzYzNjU3NTc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Modern 3-seater with premium fabric"
  },
  {
    id: 2,
    name: "Dining Table Set",
    price: "$1,899",
    image: "https://images.unsplash.com/photo-1635108197332-54105c0ec888?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjByb29tJTIwdGFibGV8ZW58MXx8fHwxNzYzNTc0NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Solid wood table with 6 chairs"
  },
  {
    id: 3,
    name: "Bedroom Collection",
    price: "$3,299",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWRyb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2MzYyMDE4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Complete set with bed frame and nightstands"
  },
  {
    id: 4,
    name: "Office Chair",
    price: "$599",
    image: "https://images.unsplash.com/photo-1637762646936-29b68cd6670d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwY2hhaXJ8ZW58MXx8fHwxNzYzNjI2MDE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Ergonomic design with lumbar support"
  }
];

export function FeaturedProducts() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="mb-4">Featured Products</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore our handpicked selection of premium furniture pieces that combine style, comfort, and durability.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-lg mb-4 aspect-square">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
            <h3 className="mb-2">{product.name}</h3>
            <p className="text-gray-600 text-sm mb-3">{product.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-gray-900">{product.price}</span>
              <Button size="sm" variant="outline">
                <ShoppingCart className="size-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
