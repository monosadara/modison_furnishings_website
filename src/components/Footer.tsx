import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="mb-4">About Us</h3>
            <p className="text-gray-400 text-sm">
              Your trusted partner in creating beautiful, comfortable living spaces since 1985.
            </p>
          </div>

          <div>
            <h3 className="mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Living Room</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dining Room</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bedroom</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Office</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Outdoor</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="size-4 mt-0.5 flex-shrink-0" />
                <span>123 Furniture<br />Kampala, Uganda</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 flex-shrink-0" />
                <span>(+256) 740370256</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 flex-shrink-0" />
                <span>info@modisonfurnishings.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Furniture Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
