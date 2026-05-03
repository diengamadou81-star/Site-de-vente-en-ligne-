'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Smartphone, CreditCard, Package, CheckCircle } from 'lucide-react';
import Header from '@/components/Header';
import { useCart } from '@/components/CartContext';
import { formatPrice } from '@/data/products';

const africanCountries = [
  'Sénégal', "Côte d'Ivoire", 'Mali', 'Burkina Faso', 'Niger', 'Guinée', 'Togo', 'Bénin',
  'Cameroun', "République Démocratique du Congo", 'Ghana', 'Nigeria', 'Maroc', 'Tunisie',
  'Algérie', 'Égypte', 'Kenya', 'Tanzanie', 'Éthiopie', 'Mozambique',
];

const paymentMethods = [
  { id: 'mobile', label: 'Mobile Money', icon: Smartphone, desc: 'Wave, Orange Money, MTN MoMo', color: 'text-orange-500' },
  { id: 'card', label: 'Carte Bancaire', icon: CreditCard, desc: 'Visa, Mastercard', color: 'text-blue-500' },
  { id: 'delivery', label: 'Paiement à la livraison', icon: Package, desc: 'Payez en cash à la réception', color: 'text-green-500' },
];

export default function CheckoutPage() {
  const { state, totalPrice, clearCart } = useCart();
  const { items } = state;
  const [payment, setPayment] = useState('mobile');
  const [confirmed, setConfirmed] = useState(false);
  const [orderNumber] = useState(() => 'JMC-' + Math.random().toString(36).substring(2, 9).toUpperCase());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', country: 'Sénégal',
  });

  const deliveryCost = totalPrice >= 50000 ? 0 : 2500;
  const total = totalPrice + deliveryCost;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.firstName.trim()) newErrors.firstName = 'Prénom requis';
    if (!form.lastName.trim()) newErrors.lastName = 'Nom requis';
    if (!form.email.trim() || !form.email.includes('@')) newErrors.email = 'Email invalide';
    if (!form.phone.trim() || form.phone.length < 8) newErrors.phone = 'Téléphone invalide';
    if (!form.address.trim()) newErrors.address = 'Adresse requise';
    if (!form.city.trim()) newErrors.city = 'Ville requise';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setConfirmed(true);
    clearCart();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((err) => ({ ...err, [e.target.name]: '' }));
  };

  if (confirmed) {
    return (
      <>
        <Header />
        <main className="max-w-2xl mx-auto px-4 py-12 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={40} className="text-green-500" />
            </div>
            <h1 className="text-2xl font-black text-gray-800 mb-2">Commande Confirmée ! 🎉</h1>
            <p className="text-gray-500 mb-4">Merci pour votre commande. Vous recevrez une confirmation par email.</p>
            <div className="bg-[#FFF3EC] rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-500">Numéro de commande</p>
              <p className="text-2xl font-black text-[#F37629]">{orderNumber}</p>
            </div>
            <div className="text-sm text-gray-600 space-y-1 mb-6">
              <p>📦 Livraison estimée : <strong>24-72 heures</strong></p>
              <p>📍 Ville : <strong>{form.city}, {form.country}</strong></p>
              <p>📞 Vous serez contacté au : <strong>{form.phone}</strong></p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#F37629] text-white font-bold px-8 py-3 rounded-xl hover:bg-[#D4611A] transition-colors"
            >
              Retour à l'accueil
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#F37629]">Accueil</Link>
          <ChevronRight size={12} />
          <Link href="/cart" className="hover:text-[#F37629]">Panier</Link>
          <ChevronRight size={12} />
          <span className="text-gray-700">Finaliser la commande</span>
        </nav>

        <h1 className="text-2xl font-black text-gray-800 mb-6">Finaliser la Commande</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Form */}
            <div className="lg:col-span-2 space-y-4">
              {/* Delivery form */}
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <h2 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
                  <span className="bg-[#F37629] text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">1</span>
                  Adresse de Livraison
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { name: 'firstName', label: 'Prénom', placeholder: 'Ex: Fatou' },
                    { name: 'lastName', label: 'Nom', placeholder: 'Ex: Diallo' },
                    { name: 'email', label: 'Email', placeholder: 'email@exemple.com', type: 'email' },
                    { name: 'phone', label: 'Téléphone', placeholder: '+221 77 000 0000', type: 'tel' },
                  ].map(({ name, label, placeholder, type = 'text' }) => (
                    <div key={name}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{label} *</label>
                      <input
                        type={type}
                        name={name}
                        value={(form as Record<string, string>)[name]}
                        onChange={handleChange}
                        placeholder={placeholder}
                        className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#F37629] focus:border-transparent ${
                          errors[name] ? 'border-red-400' : 'border-gray-200'
                        }`}
                      />
                      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Adresse *</label>
                    <input
                      type="text"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="Rue, quartier, numéro..."
                      className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#F37629] focus:border-transparent ${errors.address ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ville *</label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="Ex: Dakar"
                      className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#F37629] focus:border-transparent ${errors.city ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pays *</label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#F37629] focus:border-transparent"
                    >
                      {africanCountries.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <h2 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
                  <span className="bg-[#F37629] text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">2</span>
                  Mode de Paiement
                </h2>
                <div className="space-y-3">
                  {paymentMethods.map(({ id, label, icon: Icon, desc, color }) => (
                    <label
                      key={id}
                      className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                        payment === id ? 'border-[#F37629] bg-[#FFF3EC]' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={id}
                        checked={payment === id}
                        onChange={() => setPayment(id)}
                        className="accent-[#F37629]"
                      />
                      <Icon size={22} className={color} />
                      <div>
                        <p className="font-semibold text-sm text-gray-800">{label}</p>
                        <p className="text-xs text-gray-500">{desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Order summary */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <h2 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
                  <span className="bg-[#F37629] text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">3</span>
                  Votre Commande
                </h2>
                <div className="space-y-3 mb-4">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex gap-3 items-center">
                      <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg bg-gray-50" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-700 font-medium line-clamp-2">{product.name}</p>
                        <p className="text-xs text-gray-400">Qté: {quantity}</p>
                      </div>
                      <span className="text-xs font-bold text-gray-700 whitespace-nowrap">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Sous-total</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Livraison</span>
                    <span className={deliveryCost === 0 ? 'text-green-600 font-medium' : ''}>
                      {deliveryCost === 0 ? 'GRATUITE' : formatPrice(deliveryCost)}
                    </span>
                  </div>
                  <div className="flex justify-between font-black text-base border-t pt-2">
                    <span>Total</span>
                    <span className="text-[#F37629]">{formatPrice(total)}</span>
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-4 w-full bg-[#F37629] text-white font-bold py-3 rounded-xl hover:bg-[#D4611A] transition-colors flex items-center justify-center gap-2"
                >
                  ✓ Confirmer la Commande
                </button>
                <p className="text-center text-xs text-gray-400 mt-2">🔒 Transaction sécurisée et cryptée</p>
              </div>
            </div>
          </div>
        </form>
      </main>
    </>
  );
}
