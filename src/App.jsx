import { useState } from 'react';
import Header from './components/Header';
import Carousel from './components/Carousel';
import TrendingCollection from './components/TrendingCollection';
import OffersSection from './components/OffersSection';
import GenderCollection from './components/GenderCollection';
import Guidance from './components/Guidance';
import Footer from './components/Footer';
import CartPage from './components/CartPage';
import { CartProvider } from './context/CartContext';

function App() {
  const [showCart, setShowCart] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <Header onCartClick={() => setShowCart(true)} />

        {showCart ? (
          <CartPage onClose={() => setShowCart(false)} />
        ) : (
          <>
            <Carousel />
            <TrendingCollection />
            <OffersSection />
            <GenderCollection />
            <Guidance />
            <Footer />
          </>
        )}
      </div>
    </CartProvider>
  );
}

export default App;
