import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const SHOP_WHATSAPP = '9779821652909';

const FIELDS = [
  { name: 'firstName', label: 'First Name', type: 'text' },
  { name: 'lastName', label: 'Last Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email', wide: true },
  { name: 'phone', label: 'Phone', type: 'tel', wide: true },
  { name: 'address', label: 'Address', type: 'text', wide: true },
  { name: 'city', label: 'City', type: 'text' },
  { name: 'state', label: 'State', type: 'text' },
];

const CheckoutPage = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const [orderUrl, setOrderUrl] = useState('');
  const [isDone, setIsDone] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const buildMessage = () => {
    const items = cart.map(
      (item, index) =>
        `${index + 1}. ${item.name} (#${item.id})\n   Color: ${item.selectedColor}, Size: ${item.selectedSize}\n   ${item.quantity} x NPR ${item.price} = NPR ${Math.round(item.price * item.quantity)}`
    );

    return [
      'New order - Chasma Sansar',
      '',
      ...items,
      '',
      `Total: NPR ${Math.round(getCartTotal())}`,
      '',
      `Name: ${formData.firstName} ${formData.lastName}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Address: ${formData.address}, ${formData.city}, ${formData.state}`
    ].join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const url = `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(buildMessage())}`;
    setOrderUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // The order isn't sent until the customer presses send in WhatsApp,
  // so the cart is only cleared after they confirm
  const handleConfirmSent = () => {
    clearCart();
    setIsDone(true);
  };

  if (isDone) {
    return (
      <div className="max-w-4xl mx-auto my-44 text-center px-4">
        <h1 className="text-3xl font-bold mb-4">Thank you!</h1>
        <p className="text-gray-600">We'll confirm your order on WhatsApp.</p>
        <Link to="/products" className="inline-block mt-6 underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto my-36 px-4">
      <h1 className="text-3xl font-bold mb-8 text-gradient">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <div>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            {FIELDS.map((field) => (
              <div key={field.name} className={field.wide ? 'col-span-2' : ''}>
                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                </label>
                <input
                  id={field.name}
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleInputChange}
                  className="block w-full rounded-xl border border-gray-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 px-4 py-3"
                  required
                />
              </div>
            ))}

            <button
              type="submit"
              disabled={cart.length === 0}
              className="col-span-2 btn-gradient disabled:opacity-50 disabled:cursor-not-allowed w-full font-semibold text-white text-base px-8 py-4 rounded-xl shadow-lg"
            >
              Order on WhatsApp (NPR {Math.round(getCartTotal())})
            </button>

            {orderUrl && cart.length > 0 && (
              <div className="col-span-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm">
                <p>Press send in WhatsApp to place your order.</p>
                <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="block mt-2 underline">
                  WhatsApp didn't open? Click here
                </a>
                <button type="button" onClick={handleConfirmSent} className="mt-3 font-semibold text-green-700 underline">
                  I've sent the message
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-gradient-to-br from-brand-50 to-brand-100 p-8 rounded-2xl shadow-lg border border-brand-200">
            <h2 className="text-xl font-semibold mb-6 text-gradient">Order Summary</h2>
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}`} className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div>
                    <p className="font-semibold text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      Color: {item.selectedColor} · Size: {item.selectedSize} × {item.quantity}
                    </p>
                  </div>
                  <p className="font-bold text-brand-600">NPR {Math.round(item.price * item.quantity)}</p>
                </div>
              ))}
              <div className="border-t border-brand-200 pt-6 mt-6 bg-white rounded-xl p-4">
                <div className="flex justify-between font-bold text-lg">
                  <p>Total</p>
                  <p className="text-gradient text-xl">NPR {Math.round(getCartTotal())}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
