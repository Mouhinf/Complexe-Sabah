import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Instagram, 
  MessageCircle,
  Star,
  Wifi,
  Car,
  Waves,
  Utensils,
  Award
} from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { key: 'home', href: '#hero' },
    { key: 'about', href: '#about' },
    { key: 'rooms', href: '#rooms' },
    { key: 'services', href: '#services' },
    { key: 'restaurant', href: '#restaurant' },
    { key: 'contact', href: '#contact' }
  ];

  const services = [
    { icon: Waves, name: 'Piscine & Plage' },
    { icon: Utensils, name: 'Restaurant' },
    { icon: Car, name: 'Parking' },
    { icon: Wifi, name: 'Wi-Fi gratuit' }
  ];

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', url: '#', color: 'hover:text-blue-600' },
    { icon: Instagram, name: 'Instagram', url: '#', color: 'hover:text-pink-600' },
    { icon: MessageCircle, name: 'WhatsApp', url: 'https://wa.me/22245258792', color: 'hover:text-green-600' },
    { icon: Star, name: 'TripAdvisor', url: '#', color: 'hover:text-green-700' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Hotel Information */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Sabah Hotel
              </h3>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              {t('footer.description')}
            </p>

            {/* Awards */}
            <div className="flex items-center gap-4">
              <div className="bg-amber-600 p-2 rounded-lg">
                <Award className="text-white" size={20} />
              </div>
              <div>
                <div className="text-sm text-amber-400 font-semibold">Hôtel de l'année 2023</div>
                <div className="text-xs text-gray-400">Mauritanian Tourism Awards</div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-amber-400">
              {t('footer.links')}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-amber-400 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <div className="w-1 h-1 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {t(`nav.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-amber-400">
              {t('footer.services')}
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <IconComponent size={16} className="text-amber-400" />
                    <span>{service.name}</span>
                  </li>
                );
              })}
            </ul>

            {/* Certifications */}
            <div className="mt-6 p-4 bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-400 mb-2">Certifications</div>
              <div className="flex gap-2">
                <div className="bg-green-600 text-white px-2 py-1 rounded text-xs">ECO</div>
                <div className="bg-blue-600 text-white px-2 py-1 rounded text-xs">HALAL</div>
                <div className="bg-amber-600 text-white px-2 py-1 rounded text-xs">5★</div>
              </div>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-amber-400">
              {t('footer.contact')}
            </h4>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin size={18} className="text-amber-400 flex-shrink-0" />
                <div>
                  <div className="text-sm">Avenue Kennedy</div>
                  <div className="text-xs text-gray-400">Tevragh Zeina, Nouakchott</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-gray-300">
                <Phone size={18} className="text-amber-400" />
                <a href="tel:+22245258792" className="hover:text-amber-400 transition-colors duration-300">
                  +222 45 25 87 92
                </a>
              </div>
              
              <div className="flex items-center gap-3 text-gray-300">
                <Mail size={18} className="text-amber-400" />
                <a href="mailto:contact@sabahhotel.mr" className="hover:text-amber-400 transition-colors duration-300">
                  contact@sabahhotel.mr
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h5 className="font-semibold mb-4 text-amber-400">{t('footer.follow')}</h5>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target={social.url.startsWith('http') ? '_blank' : undefined}
                      rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 ${social.color} transition-all duration-300 hover:bg-gray-700 hover:-translate-y-1`}
                      title={social.name}
                    >
                      <IconComponent size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-lg font-semibold mb-4 text-amber-400">
              Restez informés de nos offres
            </h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white"
              />
              <button className="bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-2 rounded-r-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 font-semibold">
                S'abonner
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Recevez nos offres exclusives et actualités
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-black/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © 2024 Complexe Hôtelier Sabah. {t('footer.rights')}
            </div>
            
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                Mentions légales
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                Politique de confidentialité
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                CGV
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;