import { Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

export function DesignSystem() {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#F6F6F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-5xl sm:text-6xl mb-4" style={{ fontWeight: 800 }}>
            Design System
          </h1>
          <p className="text-xl text-[#666666]" style={{ fontWeight: 500 }}>
            MOVE Brand Guidelines
          </p>
        </div>

        {/* Colors */}
        <section className="bg-white rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-8" style={{ fontWeight: 800 }}>
            Color Palette
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="h-32 rounded-xl bg-white border-2 border-[#222222] mb-3" />
              <p style={{ fontWeight: 700 }}>White</p>
              <p className="text-sm text-[#666666]">#FFFFFF</p>
              <p className="text-xs text-[#666666] mt-1">Primary Background</p>
            </div>
            <div>
              <div className="h-32 rounded-xl bg-[#F6F6F6] border border-black/10 mb-3" />
              <p style={{ fontWeight: 700 }}>Light Gray</p>
              <p className="text-sm text-[#666666]">#F6F6F6</p>
              <p className="text-xs text-[#666666] mt-1">Secondary Background</p>
            </div>
            <div>
              <div className="h-32 rounded-xl bg-[#222222] mb-3" />
              <p style={{ fontWeight: 700 }}>Soft Black</p>
              <p className="text-sm text-[#666666]">#222222</p>
              <p className="text-xs text-[#666666] mt-1">Text & Icons</p>
            </div>
            <div>
              <div className="h-32 rounded-xl bg-[#C8FF4D] mb-3" />
              <p style={{ fontWeight: 700 }}>Neon Lime</p>
              <p className="text-sm text-[#666666]">#C8FF4D</p>
              <p className="text-xs text-[#666666] mt-1">Primary Accent</p>
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="bg-white rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-8" style={{ fontWeight: 800 }}>
            Typography
          </h2>
          <div className="space-y-6">
            <div className="border-b border-black/5 pb-6">
              <p className="text-sm text-[#666666] mb-2" style={{ fontWeight: 600 }}>
                FONT FAMILY
              </p>
              <p className="text-4xl" style={{ fontWeight: 800 }}>
                Outfit
              </p>
              <p className="text-[#666666] mt-2">
                Google Fonts • Weights: 400, 500, 600, 700, 800
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-[#666666] mb-2" style={{ fontWeight: 600 }}>
                  HEADING 1 / HERO
                </p>
                <h1 className="text-6xl" style={{ fontWeight: 800 }}>
                  Move. Feel. Perform.
                </h1>
                <p className="text-xs text-[#666666] mt-1">
                  64px / Weight 800 / Tracking -0.02em
                </p>
              </div>

              <div>
                <p className="text-sm text-[#666666] mb-2" style={{ fontWeight: 600 }}>
                  HEADING 2
                </p>
                <h2 className="text-4xl" style={{ fontWeight: 800 }}>
                  Shop by Collection
                </h2>
                <p className="text-xs text-[#666666] mt-1">
                  40px / Weight 800 / Tracking -0.01em
                </p>
              </div>

              <div>
                <p className="text-sm text-[#666666] mb-2" style={{ fontWeight: 600 }}>
                  HEADING 3
                </p>
                <h3 className="text-2xl" style={{ fontWeight: 700 }}>
                  Product Title
                </h3>
                <p className="text-xs text-[#666666] mt-1">
                  24px / Weight 700
                </p>
              </div>

              <div>
                <p className="text-sm text-[#666666] mb-2" style={{ fontWeight: 600 }}>
                  BODY TEXT
                </p>
                <p className="text-base">
                  Premium athletic wear designed for those who push boundaries
                </p>
                <p className="text-xs text-[#666666] mt-1">
                  16px / Weight 400 / Line height 1.6
                </p>
              </div>

              <div>
                <p className="text-sm text-[#666666] mb-2" style={{ fontWeight: 600 }}>
                  BUTTON / LABEL
                </p>
                <p style={{ fontWeight: 600 }}>
                  Shop Now
                </p>
                <p className="text-xs text-[#666666] mt-1">
                  16px / Weight 600 / Uppercase optional
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="bg-white rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-8" style={{ fontWeight: 800 }}>
            Buttons
          </h2>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-[#666666] mb-4" style={{ fontWeight: 600 }}>
                PRIMARY BUTTON
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  className="bg-[#C8FF4D] text-[#222222] px-8 py-4 rounded-full hover:bg-[#d4ff6d] transition-all shadow-lg"
                  style={{ fontWeight: 700 }}
                >
                  Add to Cart
                </button>
                <button
                  className="bg-[#C8FF4D] text-[#222222] px-6 py-3 rounded-full hover:bg-[#d4ff6d] transition-all"
                  style={{ fontWeight: 700 }}
                >
                  Shop Now
                </button>
                <button
                  className="bg-[#C8FF4D] text-[#222222] px-5 py-2 rounded-full hover:bg-[#d4ff6d] transition-all text-sm"
                  style={{ fontWeight: 600 }}
                >
                  Small Button
                </button>
              </div>
              <p className="text-xs text-[#666666] mt-3">
                Background: #C8FF4D • Hover: lighten 10% • Border Radius: 999px • Shadow: 0 4px 12px rgba(0,0,0,0.1)
              </p>
            </div>

            <div>
              <p className="text-sm text-[#666666] mb-4" style={{ fontWeight: 600 }}>
                SECONDARY BUTTON
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  className="bg-[#F6F6F6] text-[#222222] px-8 py-4 rounded-full hover:bg-[#efefef] transition-all"
                  style={{ fontWeight: 600 }}
                >
                  Continue Shopping
                </button>
                <button
                  className="bg-white text-[#222222] px-6 py-3 rounded-full hover:bg-[#F6F6F6] transition-all border border-black/5"
                  style={{ fontWeight: 600 }}
                >
                  Learn More
                </button>
              </div>
              <p className="text-xs text-[#666666] mt-3">
                Background: #F6F6F6 or White • Hover: darken 5% • Border Radius: 999px
              </p>
            </div>

            <div>
              <p className="text-sm text-[#666666] mb-4" style={{ fontWeight: 600 }}>
                TEXT BUTTON
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  className="text-[#222222] px-4 py-2 hover:text-[#C8FF4D] transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  View Details →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Form Elements */}
        <section className="bg-white rounded-2xl p-8 mb-8">
          <h2 className="text-3xl mb-8" style={{ fontWeight: 800 }}>
            Form Elements
          </h2>
          <div className="max-w-md space-y-6">
            <div>
              <Label className="mb-2 block">Email Address</Label>
              <Input
                type="email"
                placeholder="your@email.com"
                className="w-full"
              />
              <p className="text-xs text-[#666666] mt-2">
                Background: #F6F6F6 • Border Radius: 8px • Padding: 12px 16px • Focus: ring #C8FF4D
              </p>
            </div>

            <div>
              <Label className="mb-2 block">Password</Label>
              <Input
                type="password"
                placeholder="••••••••"
                className="w-full"
              />
            </div>

            <div>
              <Label className="mb-2 block">Size Selection</Label>
              <div className="grid grid-cols-6 gap-2">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size, index) => (
                  <button
                    key={size}
                    className={`py-3 rounded-lg transition-all ${
                      index === 2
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
          </div>
        </section>

        {/* Icons & Spacing */}
        <section className="bg-white rounded-2xl p-8">
          <h2 className="text-3xl mb-8" style={{ fontWeight: 800 }}>
            Icons & Spacing
          </h2>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-[#666666] mb-4" style={{ fontWeight: 600 }}>
                ICONS
              </p>
              <p className="text-[#666666] mb-4">
                Using Lucide React • Default size: 20px • Color: inherit from text
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#F6F6F6] rounded-lg flex items-center justify-center">
                  <Check size={20} />
                </div>
                <div className="w-12 h-12 bg-[#C8FF4D] rounded-lg flex items-center justify-center">
                  <Check size={20} />
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm text-[#666666] mb-4" style={{ fontWeight: 600 }}>
                SPACING SYSTEM
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-3 bg-[#C8FF4D] rounded" />
                  <p className="text-sm">0.75rem / 12px - Small gaps</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-3 bg-[#C8FF4D] rounded" />
                  <p className="text-sm">1rem / 16px - Default spacing</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-24 h-3 bg-[#C8FF4D] rounded" />
                  <p className="text-sm">1.5rem / 24px - Medium spacing</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-32 h-3 bg-[#C8FF4D] rounded" />
                  <p className="text-sm">2rem / 32px - Large spacing</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm text-[#666666] mb-4" style={{ fontWeight: 600 }}>
                BORDER RADIUS
              </p>
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-[#F6F6F6] rounded-lg flex items-center justify-center text-xs">
                  8px<br/>Cards
                </div>
                <div className="w-20 h-20 bg-[#F6F6F6] rounded-2xl flex items-center justify-center text-xs">
                  16px<br/>Large
                </div>
                <div className="w-20 h-20 bg-[#C8FF4D] rounded-full flex items-center justify-center text-xs">
                  999px<br/>Buttons
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
