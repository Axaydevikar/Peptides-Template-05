import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { Categories } from './components/Categories';
import { Products } from './components/Products';
import { QualityPipeline } from './components/QualityPipeline';
import { CoaLookup } from './components/CoaLookup';
import { Stats } from './components/Stats';
import { BundleCalculator } from './components/BundleCalculator';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { PRODUCTS, Product, ProductCategory } from './data/catalog';

const INITIAL_CART: CartItem[] = [
  { product: PRODUCTS[0], quantity: 1 },
  { product: PRODUCTS[2], quantity: 1 },
];

export function App() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchedLot, setSearchedLot] = useState<string | null>(null);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (category: 'All' | ProductCategory) => {
    setActiveCategory(category);
    scrollToSection('shop');
  };

  const handleVerifyLot = (lot: string) => {
    setSearchedLot(lot);
    scrollToSection('coa');
  };

  return (
    <div className="min-h-screen bg-[#030b1f] text-white flex flex-col w-full overflow-x-clip">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onVerifyLot={handleVerifyLot}
      />

      <main className="flex flex-col w-full">
        <Hero
          onShopClick={() => scrollToSection('shop')}
          onReadCoaClick={() => scrollToSection('coa')}
        />
        <TrustBar />
        <Categories onSelectCategory={handleSelectCategory} />
        <Products
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddToCart={handleAddToCart}
        />
        <QualityPipeline />
        <CoaLookup externalLot={searchedLot} />
        <Stats />
        <BundleCalculator />
        <Faq />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClear={() => setCart([])}
      />
    </div>
  );
}

export default App;
