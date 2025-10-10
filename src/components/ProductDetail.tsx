import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ShoppingCart, Check } from 'lucide-react';
import { type Product } from './ProductCard';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onNavigate: (page: string) => void;
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export function ProductDetail({ product, onAddToCart, onNavigate }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors?.[0] || '#000000');
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image */}
          <div className="relative aspect-[3/4] bg-[#F6F6F6] rounded-2xl overflow-hidden">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <p className="text-[#666666] mb-2" style={{ fontWeight: 600 }}>
                {product.category}
              </p>
              <h1 className="text-4xl sm:text-5xl mb-4" style={{ fontWeight: 800 }}>
                {product.name}
              </h1>
              <p className="text-3xl" style={{ fontWeight: 700 }}>
                ${product.price}
              </p>
            </div>

            <div>
              <p className="text-lg text-[#666666] leading-relaxed">
                Designed for the modern woman who moves with purpose. Premium fabrics 
                with four-way stretch, moisture-wicking technology, and a silhouette 
                that flatters while you flow. From studio to street, feel confident 
                in every movement.
              </p>
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <label className="block mb-3" style={{ fontWeight: 600 }}>
                  Color
                </label>
                <div className="flex gap-3">
                  {product.colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedColor(color)}
                      className={`relative w-12 h-12 rounded-full border-2 transition-all hover:scale-110 ${
                        selectedColor === color
                          ? 'border-[#C8FF4D] ring-2 ring-[#C8FF4D] ring-offset-2'
                          : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                    >
                      {selectedColor === color && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Check size={20} className="text-white drop-shadow-md" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            <div>
              <label className="block mb-3" style={{ fontWeight: 600 }}>
                Size
              </label>
              <div className="grid grid-cols-6 gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-lg transition-all ${
                      selectedSize === size
                        ? 'bg-[#C8FF4D] text-[#222222]'
                        : 'bg-[#F6F6F6] text-[#666666] hover:bg-[#efefef]'
                    }`}
                    style={{ fontWeight: 600 }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handleAddToCart}
                className={`w-full py-4 px-6 rounded-full flex items-center justify-center gap-3 transition-all ${
                  added
                    ? 'bg-green-500 text-white'
                    : 'bg-[#C8FF4D] text-[#222222] hover:bg-[#d4ff6d] shadow-lg hover:shadow-xl'
                }`}
                style={{ fontWeight: 700 }}
              >
                {added ? (
                  <>
                    <Check size={20} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={20} />
                    Add to Cart
                  </>
                )}
              </button>
              <button
                onClick={() => onNavigate('catalog')}
                className="w-full py-4 px-6 rounded-full bg-[#F6F6F6] text-[#222222] hover:bg-[#efefef] transition-all"
                style={{ fontWeight: 600 }}
              >
                Continue Shopping
              </button>
            </div>

            {/* Product Features */}
            <div className="pt-4 border-t border-black/5">
              <ul className="space-y-3 text-[#666666]">
                <li className="flex items-start gap-3">
                  <Check size={20} className="text-[#C8FF4D] mt-0.5 flex-shrink-0" />
                  <span>Buttery-soft, moisture-wicking fabric</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={20} className="text-[#C8FF4D] mt-0.5 flex-shrink-0" />
                  <span>Four-way stretch for freedom of movement</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={20} className="text-[#C8FF4D] mt-0.5 flex-shrink-0" />
                  <span>Free shipping on orders over $100</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
