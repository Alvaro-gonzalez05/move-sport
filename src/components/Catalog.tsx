import { useState } from 'react';
import { ProductCard, type Product } from './ProductCard';
import { SlidersHorizontal } from 'lucide-react';

interface CatalogProps {
  onNavigate: (page: string, productId?: number) => void;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Yellow Set',
    price: 89,
    image: 'https://i.pinimg.com/originals/4d/ac/68/4dac68e6a03480e00e205824328d8462.jpg',
    category: 'Sets',
    colors: ['#C8FF4D', '#000000', '#8B4513']
  },
  {
    id: 2,
    name: 'Blue Pilates Set',
    price: 68,
    image: 'https://i.pinimg.com/originals/9a/84/3c/9a843c6bfc3a09179960edafd3acf250.jpg',
    category: 'Sets',
    colors: ['#FFFFFF', '#C8FF4D', '#000000']
  },
  {
    id: 3,
    name: 'Black Sport Set',
    price: 159,
    image: 'https://i.pinimg.com/originals/e7/c9/84/e7c984a1f50ed80058ec0ee59256eb92.jpg',
    category: 'Sets',
    colors: ['#FFFFFF', '#000000', '#C8FF4D']
  },
  {
    id: 4,
    name: 'Athleisure Collection',
    price: 49,
    image: 'https://i.pinimg.com/originals/74/a3/a1/74a3a13761eeb92049e47a52559307c4.jpg',
    category: 'Sets',
    colors: ['#FFFFFF', '#C8FF4D', '#FFB6C1']
  },
  {
    id: 5,
    name: 'Sport Chic Set',
    price: 79,
    image: 'https://i.pinimg.com/originals/3c/5d/0c/3c5d0cf06d117644bdc3b50d096e45df.jpg',
    category: 'Sets',
    colors: ['#000000', '#C8FF4D', '#E8E8E8']
  },
  {
    id: 6,
    name: 'Organic Cotton Set',
    price: 89,
    image: 'https://i.pinimg.com/originals/b8/55/c5/b855c546b47bb7f3779119bd5923e9e6.jpg',
    category: 'Sets',
    colors: ['#8B4789', '#C8FF4D', '#000000']
  },
  {
    id: 7,
    name: 'Performance Gym Set',
    price: 128,
    image: 'https://i.pinimg.com/originals/47/6e/42/476e42f85fdfe39644a5038b0ff5b251.jpg',
    category: 'Sets',
    colors: ['#C8FF4D', '#000000', '#C8B6E2']
  },
  {
    id: 8,
    name: 'Zen Yoga Set',
    price: 58,
    image: 'https://i.pinimg.com/originals/38/f0/a2/38f0a256324e07d0e9d1a5aa8fcd06c1.jpg',
    category: 'Sets',
    colors: ['#000000', '#C8FF4D', '#FFFFFF']
  }
];

export function Catalog({ onNavigate }: CatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const categories = ['All', 'Sets'];
  
  const filteredProducts = selectedCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-6xl mb-4" style={{ fontWeight: 800 }}>
            Shop All
          </h1>
          <p className="text-lg text-[#666666]" style={{ fontWeight: 500 }}>
            {filteredProducts.length} products
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-[#666666]">
            <SlidersHorizontal size={20} />
            <span style={{ fontWeight: 600 }}>Filter:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full transition-all ${
                selectedCategory === category
                  ? 'bg-[#C8FF4D] text-[#222222]'
                  : 'bg-[#F6F6F6] text-[#666666] hover:bg-[#efefef]'
              }`}
              style={{ fontWeight: 600 }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => onNavigate('product', product.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export { PRODUCTS };
