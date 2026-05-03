import Link from 'next/link';
import { Store, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Newsletter */}
      <div className="bg-[#F37629] py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white text-xl font-bold">📧 Inscrivez-vous à notre newsletter</h3>
            <p className="text-orange-100 text-sm">Recevez les meilleures offres et promotions en exclusivité</p>
          </div>
          <div className="flex w-full md:w-auto gap-0">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 md:w-72 px-4 py-3 text-gray-800 rounded-l-lg outline-none text-sm"
            />
            <button className="bg-gray-900 text-white px-6 py-3 rounded-r-lg font-semibold hover:bg-gray-700 transition-colors text-sm whitespace-nowrap">
              S'inscrire
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-[#F37629] text-white p-1.5 rounded-lg">
              <Store size={20} />
            </div>
            <span className="font-black text-xl text-white">Jumi<span className="text-[#F37629]">Clone</span></span>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            La marketplace africaine de référence. Des millions de produits livrés partout en Afrique de l'Ouest.
          </p>
          <div className="flex gap-3">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="bg-gray-700 p-2 rounded-full hover:bg-[#F37629] transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Liens Utiles</h4>
          <ul className="space-y-2 text-sm">
            {['À propos de nous', 'Nos vendeurs', 'Carrières', 'Presse', 'Conditions générales'].map((item) => (
              <li key={item}><a href="#" className="hover:text-[#F37629] transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Aide & Support</h4>
          <ul className="space-y-2 text-sm">
            {['Centre d\'aide', 'Retours & remboursements', 'Suivi de commande', 'Protection acheteur', 'Signaler un abus'].map((item) => (
              <li key={item}><a href="#" className="hover:text-[#F37629] transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={14} className="text-[#F37629] mt-0.5 shrink-0" />
              <span>Dakar, Sénégal — Abidjan, Côte d'Ivoire</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-[#F37629] shrink-0" />
              <span>+221 33 000 0000</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-[#F37629] shrink-0" />
              <span>support@jumiclone.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© 2025 JumiClone. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <span>Paiement sécurisé :</span>
            <div className="flex gap-2">
              {['Wave', 'Orange Money', 'MTN MoMo', 'Visa'].map((p) => (
                <span key={p} className="bg-gray-700 text-gray-300 px-2 py-0.5 rounded text-[10px] font-medium">{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
