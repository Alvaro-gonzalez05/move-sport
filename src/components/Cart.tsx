import { Trash2, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

interface CartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onNavigate: (page: string) => void;
}

export function Cart({ cartItems, onUpdateQuantity, onRemoveItem, onNavigate }: CartProps) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <ShoppingBag size={64} className="mx-auto mb-6 text-[#C8FF4D]" />
            <h2 className="text-3xl mb-4" style={{ fontWeight: 800 }}>
              Your cart is empty
            </h2>
            <p className="text-lg text-[#666666] mb-8">
              Start adding items to your cart
            </p>
            <button
              onClick={() => onNavigate('catalog')}
              className="bg-[#C8FF4D] text-[#222222] px-8 py-4 rounded-full hover:bg-[#d4ff6d] transition-all shadow-lg"
              style={{ fontWeight: 700 }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl mb-12" style={{ fontWeight: 800 }}>
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-black/5 rounded-2xl p-4 sm:p-6 hover:border-black/10 transition-colors"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[#F6F6F6] rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="mb-2" style={{ fontWeight: 700 }}>
                        {item.name}
                      </h3>
                      <div className="flex gap-4 text-sm text-[#666666] mb-2">
                        <span>Size: {item.size}</span>
                        <span className="flex items-center gap-1">
                          Color:
                          <div
                            className="w-4 h-4 rounded-full border border-gray-300 ml-1"
                            style={{ backgroundColor: item.color }}
                          />
                        </span>
                      </div>
                      <p className="text-lg" style={{ fontWeight: 700 }}>
                        ${item.price}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2 bg-[#F6F6F6] rounded-lg">
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                          }
                          className="px-4 py-2 hover:bg-[#efefef] rounded-lg transition-colors"
                          style={{ fontWeight: 600 }}
                        >
                          −
                        </button>
                        <span className="px-3" style={{ fontWeight: 600 }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-4 py-2 hover:bg-[#efefef] rounded-lg transition-colors"
                          style={{ fontWeight: 600 }}
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#F6F6F6] rounded-2xl p-6 sticky top-24">
              <h2 className="text-2xl mb-6" style={{ fontWeight: 800 }}>
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-[#9CA3AF]">Subtotal</span>
                  <span style={{ fontWeight: 600 }}>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9CA3AF]">Shipping</span>
                  <span style={{ fontWeight: 600 }}>
                    {shipping === 0 ? 'Free' : `${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-sm text-[#9CA3AF]">
                    Free shipping on orders over $100
                  </p>
                )}
                <div className="border-t border-black/10 pt-4 flex justify-between text-lg">
                  <span style={{ fontWeight: 700 }}>Total</span>
                  <span style={{ fontWeight: 700 }}>${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('checkout')}
                className="w-full bg-[#C8FF4D] text-[#222222] py-4 px-6 rounded-full hover:bg-[#d4ff6d] transition-all mb-3 shadow-lg hover:shadow-xl"
                style={{ fontWeight: 700 }}
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => onNavigate('catalog')}
                className="w-full bg-white text-[#222222] py-4 px-6 rounded-full hover:bg-[#efefef] transition-all border border-black/5"
                style={{ fontWeight: 600 }}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
