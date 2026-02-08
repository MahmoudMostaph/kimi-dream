import { CartProvider } from '@/hooks/useCart';
import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import Products from '@/sections/Products';
import Features from '@/sections/Features';
import Testimonials from '@/sections/Testimonials';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';
import Cart from '@/sections/Cart';
import ChatBot from '@/sections/ChatBot';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white" dir="rtl">
        <Header />
        <main>
          <Hero />
          <Products />
          <Features />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <Cart />
        <ChatBot />
      </div>
    </CartProvider>
  );
}

export default App;
