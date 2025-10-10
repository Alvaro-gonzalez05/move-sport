import { User, Package, MapPin, CreditCard } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProfileProps {
  onNavigate: (page: string) => void;
}

const ORDERS = [
  {
    id: 'ORD-2025-001',
    date: 'October 5, 2025',
    total: 218,
    status: 'Delivered',
    items: [
      { name: 'Yellow Set', image: 'https://i.pinimg.com/originals/4d/ac/68/4dac68e6a03480e00e205824328d8462.jpg' },
      { name: 'Performance Gym Set', image: 'https://i.pinimg.com/originals/47/6e/42/476e42f85fdfe39644a5038b0ff5b251.jpg' },
    ]
  },
  {
    id: 'ORD-2025-002',
    date: 'September 28, 2025',
    total: 159,
    status: 'Delivered',
    items: [
      { name: 'Black Sport Set', image: 'https://i.pinimg.com/originals/e7/c9/84/e7c984a1f50ed80058ec0ee59256eb92.jpg' },
    ]
  },
  {
    id: 'ORD-2025-003',
    date: 'September 15, 2025',
    total: 128,
    status: 'Delivered',
    items: [
      { name: 'Blue Pilates Set', image: 'https://i.pinimg.com/originals/9a/84/3c/9a843c6bfc3a09179960edafd3acf250.jpg' },
      { name: 'Zen Yoga Set', image: 'https://i.pinimg.com/originals/38/f0/a2/38f0a256324e07d0e9d1a5aa8fcd06c1.jpg' },
    ]
  },
];

export function Profile({ onNavigate }: ProfileProps) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl mb-12" style={{ fontWeight: 800 }}>
          My Account
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="space-y-6">
            {/* Personal Info */}
            <div className="bg-[#F6F6F6] rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#C8FF4D] rounded-full flex items-center justify-center">
                  <User size={32} className="text-[#222222]" />
                </div>
                <div>
                  <h2 className="text-xl" style={{ fontWeight: 700 }}>
                    Alex Johnson
                  </h2>
                  <p className="text-[#666666]">alex.j@example.com</p>
                </div>
              </div>
              <button className="w-full bg-white text-[#222222] py-3 px-4 rounded-lg hover:bg-[#efefef] transition-all border border-black/5" style={{ fontWeight: 600 }}>
                Edit Profile
              </button>
            </div>

            {/* Quick Links */}
            <div className="bg-[#F6F6F6] rounded-2xl p-6 space-y-3">
              <button className="w-full flex items-center gap-3 p-3 hover:bg-white rounded-lg transition-colors text-left">
                <MapPin size={20} className="text-[#666666]" />
                <span style={{ fontWeight: 600 }}>Shipping Addresses</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 hover:bg-white rounded-lg transition-colors text-left">
                <CreditCard size={20} className="text-[#666666]" />
                <span style={{ fontWeight: 600 }}>Payment Methods</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 hover:bg-white rounded-lg transition-colors text-left">
                <Package size={20} className="text-[#666666]" />
                <span style={{ fontWeight: 600 }}>Order History</span>
              </button>
            </div>
          </div>

          {/* Order History */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl mb-2" style={{ fontWeight: 800 }}>
                Order History
              </h2>
              <p className="text-[#666666]">{ORDERS.length} total orders</p>
            </div>

            <div className="space-y-4">
              {ORDERS.map((order) => (
                <div
                  key={order.id}
                  className="bg-white border border-black/5 rounded-2xl p-6 hover:border-black/10 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div>
                      <p className="text-sm text-[#666666] mb-1">{order.date}</p>
                      <p className="text-lg" style={{ fontWeight: 700 }}>
                        {order.id}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm" style={{ fontWeight: 600 }}>
                        {order.status}
                      </span>
                      <p className="text-lg" style={{ fontWeight: 700 }}>
                        ${order.total}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 mb-4">
                    {order.items.map((item, index) => (
                      <div
                        key={index}
                        className="w-16 h-16 bg-[#F6F6F6] rounded-lg overflow-hidden"
                      >
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 bg-[#F6F6F6] text-[#222222] py-3 px-4 rounded-lg hover:bg-[#efefef] transition-all" style={{ fontWeight: 600 }}>
                      View Details
                    </button>
                    <button className="flex-1 bg-[#C8FF4D] text-[#222222] py-3 px-4 rounded-lg hover:bg-[#d4ff6d] transition-all" style={{ fontWeight: 600 }}>
                      Buy Again
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('catalog')}
              className="w-full mt-6 bg-[#F6F6F6] text-[#222222] py-4 px-6 rounded-full hover:bg-[#efefef] transition-all"
              style={{ fontWeight: 600 }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
