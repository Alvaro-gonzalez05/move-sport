import { useState } from 'react';
import { CreditCard, Lock, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import type { CartItem } from './Cart';

interface CheckoutProps {
  cartItems: CartItem[];
  onNavigate: (page: string) => void;
  onClearCart: () => void;
}

export function Checkout({ cartItems, onNavigate, onClearCart }: CheckoutProps) {
  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    setTimeout(() => {
      onClearCart();
    }, 2000);
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 animate-in zoom-in duration-500">
              <CheckCircle2 size={48} className="text-green-600" />
            </div>
            <h1 className="text-4xl sm:text-5xl mb-4" style={{ fontWeight: 800 }}>
              Order Confirmed!
            </h1>
            <p className="text-lg text-[#9CA3AF] mb-8">
              Thank you for your purchase. We've sent a confirmation email to {formData.email}
            </p>
            <div className="bg-[#F6F6F6] rounded-2xl p-6 mb-8 max-w-md mx-auto">
              <p className="text-sm text-[#666666] mb-2">Order Number</p>
              <p className="text-2xl" style={{ fontWeight: 700 }}>
                #MOVE{Math.floor(100000 + Math.random() * 900000)}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('profile')}
                className="bg-[#C8FF4D] text-[#222222] px-8 py-4 rounded-full hover:bg-[#d4ff6d] transition-all shadow-lg"
                style={{ fontWeight: 700 }}
              >
                View Order Details
              </button>
              <button
                onClick={() => onNavigate('catalog')}
                className="bg-white text-[#222222] px-8 py-4 rounded-full hover:bg-[#F6F6F6] transition-all border border-black/5"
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

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#F6F6F6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <button
          onClick={() => step === 'payment' ? setStep('shipping') : onNavigate('cart')}
          className="flex items-center gap-2 text-[#666666] hover:text-[#222222] transition-colors mb-8"
          style={{ fontWeight: 600 }}
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <h1 className="text-4xl sm:text-5xl mb-8" style={{ fontWeight: 800 }}>
          Checkout
        </h1>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-12">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 'shipping' ? 'bg-[#C8FF4D] text-[#222222]' : 'bg-white'
            }`} style={{ fontWeight: 700 }}>
              1
            </div>
            <span className={step === 'shipping' ? '' : 'text-[#666666]'} style={{ fontWeight: 600 }}>
              Shipping
            </span>
          </div>
          <div className="h-px flex-1 bg-gray-300" />
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 'payment' ? 'bg-[#C8FF4D] text-[#222222]' : 'bg-white'
            }`} style={{ fontWeight: 700 }}>
              2
            </div>
            <span className={step === 'payment' ? '' : 'text-[#666666]'} style={{ fontWeight: 600 }}>
              Payment
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <form onSubmit={handleShippingSubmit} className="bg-white rounded-2xl p-6 sm:p-8">
                <h2 className="text-2xl mb-6" style={{ fontWeight: 800 }}>
                  Shipping Information
                </h2>

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="mt-2"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        placeholder="Jane"
                        required
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        placeholder="Smith"
                        required
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Street Address</Label>
                    <Input
                      id="address"
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="123 Main Street, Apt 4B"
                      required
                      className="mt-2"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        type="text"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        placeholder="New York"
                        required
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="zipCode">ZIP Code</Label>
                      <Input
                        id="zipCode"
                        type="text"
                        value={formData.zipCode}
                        onChange={(e) => handleInputChange('zipCode', e.target.value)}
                        placeholder="10001"
                        required
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      type="text"
                      value={formData.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      placeholder="United States"
                      required
                      className="mt-2"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#C8FF4D] text-[#222222] py-4 px-6 rounded-full hover:bg-[#d4ff6d] transition-all shadow-lg hover:shadow-xl"
                    style={{ fontWeight: 700 }}
                  >
                    Continue to Payment
                  </button>
                </div>
              </form>
            )}

            {step === 'payment' && (
              <form onSubmit={handlePaymentSubmit} className="bg-white rounded-2xl p-6 sm:p-8">
                <h2 className="text-2xl mb-6" style={{ fontWeight: 800 }}>
                  Payment Details
                </h2>

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <div className="relative mt-2">
                      <Input
                        id="cardNumber"
                        type="text"
                        value={formData.cardNumber}
                        onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        required
                        maxLength={19}
                        className="pl-12"
                      />
                      <CreditCard size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#666666]" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="cardName">Cardholder Name</Label>
                    <Input
                      id="cardName"
                      type="text"
                      value={formData.cardName}
                      onChange={(e) => handleInputChange('cardName', e.target.value)}
                      placeholder="Jane Smith"
                      required
                      className="mt-2"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        type="text"
                        value={formData.expiry}
                        onChange={(e) => handleInputChange('expiry', e.target.value)}
                        placeholder="MM/YY"
                        required
                        maxLength={5}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        type="text"
                        value={formData.cvv}
                        onChange={(e) => handleInputChange('cvv', e.target.value)}
                        placeholder="123"
                        required
                        maxLength={3}
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div className="bg-[#F6F6F6] rounded-xl p-4 flex items-start gap-3">
                    <Lock size={20} className="text-[#666666] mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-[#666666]">
                      Your payment information is encrypted and secure. We never store your card details.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#C8FF4D] text-[#222222] py-4 px-6 rounded-full hover:bg-[#d4ff6d] transition-all shadow-lg hover:shadow-xl"
                    style={{ fontWeight: 700 }}
                  >
                    Complete Order - ${total.toFixed(2)}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 sticky top-24">
              <h2 className="text-xl mb-6" style={{ fontWeight: 800 }}>
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {cartItems.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 bg-[#F6F6F6] rounded-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="truncate" style={{ fontWeight: 600 }}>
                        {item.name}
                      </p>
                      <p className="text-sm text-[#666666]">
                        Qty: {item.quantity} • {item.size}
                      </p>
                    </div>
                    <p style={{ fontWeight: 600 }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
                {cartItems.length > 3 && (
                  <p className="text-sm text-[#666666] text-center">
                    +{cartItems.length - 3} more items
                  </p>
                )}
              </div>

              <div className="space-y-3 border-t border-black/5 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">Subtotal</span>
                  <span style={{ fontWeight: 600 }}>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">Shipping</span>
                  <span style={{ fontWeight: 600 }}>
                    {shipping === 0 ? 'Free' : `${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">Tax</span>
                  <span style={{ fontWeight: 600 }}>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg border-t border-black/5 pt-3">
                  <span style={{ fontWeight: 700 }}>Total</span>
                  <span style={{ fontWeight: 700 }}>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
