import { useCallback } from 'react';
import './App.css';
import { CartProvider } from './context/CartContext';
import { useCart } from './hooks/useCart';
import { ProductCard } from './components/ProductCard';
import { Notification } from './components/Notification';

function AppContent() {
  const { addToCart, notification } = useCart();

  const handleAddToCart = useCallback(() => {
    const product = {
      id: 1,
      name: 'The north coat',
      price: 260,
      image: 'https://api.builder.io/api/v1/image/assets/TEMP/c9b7f401f8d80212c26cb36103a6b5c42c6d4f72?width=280',
    };
    addToCart(product);
  }, [addToCart]);

  const handleAddToWishlist = useCallback(() => {
    console.log('Added to wishlist');
  }, []);

  const handleQuickView = useCallback(() => {
    console.log('Quick view opened');
  }, []);

  return (
    <div className="App">
      <ProductCard
        id={1}
        name="The north coat"
        image="https://api.builder.io/api/v1/image/assets/TEMP/c9b7f401f8d80212c26cb36103a6b5c42c6d4f72?width=280"
        salePrice="260"
        originalPrice="360"
        rating={5}
        reviewCount={65}
        onAddToCart={handleAddToCart}
        onAddToWishlist={handleAddToWishlist}
        onQuickView={handleQuickView}
      />
      <Notification type={notification?.type} message={notification?.message} />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
