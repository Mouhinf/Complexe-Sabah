import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Utensils, 
  Clock, 
  Star, 
  ChefHat, 
  Wine, 
  Coffee,
  Play,
  Heart,
  Award
} from 'lucide-react';

const Restaurant: React.FC = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('specialties');

  const menuCategories = [
    {
      id: 'specialties',
      title: 'Spécialités Mauritaniennes',
      icon: ChefHat,
      dishes: [
        { name: 'Thieboudienne Royal', price: 25, description: 'Riz au poisson, légumes et sauce rouge traditionnelle' },
        { name: 'Méchoui d\'Agneau', price: 35, description: 'Agneau rôti aux épices locales, servi avec couscous' },
        { name: 'Couscous aux Sept Légumes', price: 22, description: 'Couscous traditionnel avec légumes de saison' },
        { name: 'Tajine de Chameau', price: 32, description: 'Spécialité unique, viande tendre aux dattes et amandes' }
      ]
    },
    {
      id: 'international',
      title: 'Cuisine Internationale',
      icon: Utensils,
      dishes: [
        { name: 'Homard Grillé', price: 45, description: 'Homard de l\'Atlantique, beurre à l\'ail et fines herbes' },
        { name: 'Filet de Bœuf Wellington', price: 42, description: 'Filet de bœuf en croûte, sauce aux champignons' },
        { name: 'Saumon Atlantique', price: 38, description: 'Saumon grillé, risotto aux légumes de mer' },
        { name: 'Paella Royale', price: 28, description: 'Riz safraně aux fruits de mer et volaille' }
      ]
    },
    {
      id: 'desserts',
      title: 'Desserts & Pâtisseries',
      icon: Coffee,
      dishes: [
        { name: 'Baklawa aux Pistaches', price: 12, description: 'Pâtisserie orientale au miel et pistaches' },
        { name: 'Tarte Tatin Exotique', price: 14, description: 'Tarte aux mangues et fruits de la passion' },
        { name: 'Mousse au Chocolat Royal', price: 16, description: 'Mousse artisanale au chocolat 70% cacao' },
        { name: 'Sorbet Passion-Coco', price: 10, description: 'Sorbet maison aux fruits tropicaux' }
      ]
    }
  ];

  const chefSpecials = [
    {
      image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Menu Dégustation 7 Services',
      price: 85,
      description: 'Voyage culinaire préparé par notre Chef étoilé'
    },
    {
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Plateau de Fruits de Mer',
      price: 65,
      description: 'Sélection quotidienne des meilleurs produits de la mer'
    }
  ];

  const restaurantSpaces = [
    {
      name: 'Restaurant Principal',
      capacity: '120 personnes',
      image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Vue panoramique sur l\'océan', 'Service à table', 'Menu à la carte']
    },
    {
      name: 'Terrasse Sunset',
      capacity: '80 personnes',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Coucher de soleil', 'Ambiance romantique', 'Cocktails signature']
    },
    {
      name: 'Salon Privé',
      capacity: '24 personnes',
      image: 'https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Événements privés', 'Menu personnalisé', 'Service dédié']
    }
  ];

  return (
    <section id="restaurant" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {t('restaurant.title')}
          </h2>
          <p className="text-xl text-amber-600 font-semibold mb-4">
            {t('restaurant.subtitle')}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-8"></div>
          
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            {t('restaurant.description')}
          </p>
        </div>

        {/* Chef's Presentation */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Chef cuisine"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center gap-3">
                <Award className="text-amber-600" size={32} />
                <div>
                  <div className="font-bold text-gray-800">Chef Étoilé</div>
                  <div className="text-sm text-gray-600">Guide Michelin</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">
              Notre Chef Étoilé
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Formé dans les plus prestigieux restaurants de France, notre Chef Executive vous fait découvrir 
              une cuisine d'exception qui célèbre les saveurs authentiques de la Mauritanie tout en intégrant 
              les techniques culinaires les plus raffinées.
            </p>
            
            <div className="flex items-center gap-6 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">15+</div>
                <div className="text-sm text-gray-600">Années d'expérience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">★</div>
                <div className="text-sm text-gray-600">Étoile Michelin</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">50+</div>
                <div className="text-sm text-gray-600">Spécialités</div>
              </div>
            </div>

            <button className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Rencontrer le Chef
            </button>
          </div>
        </div>

        {/* Menu Categories */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">Notre Carte</h3>
          
          {/* Category Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 p-2 rounded-full">
              {menuCategories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                      activeCategory === category.id
                        ? 'bg-amber-500 text-white shadow-lg'
                        : 'text-gray-600 hover:text-amber-600'
                    }`}
                  >
                    <IconComponent size={20} />
                    <span className="hidden sm:inline">{category.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Menu Items */}
          <div className="max-w-4xl mx-auto">
            {menuCategories.map((category) => (
              <div 
                key={category.id}
                className={`transition-all duration-500 ${
                  activeCategory === category.id ? 'opacity-100' : 'opacity-0 absolute invisible'
                }`}
              >
                {activeCategory === category.id && (
                  <div className="grid gap-4">
                    {category.dishes.map((dish, index) => (
                      <div 
                        key={index}
                        className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="text-xl font-bold text-gray-800 mb-2">
                              {dish.name}
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                              {dish.description}
                            </p>
                          </div>
                          <div className="text-right ml-4">
                            <div className="text-2xl font-bold text-amber-600">${dish.price}</div>
                            <button className="mt-2 text-amber-600 hover:text-amber-700 transition-colors duration-300">
                              <Heart size={20} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chef's Specials */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Spécialités du Chef
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {chefSpecials.map((special, index) => (
              <div 
                key={index}
                className="group relative bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={special.image}
                    alt={special.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    ${special.price}
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-800 mb-3">
                    {special.title}
                  </h4>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {special.description}
                  </p>
                  <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300">
                    Commander
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Restaurant Spaces */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Nos Espaces de Restauration
          </h3>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {restaurantSpaces.map((space, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="font-bold text-lg">{space.name}</div>
                    <div className="text-sm opacity-90">{space.capacity}</div>
                  </div>
                </div>

                <div className="p-6">
                  <ul className="space-y-2">
                    {space.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600">
                        <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Opening Hours & Reservation */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Opening Hours */}
          <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="text-amber-600" size={32} />
              <h3 className="text-2xl font-bold text-gray-800">Horaires d'Ouverture</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-700">Petit déjeuner</span>
                <span className="text-gray-600">06:30 - 10:30</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-700">Déjeuner</span>
                <span className="text-gray-600">12:00 - 15:00</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-700">Dîner</span>
                <span className="text-gray-600">19:00 - 23:00</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-semibold text-gray-700">Bar & Terrasse</span>
                <span className="text-gray-600">18:00 - 01:00</span>
              </div>
            </div>
          </div>

          {/* Reservation */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <Utensils className="text-amber-600" size={32} />
              <h3 className="text-2xl font-bold text-gray-800">Réservation</h3>
            </div>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              Réservez votre table dès maintenant pour vivre une expérience culinaire exceptionnelle.
            </p>
            
            <div className="space-y-4">
              <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 shadow-lg">
                Réserver en ligne
              </button>
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-2">Ou appelez-nous</div>
                <div className="text-xl font-bold text-amber-600">+222 45 25 87 92</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Restaurant;