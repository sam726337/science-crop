import React from 'react';
import { Sprout, Leaf, ShieldCheck, Droplets, Sun, Phone, Mail, MapPin, ChevronRight } from 'lucide-react';
import Header from './Header';

function App() {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would handle form data submission here.
    alert('Thank you for your message!');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <Header />

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-24 bg-gradient-to-br from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Advanced Solutions for <span className="text-primary-600">Modern Agriculture</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600">
                Empowering farmers with cutting-edge crop science technology to maximize yield, sustainability, and profitability.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a href="#products" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors">
                  View Products
                </a>
                <a href="#contact" className="inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                  Learn More
                </a>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Agriculture" 
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="bg-primary-100 p-2 rounded-full">
                    <ShieldCheck className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Trusted by</p>
                    <p className="font-bold text-gray-900">10,000+ Farmers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose CropScience?</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">We combine scientific research with practical farming needs to deliver superior results.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Leaf className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sustainable Growth</h3>
              <p className="text-gray-600">Eco-friendly solutions that promote long-term soil health and environmental balance.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Droplets className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Water Efficiency</h3>
              <p className="text-gray-600">Products designed to improve water retention and reduce irrigation requirements.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <Sun className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Yield Maximization</h3>
              <p className="text-gray-600">Scientifically proven formulas to increase crop quality and harvest quantity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Our Products</h2>
              <p className="mt-4 text-gray-600">Explore our range of professional agricultural solutions.</p>
            </div>
            <a href="#" className="hidden md:flex items-center text-primary-600 font-medium hover:text-primary-700">
              View All Products <ChevronRight className="h-4 w-4 ml-1" />
            </a>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <div className="text-sm text-primary-600 font-medium mb-2">{product.category}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-500">
                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-medium">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <a href="#" className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700">
              View All Products <ChevronRight className="h-4 w-4 ml-1" />
            </a>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">About CropScience</h2>
            <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
              Founded on the principle of bridging the gap between scientific innovation and practical farming, CropScience has been a trusted partner for farmers for over a decade. We are dedicated to developing sustainable and effective solutions that enhance crop yield, improve soil health, and contribute to a more secure and profitable agricultural future. Our team of agronomists, researchers, and agricultural experts work tirelessly to ensure our products meet the highest standards of quality and performance.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-900 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2">
              <div className="p-12 text-white">
                <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                <p className="text-primary-100 mb-8">Have questions about our products or need expert advice? Our team of agronomists is here to help.</p>
                
                <div className="space-y-6">
                  <div className="flex items-center">
                    <Phone className="h-6 w-6 text-primary-400 mr-4" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-6 w-6 text-primary-400 mr-4" />
                    <span>contact@cropscience.com</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-6 w-6 text-primary-400 mr-4" />
                    <span>123 AgriTech Valley, CA 94043</span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-12">
                <form className="space-y-6" onSubmit={handleFormSubmit}>
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input id="fullName" name="fullName" type="text" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input id="email" name="email" type="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea id="message" name="message" rows="4" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" placeholder="How can we help you?"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Sprout className="h-6 w-6 text-primary-500" />
                <span className="ml-2 text-xl font-bold">CropScience</span>
              </div>
              <p className="text-gray-400 text-sm">Innovating agriculture for a sustainable future.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Fertilizers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pesticides</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Seeds</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Equipment</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">Subscribe to get the latest agricultural updates.</p>
              <form className="flex" onSubmit={handleFormSubmit}>
                <input type="email" name="newsletter_email" placeholder="Enter your email" required className="bg-gray-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-primary-500 w-full" />
                <button type="submit" className="bg-primary-600 px-4 py-2 rounded-r-lg hover:bg-primary-700 transition-colors">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; 2024 CropScience. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const products = [
  {
    id: 1,
    name: "GrowthMax Pro",
    category: "Fertilizers",
    description: "Advanced nitrogen-rich formula for rapid vegetative growth and enhanced leaf development.",
    image: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=800",
    features: ["High Nitrogen Content", "Fast Absorption", "Soil pH Balanced"]
  },
  {
    id: 2,
    name: "PestGuard Elite",
    category: "Pesticides",
    description: "Broad-spectrum protection against common crop pests while being safe for beneficial insects.",
    image: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&q=80&w=800",
    features: ["Eco-friendly", "Long-lasting Protection", "Residue Free"]
  },
  {
    id: 3,
    name: "RootBooster X",
    category: "Biostimulants",
    description: "Stimulates root development and improves nutrient uptake efficiency in all soil types.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=800",
    features: ["Enhanced Root Mass", "Drought Resistance", "Organic Certified"]
  }
];

export default App;
