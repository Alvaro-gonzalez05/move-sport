import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  colors?: string[];
}

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group w-full text-left"
    >
      <div className="relative aspect-[3/4] bg-[#F6F6F6] rounded-lg overflow-hidden mb-3">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className={`absolute inset-0 bg-black/0 transition-all duration-300 ${
            isHovered ? 'bg-black/5' : ''
          }`}
        />
        {isHovered && (
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full">
              <p className="text-[#222222]" style={{ fontWeight: 700 }}>
                ${product.price}
              </p>
            </div>
            {product.colors && product.colors.length > 0 && (
              <div className="flex gap-1.5">
                {product.colors.slice(0, 3).map((color, index) => (
                  <div
                    key={index}
                    className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <div className="space-y-1">
        <h3 className="text-[#222222] transition-colors group-hover:text-[#C8FF4D]" style={{ fontWeight: 600 }}>
          {product.name}
        </h3>
        <p className="text-sm text-[#666666]">{product.category}</p>
      </div>
    </button>
  );
}
