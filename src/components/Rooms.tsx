import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Bed, Users, Wifi, Coffee, Car, Waves, Eye, Calendar } from 'lucide-react';

const Rooms: React.FC = () => {
  const { t } = useLanguage();
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);

  const rooms = [
    {
      id: 1,
      type: t('rooms.standard'),
      price: 150,
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Lit King Size', 'Salle de bain privée', 'Vue sur jardin', 'Wi-Fi gratuit', 'Mini-bar'],
      amenities: [Bed, Wifi, Coffee, Eye],
      capacity: 2,
      size: '35m²'
    },
    {
      id: 2,
      type: t('rooms.deluxe'),
      price: 250,
      image: 'https://images.pexels.com/photos/271643/pexels-photo-271643.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Lit King Size', 'Salon séparé', 'Vue sur océan', 'Wi-Fi gratuit', 'Service d\'étage 24h'],
      amenities: [Bed, Users, Wifi, Waves],
      capacity: 3,
      size: '50m²'
    },
    {
      id: 3,
      type: t('rooms.suite'),
      price: 450,
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Suite 2 chambres', 'Salon privé', 'Vue panoramique', 'Service concierge', 'Jacuzzi privé'],
      amenities: [Bed, Users, Car, Waves],
      capacity: 4,
      size: '85m²'
    }
  ];

  return (
    <section id="rooms" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {t('rooms.title')}
          </h2>
          <p className="text-xl text-amber-600 font-semibold mb-4">
            {t('rooms.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto"></div>
        </div>

        {/* Rooms Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div 
              key={room.id}
              className={`group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                selectedRoom === room.id ? 'ring-4 ring-amber-400' : ''
              }`}
              onMouseEnter={() => setSelectedRoom(room.id)}
              onMouseLeave={() => setSelectedRoom(null)}
            >
              {/* Room Image */}
              <div className="relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.type}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                  {t('rooms.from')} ${room.price}
                </div>

                {/* Room Details Overlay */}
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center gap-4 text-sm text-gray-700">
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{room.capacity} pers.</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye size={16} />
                        <span>{room.size}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Room Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {room.type}
                </h3>

                {/* Amenities */}
                <div className="flex items-center gap-3 mb-4">
                  {room.amenities.map((Amenity, idx) => (
                    <div 
                      key={idx}
                      className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center group-hover:bg-amber-200 transition-colors duration-300"
                    >
                      <Amenity className="text-amber-600" size={18} />
                    </div>
                  ))}
                </div>

                {/* Features */}
                <ul className="text-gray-600 mb-6 space-y-2">
                  {room.features.slice(0, 3).map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                    {t('rooms.book')}
                  </button>
                  <button className="px-4 py-3 border-2 border-amber-500 text-amber-600 rounded-xl font-semibold hover:bg-amber-50 transition-all duration-300 flex items-center justify-center">
                    <Calendar size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Offers */}
        <div className="mt-16 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Offres Spéciales</h3>
          <p className="text-gray-600 mb-6">Réservez 3 nuits et obtenez la 4ème gratuitement</p>
          <div className="flex justify-center gap-4">
            <div className="bg-white px-6 py-3 rounded-lg shadow-md">
              <span className="text-sm text-gray-500">Valide jusqu'au</span>
              <div className="text-lg font-bold text-amber-600">31 Déc 2024</div>
            </div>
            <div className="bg-white px-6 py-3 rounded-lg shadow-md">
              <span className="text-sm text-gray-500">Économisez</span>
              <div className="text-lg font-bold text-green-600">25%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Rooms;