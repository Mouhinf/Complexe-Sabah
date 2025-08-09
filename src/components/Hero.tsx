import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowRight, Play, Star } from 'lucide-react';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/interieur.jpg"
          alt="Sabah Hotel Exterior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Stars Rating */}
          <div className="flex justify-center items-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} className="fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 text-amber-400 font-semibold">Hôtel 5 étoiles</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="block bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              {t('hero.title')}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl text-amber-100 mb-8 font-light">
            {t('hero.subtitle')}
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
            {t('hero.description')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="#booking"
              className="group bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 shadow-2xl hover:shadow-amber-500/25 transform hover:-translate-y-2 flex items-center gap-3"
            >
              {t('hero.cta')}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            <button className="group flex items-center gap-3 text-white border-2 border-white/30 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                <Play size={20} className="ml-1 fill-current" />
              </div>
              {t('hero.explore')}
            </button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>

      {/* Side decorations */}
      <div className="absolute top-1/4 right-8 hidden lg:block">
        <div className="w-32 h-32 border border-amber-400/30 rounded-full animate-pulse"></div>
      </div>
      <div className="absolute bottom-1/4 left-8 hidden lg:block">
        <div className="w-20 h-20 border border-amber-400/20 rounded-full animate-pulse delay-1000"></div>
      </div>
    </section>
  );
};

export default Hero;