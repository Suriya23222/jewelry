import { useState } from 'react';
import { Users, Sparkles } from 'lucide-react';
import ProductCard from './ProductCard';

const collections = {
  women: [
    {
      id: 101,
      name: 'Delicate Rose Ring',
      price: 1299,
      originalPrice: 1799,
      rating: 4.8,
      reviews: 142,
      image: 'https://images.pexels.com/photos/1458897/pexels-photo-1458897.jpeg?auto=compress&cs=tinysrgb&w=800',
      badge: 'Popular',
      category: 'Women\'s Rings',
    },
    {
      id: 102,
      name: 'Pearl Strand Necklace',
      price: 1899,
      originalPrice: 2399,
      rating: 4.9,
      reviews: 198,
      image: 'https://images.pexels.com/photos/1472662/pexels-photo-1472662.jpeg?auto=compress&cs=tinysrgb&w=800',
      badge: 'Bestseller',
      category: 'Women\'s Necklaces',
    },
    {
      id: 103,
      name: 'Butterfly Earrings',
      price: 899,
      originalPrice: 1199,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.pexels.com/photos/6293344/pexels-photo-6293344.jpeg?auto=compress&cs=tinysrgb&w=800',
      badge: 'New',
      category: 'Women\'s Earrings',
    },
  ],
  men: [
    {
      id: 201,
      name: 'Bold Signet Ring',
      price: 1499,
      originalPrice: 1999,
      rating: 4.8,
      reviews: 134,
      image: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800',
      badge: 'Trending',
      category: 'Men\'s Rings',
    },
    {
      id: 202,
      name: 'Steel Chain Bracelet',
      price: 799,
      originalPrice: 1099,
      rating: 4.7,
      reviews: 112,
      image: 'https://images.pexels.com/photos/1721944/pexels-photo-1721944.jpeg?auto=compress&cs=tinysrgb&w=800',
      badge: 'Popular',
      category: 'Men\'s Bracelets',
    },
    {
      id: 203,
      name: 'Classic Cufflinks',
      price: 599,
      originalPrice: 899,
      rating: 4.6,
      reviews: 89,
      image: 'https://images.pexels.com/photos/3672825/pexels-photo-3672825.jpeg?auto=compress&cs=tinysrgb&w=800',
      badge: 'Classic',
      category: 'Men\'s Accessories',
    },
  ],
  unisex: [
    {
      id: 301,
      name: 'Modern Minimalist Ring',
      price: 999,
      originalPrice: 1399,
      rating: 4.9,
      reviews: 167,
      image: 'https://images.pexels.com/photos/1191536/pexels-photo-1191536.jpeg?auto=compress&cs=tinysrgb&w=800',
      badge: 'Bestseller',
      category: 'Unisex Rings',
    },
    {
      id: 302,
      name: 'Leather Band Watch',
      price: 1799,
      originalPrice: 2299,
      rating: 4.8,
      reviews: 201,
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
      badge: 'Limited',
      category: 'Unisex Watches',
    },
    {
      id: 303,
      name: 'Silver Chain Pendant',
      price: 1299,
      originalPrice: 1699,
      rating: 4.7,
      reviews: 143,
      image: 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=800',
      badge: 'New',
      category: 'Unisex Pendants',
    },
  ],
};

const GenderCollection = () => {
  const [activeTab, setActiveTab] = useState('women');

  const tabs = [
    { id: 'women', label: 'Women\'s Collection', emoji: '👗' },
    { id: 'men', label: 'Men\'s Collection', emoji: '👔' },
    { id: 'unisex', label: 'Unisex Collection', emoji: '✨' },
  ];

  return (
    <section id="collections" className="py-20 bg-gradient-to-b from-white to-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full mb-4">
            <Users className="w-5 h-5" />
            <span className="font-semibold">Shop by Style</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Curated Collections
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find the perfect piece designed for your unique style
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white rounded-full p-2 shadow-lg">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-md transform scale-105'
                    : 'text-gray-600 hover:text-amber-600'
                }`}
              >
                <span className="mr-2">{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-fadeIn">
          {collections[activeTab].map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <Sparkles className="absolute top-10 left-10 w-16 h-16 text-amber-400 animate-pulse" />
            <Sparkles className="absolute bottom-10 right-10 w-12 h-12 text-amber-400 animate-pulse" style={{ animationDelay: '1s' }} />
            <Sparkles className="absolute top-1/2 left-1/3 w-8 h-8 text-amber-400 animate-pulse" style={{ animationDelay: '2s' }} />
          </div>

          <div className="relative z-10 text-center text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-lg mb-8 text-gray-300">
              Our expert jewelers can create custom pieces tailored to your vision
            </p>
            <button className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:from-amber-600 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Request Custom Design
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenderCollection;
