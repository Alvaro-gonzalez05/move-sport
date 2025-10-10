import { useState } from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Catalog, PRODUCTS } from './components/Catalog';
import { ProductDetail } from './components/ProductDetail';
import { Cart, type CartItem } from './components/Cart';
import { Profile } from './components/Profile';
import { Checkout } from './components/Checkout';

type Page = 'home' | 'catalog' | 'product' | 'cart' | 'profile' | 'checkout';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleNavigate = (page: string, productId?: number) => {
    setCurrentPage(page as Page);
    if (productId) {
      setSelectedProductId(productId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: any, size: string, color: string) => {
    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) => item.id === product.id && item.size === size && item.color === color
      );

      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size,
          color,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setTimeout(() => handleNavigate('home'), 3000);
  };

  const selectedProduct = selectedProductId
    ? PRODUCTS.find((p) => p.id === selectedProductId)
    : null;

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartItemsCount={totalCartItems}
      />

      {currentPage === 'home' && <Home onNavigate={handleNavigate} />}

      {currentPage === 'catalog' && <Catalog onNavigate={handleNavigate} />}

      {currentPage === 'product' && selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onAddToCart={handleAddToCart}
          onNavigate={handleNavigate}
        />
      )}

      {currentPage === 'cart' && (
        <Cart
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onNavigate={handleNavigate}
        />
      )}

      {currentPage === 'checkout' && (
        <Checkout
          cartItems={cartItems}
          onNavigate={handleNavigate}
          onClearCart={handleClearCart}
        />
      )}

      {currentPage === 'profile' && <Profile onNavigate={handleNavigate} />}
    </div>
  );
}
