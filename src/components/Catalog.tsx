import { useState } from 'react';
import { ProductCard, type Product } from './ProductCard';
import { SlidersHorizontal } from 'lucide-react';

interface CatalogProps {
  onNavigate: (page: string, productId?: number) => void;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Performance Leggings',
    price: 89,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwYWN0aXZld2VhciUyMGxlZ2dpbmdzfGVufDF8fHx8MTc2MDExMzI5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Women',
    colors: ['#C8FF4D', '#000000', '#8B4513']
  },
  {
    id: 2,
    name: 'Soft Ribbed Bra',
    price: 68,
    image: 'https://images.unsplash.com/photo-1622866654030-fb0958200023?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBqYWNrZXQlMjBob29kaWV8ZW58MXx8fHwxNzYwMTExNTQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Women',
    colors: ['#FFFFFF', '#C8FF4D', '#000000']
  },
  {
    id: 3,
    name: 'Cloud Sneakers',
    price: 159,
    image: 'https://images.unsplash.com/photo-1719523677291-a395426c1a87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXMlMjBzbmVha2Vyc3xlbnwxfHx8fDE3NTk5OTg4Njh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Shoes',
    colors: ['#FFFFFF', '#000000', '#C8FF4D']
  },
  {
    id: 4,
    name: 'Flow Tank Top',
    price: 49,
    image: 'https://images.unsplash.com/photo-1643622782660-30dedcd8d75a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjbG90aGluZyUyMGFwcGFyZWx8ZW58MXx8fHwxNzYwMTExNTM5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Women',
    colors: ['#FFFFFF', '#C8FF4D', '#FFB6C1']
  },
  {
    id: 5,
    name: 'Studio Tote',
    price: 79,
    image: 'https://images.unsplash.com/photo-1733744578226-a85ec9830e87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBhY2Nlc3NvcmllcyUyMGJhZ3xlbnwxfHx8fDE3NjAwOTEyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Accessories',
    colors: ['#000000', '#C8FF4D', '#E8E8E8']
  },
  {
    id: 6,
    name: 'Luxe Yoga Mat',
    price: 89,
    image: 'https://images.unsplash.com/photo-1655943508401-5f1e2cce820e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwd29tYW4lMjBtZWRpdGF0aW9ufGVufDF8fHx8MTc2MDAyNzY4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Accessories',
    colors: ['#8B4789', '#C8FF4D', '#000000']
  },
  {
    id: 7,
    name: 'Seamless Set',
    price: 128,
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1pbmluZSUyMGF0aGxldGljJTIwd2VhcnxlbnwxfHx8fDE3NjAxMTMyOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Women',
    colors: ['#C8FF4D', '#000000', '#C8B6E2']
  },
  {
    id: 8,
    name: 'High Rise Shorts',
    price: 58,
    image: 'https://images.unsplash.com/photo-1661241147413-0ec0749ac917?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHdvbWFuJTIwcnVubmluZ3xlbnwxfHx8fDE3NjAwMzE5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Women',
    colors: ['#000000', '#C8FF4D', '#FFFFFF']
  }
];

export function Catalog({ onNavigate }: CatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const categories = ['All', 'Men', 'Women', 'Shoes', 'Accessories'];
  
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
