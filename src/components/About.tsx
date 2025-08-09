import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Award, Shield, Heart, MapPin, Clock, Users } from 'lucide-react';

const About: React.FC = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: Heart,
      title: t('about.values.hospitality'),
      description: 'Une hospitalité chaleureuse et personnalisée'
    },
    {
      icon: Award,
      title: t('about.values.comfort'),
      description: 'Des équipements de luxe pour votre confort'
    },
    {
      icon: Shield,
      title: t('about.values.security'),
      description: 'Sécurité et tranquillité d\'esprit assurées'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {t('about.title')}
          </h2>
          <p className="text-xl text-amber-600 font-semibold mb-4">
            {t('about.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Content */}
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {t('about.description')}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-white rounded-xl shadow-lg">
                <div className="flex justify-center mb-2">
                  <Clock className="text-amber-600" size={32} />
                </div>
                <div className="text-2xl font-bold text-gray-800">20+</div>
                <div className="text-sm text-gray-600">Années</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-lg">
                <div className="flex justify-center mb-2">
                  <Users className="text-amber-600" size={32} />
                </div>
                <div className="text-2xl font-bold text-gray-800">50k+</div>
                <div className="text-sm text-gray-600">Clients</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-lg">
                <div className="flex justify-center mb-2">
                  <Award className="text-amber-600" size={32} />
                </div>
                <div className="text-2xl font-bold text-gray-800">5★</div>
                <div className="text-sm text-gray-600">Étoiles</div>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 text-gray-600 mb-4">
              <MapPin className="text-amber-600" size={20} />
              <span>Avenue Kennedy, Nouakchott, Mauritanie</span>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/tradition.jpg"
                alt="Hotel Lobby"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl">
              <div className="text-3xl font-bold text-amber-600 mb-1">98%</div>
              <div className="text-sm text-gray-600">Satisfaction client</div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            {t('about.values.title')}
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div 
                  key={index}
                  className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="text-white" size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-4">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-20">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8 text-center border-b border-gray-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Notre Emplacement</h3>
              <p className="text-gray-600">Au cœur de Nouakchott, proche de tous les sites d'intérêt</p>
            </div>
            <div className="h-96 bg-gray-200 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.5!2d-15.9785!3d18.0735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDA0JzI0LjYiTiAxNcKwNTgnNDIuNiJX!5e0!3m2!1sen!2smr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;