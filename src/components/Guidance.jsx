import { BookOpen, Shield, Truck, RotateCcw, Gem, HelpCircle } from 'lucide-react';

const guides = [
  {
    id: 1,
    icon: Gem,
    title: 'Jewelry Care Guide',
    description: 'Learn how to maintain the sparkle and brilliance of your precious jewelry pieces',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 2,
    icon: Shield,
    title: 'Authenticity Guarantee',
    description: 'Every piece comes with certification and lifetime authenticity guarantee',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 3,
    icon: Truck,
    title: 'Free Shipping & Insurance',
    description: 'Complimentary insured shipping on all orders with tracking',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    icon: RotateCcw,
    title: '30-Day Returns',
    description: 'Not satisfied? Return or exchange within 30 days, no questions asked',
    color: 'from-amber-500 to-orange-500',
  },
];

const faqs = [
  {
    question: 'What metals do you use?',
    answer: 'We use only premium metals including 14K & 18K gold, platinum, and sterling silver.',
  },
  {
    question: 'Are the diamonds certified?',
    answer: 'Yes, all diamonds come with GIA or IGI certification for authenticity.',
  },
  {
    question: 'Do you offer resizing?',
    answer: 'Free resizing is available within 60 days of purchase for rings.',
  },
  {
    question: 'What is your warranty policy?',
    answer: 'All jewelry comes with a lifetime warranty against manufacturing defects.',
  },
];

const Guidance = () => {
  return (
    <section id="guidance" className="py-20 bg-gradient-to-b from-amber-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-4">
            <BookOpen className="w-5 h-5" />
            <span className="font-semibold">Customer Care</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your Shopping Guide
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know for a confident and delightful shopping experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <div
                key={guide.id}
                className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 text-center"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${guide.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {guide.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {guide.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-8 md:p-10">
            <div className="flex items-center space-x-3 mb-8">
              <HelpCircle className="w-8 h-8 text-amber-600" />
              <h3 className="text-3xl font-bold text-gray-900">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <h4 className="font-bold text-gray-900 mb-2 text-lg">
                    {faq.question}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-10 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Need Personal Assistance?
            </h3>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              Our jewelry experts are here to help you find the perfect piece or answer any questions you may have.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-4">
                <div className="bg-amber-500 rounded-full p-2">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Live Chat Support</p>
                  <p className="text-gray-300 text-sm">Available 9 AM - 9 PM EST</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-amber-500 rounded-full p-2">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Email Support</p>
                  <p className="text-gray-300 text-sm">support@coveringjewellery.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-amber-500 rounded-full p-2">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Phone Support</p>
                  <p className="text-gray-300 text-sm">1-800-JEWELRY</p>
                </div>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white py-4 rounded-full font-bold text-lg hover:from-amber-600 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Contact Us Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guidance;
