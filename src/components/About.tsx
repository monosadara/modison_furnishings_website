import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Award, Truck, Shield } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Handcrafted furniture made with the finest materials and exceptional attention to detail"
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Complimentary white-glove delivery and assembly service on all orders"
  },
  {
    icon: Shield,
    title: "Lifetime Warranty",
    description: "We stand behind our craftsmanship with comprehensive warranty coverage"
  }
];

export function About() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="mb-6">Crafting Comfort Since 1985</h2>
            <p className="text-gray-600 mb-6">
              For nearly four decades, we've been dedicated to creating furniture that transforms houses into homes. Our commitment to quality craftsmanship and timeless design has made us a trusted name in home furnishings.
            </p>
            <p className="text-gray-600">
              Every piece in our collection is carefully selected or custom-designed to meet our exacting standards. We believe that great furniture should not only look beautiful but also stand the test of time.
            </p>
          </div>
          <div className="relative h-[500px] rounded-lg overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1560990883-9b76fec399a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwcGF0aW8lMjBmdXJuaXR1cmV8ZW58MXx8fHwxNzYzNTcxODA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Our showroom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-black mb-4">
                  <Icon className="size-8 text-white" />
                </div>
                <h3 className="mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
