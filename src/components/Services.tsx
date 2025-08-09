import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Waves, 
  Car, 
  Utensils, 
  Presentation, 
  Sparkles, 
  Wifi, 
  Bell, 
  Dumbbell,
  Play,
  ChevronRight
} from 'lucide-react';

const Services: React.FC = () => {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      icon: Waves,
      title: t('services.pool'),
      description: 'Piscine olympique chauffée avec vue panoramique sur l\'océan',
      image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Piscine chauffée', 'Bar aquatique', 'Transats VIP', 'Service de serviettes']
    },
    {
      id: 2,
      icon: Waves,
      title: t('services.beach'),
      description: 'Accès direct à notre plage privée de sable fin',
      image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Plage privée', 'Sports nautiques', 'Parasols', 'Service de boissons']
    },
    {
      id: 3,
      icon: Utensils,
      title: t('services.restaurant'),
      description: 'Cuisine gastronomique avec vue sur l\'océan',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Cuisine internationale', 'Spécialités locales', 'Terrasse panoramique', 'Service 24h/24']
    },
    {
      id: 4,
      icon: Presentation,
      title: t('services.conference'),
      description: 'Espaces modernes pour vos événements professionnels',
      image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Équipement audiovisuel', 'Wi-Fi haut débit', 'Service traiteur', 'Support technique']
    },
    {
      id: 5,
      icon: Sparkles,
      title: t('services.spa'),
      description: 'Détendez-vous dans notre spa de luxe',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Massages thérapeutiques', 'Soins du visage', 'Hammam', 'Jacuzzi']
    },
    {
      id: 6,
      icon: Car,
      title: t('services.parking'),
      description: 'Parking sécurisé avec surveillance 24h/24',
      image: 'https://images.pexels.com/photos/753876/pexels-photo-753876.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Surveillance 24h/24', 'Places couvertes', 'Service voiturier', 'Borne de recharge électrique']
    },
    {
      id: 7,
      icon: Wifi,
      title: t('services.wifi'),
      description: 'Internet haut débit gratuit dans tout l\'hôtel',
      image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Fibre optique', 'Couverture complète', 'Connexion sécurisée', 'Support technique']
    },
    {
      id: 8,
      icon: Bell,
      title: t('services.concierge'),
      description: 'Service de conciergerie personnalisé',
      image: 'https://images.pexels.com/photos/6492396/pexels-photo-6492396.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Réservations', 'Excursions', 'Transport', 'Recommandations locales']
    }
  ];

  const additionalServices = [
    { icon: Dumbbell, title: 'Salle de fitness', desc: '24h/24' },
    { icon: Car, title: 'Location de voitures', desc: 'Partenaires premium' },
    { icon: Play, title: 'Divertissement', desc: 'Animations soirées' },
    { icon: Bell, title: 'Room service', desc: 'Service 24h/24' }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {t('services.title')}
          </h2>
          <p className="text-xl text-amber-600 font-semibold mb-4">
            {t('services.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto"></div>
        </div>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isSelected = selectedService === service.id;
            
            return (
              <div
                key={service.id}
                className={`group relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl ${
                  isSelected ? 'ring-4 ring-amber-400 scale-105' : ''
                }`}
                onClick={() => setSelectedService(isSelected ? null : service.id)}
              >
                {/* Service Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Icon */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <IconComponent className="text-amber-600" size={24} />
                  </div>

                  {/* Expand Arrow */}
                  <div className="absolute top-4 right-4">
                    <ChevronRight 
                      className={`text-white transition-transform duration-300 ${
                        isSelected ? 'rotate-90' : 'group-hover:translate-x-1'
                      }`} 
                      size={20} 
                    />
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-amber-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Features - Expanded View */}
                  <div className={`transition-all duration-300 overflow-hidden ${
                    isSelected ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="border-t border-gray-100 pt-4">
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Services */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
            Services Complémentaires
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div 
                  key={index}
                  className="text-center p-6 rounded-xl border border-gray-100 hover:border-amber-200 hover:bg-amber-50 transition-all duration-300 group"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="text-white" size={28} />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {service.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Découvrez tous nos services
            </h3>
            <p className="text-amber-100 mb-6 max-w-2xl mx-auto">
              Notre équipe est à votre disposition pour vous offrir une expérience inoubliable. 
              Contactez-nous pour plus d'informations sur nos services personnalisés.
            </p>
            <div className="flex justify-center gap-4">
              <button className="bg-white text-amber-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
                Nous contacter
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors duration-300">
                Voir la brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;