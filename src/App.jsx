import React, { useState } from 'react';
import { Mountain, Menu, X, MapPin, Clock, DollarSign, Star } from 'lucide-react';

export default function NepalTravelSite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { name: 'Adventure', active: true },
    { name: 'Cultural', active: false },
    { name: 'Nature', active: false },
    { name: 'Pilgrimage', active: false },
    { name: 'City', active: false }
  ];

  const hiddenPicks = [
    {
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400',
      title: 'Rara Lake',
      location: 'Mugu, Nepal',
      duration: '7 days',
      price: '$599'
    },
    {
      image: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=400',
      title: 'Upper Mustang',
      location: 'Mustang, Nepal',
      duration: '10 days',
      price: '$1,299'
    },
    {
      image: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?w=400',
      title: 'Phoksundo Lake',
      location: 'Dolpa, Nepal',
      duration: '12 days',
      price: '$899'
    }
  ];

  const natureEscapes = [
    {
      image: 'data:image/jpeg;base64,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',
      title: 'Langtang Sanctuary',
      location: 'Langtang, Nepal',
      duration: '8 days',
      price: '$699'
    },
    {
      image: 'https://cdn.kimkim.com/images/uploads/article_images/images/03503de7f3f76e47aed9c3015feb3935ffb24e3e/big.jpg?1472692137',
      title: 'Upper Dolpo',
      location: 'Dolpa, Nepal',
      duration: '18 days',
      price: '$1,899'
    },
    {
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400',
      title: 'Gosaikunda Trek',
      location: 'Langtang, Nepal',
      duration: '6 days',
      price: '$549'
    }
  ];

  const culturalTrails = [
    {
      image: 'https://www.magicalsummits.com/wp-content/uploads/2023/02/Kathmandu-valley-hike.jpg',
      title: 'Kathmandu Valley',
      location: 'Kathmandu, Nepal',
      duration: '3 days',
      price: '$299'
    },
    {
      image: 'https://images.unsplash.com/photo-1558862107-d49ef2a04d72?w=400',
      title: 'Patan Durbar Square',
      location: 'Lalitpur, Nepal',
      duration: '1 day',
      price: '$99'
    },
    {
      image: 'https://abovethehimalaya.com/wp-content/uploads/2021/11/Janaki-temple-nepal.jpg',
      title: 'Janaki Temple',
      location: 'Janakpur, Nepal',
      duration: '2 days',
      price: '$199'
    }
  ];

  const localStories = [
    {
      image: 'https://images.unsplash.com/photo-1558862107-d49ef2a04d72?w=400',
      title: 'Living with Sherpas',
      author: 'Sarah Mitchell',
      date: 'March 15, 2024',
      excerpt: 'My three-week experience living in a Sherpa village taught me the true meaning of community and resilience.'
    },
    {
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400',
      title: 'The Sacred Mountains',
      author: 'James Cooper',
      date: 'March 10, 2024',
      excerpt: 'Understanding the spiritual significance of the Himalayas through the eyes of local monks and guides.'
    },
    {
      image: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=400',
      title: 'Festival of Colors',
      author: 'Maya Sharma',
      date: 'March 5, 2024',
      excerpt: 'Experiencing Holi in Kathmandu—a celebration that brings together ancient traditions and modern Nepal.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 px-4 py-6 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Mountain className="w-8 h-8" />
            <span className="text-2xl font-bold">Nepal</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-white">
            <a href="#" className="hover:text-red-400 transition">Home</a>
            <a href="#" className="hover:text-red-400 transition">Explore</a>
            <a href="#" className="hover:text-red-400 transition">Destinations</a>
            <a href="#" className="hover:text-red-400 transition">About</a>
            <button className="bg-red-600 px-6 py-2 rounded-full hover:bg-red-700 transition">
              Plan Trip
            </button>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900 text-white p-4">
            <a href="#" className="block py-2">Home</a>
            <a href="#" className="block py-2">Explore</a>
            <a href="#" className="block py-2">Destinations</a>
            <a href="#" className="block py-2">About</a>
            <button className="w-full bg-red-600 px-6 py-2 rounded-full mt-2">
              Plan Trip
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div 
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200')",
          backgroundBlendMode: 'overlay',
          backgroundColor: 'rgba(0,0,0,0.3)'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40" />
        <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-center">
            Discover Nepal Your Way
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-center max-w-2xl">
            Explore ancient temples, trek mountain trails, and experience authentic culture
          </p>
          <div className="flex gap-4">
            <button className="bg-red-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-red-700 transition">
              Explore Now
            </button>
            <button className="bg-white text-gray-900 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Explore by Type */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Explore by Type</h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                className={`px-6 py-2 rounded-full transition ${
                  cat.active 
                    ? 'bg-red-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Hidden & Underrated Picks */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-2">Hidden & Underrated Picks</h2>
          <p className="text-gray-600 text-center mb-12">Discover the road less traveled</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hiddenPicks.map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                <div className="relative h-64">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Hidden Gem
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{item.duration}</span>
                    </div>
                    <div className="text-2xl font-bold text-red-600">{item.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="text-red-600 font-semibold hover:underline">
              View all hidden gems →
            </button>
          </div>
        </div>
      </section>

      {/* Nature & Outdoor Escapes */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-2">Nature & Outdoor Escapes</h2>
          <p className="text-gray-600 text-center mb-12">Immerse yourself in pristine wilderness</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {natureEscapes.map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                <div className="relative h-64">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{item.duration}</span>
                    </div>
                    <div className="text-2xl font-bold text-red-600">{item.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="text-red-600 font-semibold hover:underline">
              View all nature experiences →
            </button>
          </div>
        </div>
      </section>

      {/* Cultural & Historical Trails */}
      <section className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-2">Cultural & Historical Trails</h2>
          <p className="text-gray-600 text-center mb-12">Walk through centuries of heritage</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {culturalTrails.map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                <div className="relative h-64">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <div className="flex items-center gap-2 text-gray-600 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{item.duration}</span>
                    </div>
                    <div className="text-2xl font-bold text-red-600">{item.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="text-red-600 font-semibold hover:underline">
              View all cultural tours →
            </button>
          </div>
        </div>
      </section>

      {/* Local Stories */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-2">Local Stories, Real Connections</h2>
          <p className="text-gray-600 text-center mb-12">Hear from travelers who've experienced Nepal</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {localStories.map((story, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                <div className="relative h-48">
                  <img src={story.image} alt={story.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{story.title}</h3>
                  <p className="text-gray-600 mb-4">{story.excerpt}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                      {story.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold">{story.author}</div>
                      <div className="text-sm text-gray-500">{story.date}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Start Your Trek, Your Story Awaits
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            From ancient temples to mountain peaks, discover why Nepal captures the hearts of travelers worldwide
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-red-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-red-700 transition">
              Plan Your Trip
            </button>
            <button className="bg-white text-gray-900 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition">
              Get Inspired
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 px-4 md:px-8 border-t">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Mountain className="w-8 h-8 text-red-600" />
              <span className="text-2xl font-bold">Nepal</span>
            </div>
            <p className="text-gray-600 mb-4">
              Your gateway to authentic Himalayan experiences
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition">
                f
              </button>
              <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition">
                t
              </button>
              <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition">
                in
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Explore</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-red-600">Destinations</a></li>
              <li><a href="#" className="hover:text-red-600">Activities</a></li>
              <li><a href="#" className="hover:text-red-600">Tours</a></li>
              <li><a href="#" className="hover:text-red-600">Stories</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-red-600">About Us</a></li>
              <li><a href="#" className="hover:text-red-600">Contact</a></li>
              <li><a href="#" className="hover:text-red-600">Careers</a></li>
              <li><a href="#" className="hover:text-red-600">Press</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-red-600">Travel Guide</a></li>
              <li><a href="#" className="hover:text-red-600">Blog</a></li>
              <li><a href="#" className="hover:text-red-600">FAQs</a></li>
              <li><a href="#" className="hover:text-red-600">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t text-center text-gray-600">
          <p>&copy; 2024 Nepal Travel. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}