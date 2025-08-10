'use client';

import { useQuery } from '@apollo/client';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HELLO_QUERY } from '@/lib/graphql/queries';
import Link from 'next/link';
import { ArrowRight, Shield, Truck, Headphones, Star, Play } from 'lucide-react';

export default function HomePage() {
  const { data, loading, error } = useQuery(HELLO_QUERY);

  const features = [
    {
      icon: Shield,
      title: 'Quality Guaranteed',
      description: 'All products come with manufacturer warranty and our quality guarantee.',
    },
    {
      icon: Truck,
      title: 'Fast Shipping',
      description: 'Free shipping on orders over $100. Express delivery available.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Expert technical support available around the clock.',
    },
  ];

  const categories = [
    {
      name: 'Professional Drones',
      description: 'High-end drones for commercial and professional use',
      image: '/images/categories/drones.jpg',
      href: '/products?category=drones',
    },
    {
      name: 'Drone Parts',
      description: 'Replacement parts and upgrades for all drone models',
      image: '/images/categories/parts.jpg',
      href: '/products?category=drone-parts',
    },
    {
      name: 'Tools & Accessories',
      description: 'Essential tools for drone maintenance and operation',
      image: '/images/categories/tools.jpg',
      href: '/products?category=tools-accessories',
    },
    {
      name: 'IoT Devices',
      description: 'Smart sensors and IoT solutions for automation',
      image: '/images/categories/iot.jpg',
      href: '/products?category=iot-devices',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Professional Photographer',
      content: 'DroneHub has the best selection of professional drones. Their customer service is outstanding!',
      rating: 5,
    },
    {
      name: 'Mike Chen',
      role: 'Drone Enthusiast',
      content: 'Fast shipping and great prices. I\'ve been a customer for over 2 years now.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Commercial Pilot',
      content: 'Reliable products and excellent technical support. Highly recommended for professionals.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                  Premium Drone Tools & IoT Devices
                </h1>
                <p className="text-xl mb-8 text-blue-100">
                  Discover our extensive collection of professional drones, parts, and IoT devices. 
                  Quality products for enthusiasts and professionals worldwide.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/products"
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
                  >
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                  <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Demo
                  </button>
                </div>
              </div>
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">10,000+</div>
                    <div className="text-blue-100">Happy Customers</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="text-center">
                      <div className="text-2xl font-bold">500+</div>
                      <div className="text-blue-100 text-sm">Products</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">24/7</div>
                      <div className="text-blue-100 text-sm">Support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose DroneHub?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We're committed to providing the best products and service in the drone industry.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
              <p className="text-lg text-gray-600">
                Find exactly what you need from our comprehensive product categories.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <Link
                  key={index}
                  href={category.href}
                  className="group relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                    <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                      <span className="text-white text-4xl font-bold">
                        {category.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 text-sm">{category.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
              <p className="text-lg text-gray-600">
                Don't just take our word for it - hear from our satisfied customers.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Join thousands of satisfied customers and discover the DroneHub difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              >
                Browse Products
              </Link>
              <Link
                href="/auth/register"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center"
              >
                Create Account
              </Link>
            </div>
          </div>
        </section>

        {/* API Status */}
        {data && (
          <section className="py-8 bg-green-50 border-t border-green-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-green-800">
                ✅ API Status: {data.hello}
              </p>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

