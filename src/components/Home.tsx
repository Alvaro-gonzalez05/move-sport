import { ArrowRight, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomeProps {
  onNavigate: (page: string, productId?: number) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const collections = [
    {
      title: 'Yoga & Pilates',
      image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHlvZ2ElMjB3b3Jrb3V0fGVufDF8fHx8MTc2MDExMzI5MHww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'yoga'
    },
    {
      title: 'Running',
      image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHJ1bm5pbmclMjBvdXRkb29yfGVufDF8fHx8MTc2MDExMzI5MXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'running'
    },
    {
      title: 'Studio',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1pbmluZSUyMGF0aGxldGljJTIwd2VhcnxlbnwxfHx8fDE3NjAxMTMyOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'studio'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-5rem)] sm:h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-transparent z-10" />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1661241147413-0ec0749ac917?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHdvbWFuJTIwcnVubmluZ3xlbnwxfHx8fDE3NjAwMzE5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <h1 
            className="text-5xl sm:text-7xl lg:text-8xl text-white mb-6 tracking-tight"
            style={{ fontWeight: 800 }}
          >
            Move. Feel.<br />Perform.
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto" style={{ fontWeight: 500 }}>
            Premium athletic wear designed for those who push boundaries
          </p>
          <button
            onClick={() => onNavigate('catalog')}
            className="group bg-[#C8FF4D] text-[#222222] px-8 py-4 rounded-full inline-flex items-center gap-2 hover:bg-[#d4ff6d] transition-all hover:gap-4 shadow-lg hover:shadow-xl"
            style={{ fontWeight: 700 }}
          >
            Shop Now
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-5xl mb-4" style={{ fontWeight: 800 }}>
            Shop by Collection
          </h2>
          <p className="text-lg text-[#666666]" style={{ fontWeight: 500 }}>
            Discover your perfect fit
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <button
              key={index}
              onClick={() => onNavigate('catalog')}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden"
            >
              <ImageWithFallback
                src={collection.image}
                alt={collection.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-end p-8 text-white">
                <h3 className="text-3xl mb-2" style={{ fontWeight: 800 }}>
                  {collection.title}
                </h3>
                <div className="flex items-center gap-1 text-[#C8FF4D] opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  <span style={{ fontWeight: 600 }}>Explore</span>
                  <ChevronRight size={20} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Banner */}
      <section className="relative h-[400px] sm:h-[500px] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1643622782660-30dedcd8d75a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjbG90aGluZyUyMGFwcGFyZWx8ZW58MXx8fHwxNzYwMTExNTM5fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Featured"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h2 className="text-4xl sm:text-6xl text-white mb-4" style={{ fontWeight: 800 }}>
              New Arrivals
            </h2>
            <p className="text-lg sm:text-xl text-white/90 mb-6" style={{ fontWeight: 500 }}>
              Elevate your performance
            </p>
            <button
              onClick={() => onNavigate('catalog')}
              className="bg-white text-[#222222] px-8 py-4 rounded-full hover:bg-[#C8FF4D] transition-all shadow-lg"
              style={{ fontWeight: 700 }}
            >
              Discover Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F6F6F6] mt-24 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-3xl sm:text-4xl mb-4 tracking-tighter" style={{ fontWeight: 800 }}>
            MOVE
          </div>
          <p className="text-[#666666]">© 2025 MOVE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
