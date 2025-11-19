import { Gift, Tag, Clock, Zap } from 'lucide-react';

const offers = [
  {
    id: 1,
    title: 'Weekend Special',
    discount: '30% OFF',
    description: 'On all gold jewelry',
    code: 'WEEKEND30',
    image: 'https://images.pexels.com/photos/1457843/pexels-photo-1457843.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-amber-500 to-orange-500',
    icon: Tag,
  },
  {
    id: 2,
    title: 'Flash Sale',
    discount: '50% OFF',
    description: 'Limited time offer',
    code: 'FLASH50',
    image: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-red-500 to-pink-500',
    icon: Zap,
  },
  {
    id: 3,
    title: 'New Member',
    discount: '25% OFF',
    description: 'First purchase bonus',
    code: 'WELCOME25',
    image: 'https://images.pexels.com/photos/1458897/pexels-photo-1458897.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-purple-500 to-indigo-500',
    icon: Gift,
  },
];

const OffersSection = () => {
  return (
    <section id="offers" className="py-20 bg-gradient-to-b from-amber-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-red-800 px-4 py-2 rounded-full mb-4">
            <Gift className="w-5 h-5" />
            <span className="font-semibold">Exclusive Offers</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Limited Time Deals
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't miss out on these incredible savings on premium jewelry
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {offers.map((offer) => {
            const Icon = offer.icon;
            return (
              <div
                key={offer.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${offer.gradient} opacity-70`} />

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                    <Icon className="w-12 h-12 mb-4 animate-bounce" />
                    <p className="text-sm font-semibold uppercase tracking-wider mb-2">
                      {offer.title}
                    </p>
                    <h3 className="text-5xl font-bold mb-2">{offer.discount}</h3>
                    <p className="text-lg">{offer.description}</p>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-br from-white to-amber-50">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600 font-medium">Use Code:</span>
                    <div className="bg-gray-900 text-amber-400 px-4 py-2 rounded-lg font-mono font-bold">
                      {offer.code}
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-gray-900 to-gray-800 text-white py-3 rounded-full font-semibold hover:from-gray-800 hover:to-gray-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Shop Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6TTI0IDQyYzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-20" />

          <div className="relative z-10">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Clock className="w-5 h-5" />
              <span className="font-semibold">Hurry! Limited Time Only</span>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Get Up to 60% Off on Selected Items
            </h3>
            <p className="text-lg mb-8 text-white/90">
              Plus free shipping on orders above $500
            </p>

            <button className="bg-white text-amber-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Explore All Offers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
