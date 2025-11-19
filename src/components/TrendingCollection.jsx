import { TrendingUp, Star, Eye } from 'lucide-react';
import ProductCard from './ProductCard';

const trendingProducts = [
  {
    id: 1,
    name: 'Eternal Diamond Ring',
    price: 2499,
    originalPrice: 3199,
    rating: 4.9,
    reviews: 234,
    image: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800',
    badge: 'Bestseller',
    category: 'Rings',
  },
  {
    id: 2,
    name: 'Golden Vintage Necklace',
    price: 1899,
    originalPrice: 2499,
    rating: 4.8,
    reviews: 189,
    image: 'https://images.pexels.com/photos/1472662/pexels-photo-1472662.jpeg?auto=compress&cs=tinysrgb&w=800',
    badge: 'Trending',
    category: 'Necklaces',
  },
  {
    id: 3,
    name: 'Pearl Drop Earrings',
    price: 899,
    originalPrice: 1299,
    rating: 4.7,
    reviews: 156,
    image: 'https://images.pexels.com/photos/6293344/pexels-photo-6293344.jpeg?auto=compress&cs=tinysrgb&w=800',
    badge: 'New Arrival',
    category: 'Earrings',
  },
  {
    id: 4,
    name: 'Rose Gold Bracelet',
    price: 1299,
    originalPrice: 1799,
    rating: 4.9,
    reviews: 203,
    image: 'https://images.pexels.com/photos/1458897/pexels-photo-1458897.jpeg?auto=compress&cs=tinysrgb&w=800',
    badge: 'Hot',
    category: 'Bracelets',
  },
  {
    id: 5,
    name: 'Sapphire Pendant Set',
    price: 3499,
    originalPrice: 4299,
    rating: 5.0,
    reviews: 178,
    image: 'https://images.pexels.com/photos/1191536/pexels-photo-1191536.jpeg?auto=compress&cs=tinysrgb&w=800',
    badge: 'Exclusive',
    category: 'Pendants',
  },
  {
    id: 6,
    name: 'Emerald Stud Earrings',
    price: 1599,
    originalPrice: 2099,
    rating: 4.8,
    reviews: 145,
    image: 'https://images.pexels.com/photos/3672825/pexels-photo-3672825.jpeg?auto=compress&cs=tinysrgb&w=800',
    badge: 'Limited',
    category: 'Earrings',
  },
];

const TrendingCollection = () => {
  return (
    <section id="trending" className="py-20 bg-gradient-to-b from-white to-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-5 h-5" />
            <span className="font-semibold">Trending Now</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Most Loved Collection
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most sought-after pieces that have captured hearts worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-8 py-4 rounded-full font-semibold hover:from-amber-600 hover:to-yellow-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
            <Eye className="w-5 h-5" />
            <span>View All Trending Items</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TrendingCollection;
