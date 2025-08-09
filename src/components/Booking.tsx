import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Calendar, Users, MapPin, CreditCard, Check, AlertCircle } from 'lucide-react';

interface BookingForm {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  name: string;
  email: string;
  phone: string;
  specialRequests: string;
}

const Booking: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<BookingForm>({
    checkIn: '',
    checkOut: '',
    guests: 2,
    roomType: 'standard',
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const roomTypes = [
    { id: 'standard', name: t('rooms.standard'), price: 150 },
    { id: 'deluxe', name: t('rooms.deluxe'), price: 250 },
    { id: 'suite', name: t('rooms.suite'), price: 450 }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) : value
    }));
  };

  const calculateNights = () => {
    if (formData.checkIn && formData.checkOut) {
      const checkIn = new Date(formData.checkIn);
      const checkOut = new Date(formData.checkOut);
      const diffTime = checkOut.getTime() - checkIn.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 ? diffDays : 0;
    }
    return 0;
  };

  const calculateTotal = () => {
    const selectedRoom = roomTypes.find(room => room.id === formData.roomType);
    const nights = calculateNights();
    return selectedRoom ? selectedRoom.price * nights : 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setBookingConfirmed(true);
      setIsSubmitting(false);
    }, 2000);
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (bookingConfirmed) {
    return (
      <section id="booking" className="py-20 bg-gradient-to-br from-green-50 to-green-100">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <Check className="text-white" size={48} />
            </div>
            
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Réservation Confirmée !
            </h2>
            
            <div className="bg-white p-8 rounded-2xl shadow-xl mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                Détails de votre réservation
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Nom</div>
                  <div className="font-semibold text-gray-800">{formData.name}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Email</div>
                  <div className="font-semibold text-gray-800">{formData.email}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Arrivée</div>
                  <div className="font-semibold text-gray-800">{formData.checkIn}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Départ</div>
                  <div className="font-semibold text-gray-800">{formData.checkOut}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Type de chambre</div>
                  <div className="font-semibold text-gray-800">
                    {roomTypes.find(room => room.id === formData.roomType)?.name}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 mb-1">Invités</div>
                  <div className="font-semibold text-gray-800">{formData.guests} personne(s)</div>
                </div>
              </div>
              
              <div className="border-t border-gray-200 mt-6 pt-6">
                <div className="flex justify-between items-center text-2xl font-bold text-amber-600">
                  <span>Total:</span>
                  <span>${calculateTotal()}</span>
                </div>
              </div>
            </div>
            
            <p className="text-gray-600 mb-8">
              Un email de confirmation a été envoyé à votre adresse. Nous vous contacterons sous 24h pour finaliser votre réservation.
            </p>
            
            <button
              onClick={() => {
                setBookingConfirmed(false);
                setCurrentStep(1);
                setFormData({
                  checkIn: '',
                  checkOut: '',
                  guests: 2,
                  roomType: 'standard',
                  name: '',
                  email: '',
                  phone: '',
                  specialRequests: ''
                });
              }}
              className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300"
            >
              Nouvelle réservation
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {t('booking.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center gap-4">
              {[1, 2, 3].map((step) => (
                <React.Fragment key={step}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                    step <= currentStep 
                      ? 'bg-amber-500 text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`w-16 h-1 transition-all duration-300 ${
                      step < currentStep ? 'bg-amber-500' : 'bg-gray-200'
                    }`}></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Step 1: Dates and Room */}
            {currentStep === 1 && (
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
                  Sélectionnez vos dates et votre chambre
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Calendar className="inline mr-2" size={16} />
                      {t('booking.checkin')}
                    </label>
                    <input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Calendar className="inline mr-2" size={16} />
                      {t('booking.checkout')}
                    </label>
                    <input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Users className="inline mr-2" size={16} />
                      {t('booking.guests')}
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                    >
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num} personne{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {t('booking.room')}
                    </label>
                    <select
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                    >
                      {roomTypes.map(room => (
                        <option key={room.id} value={room.id}>
                          {room.name} - ${room.price}/nuit
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Booking Summary */}
                {formData.checkIn && formData.checkOut && calculateNights() > 0 && (
                  <div className="bg-amber-50 p-6 rounded-xl mb-8">
                    <h4 className="font-bold text-gray-800 mb-4">Résumé de votre séjour</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>Nombre de nuits: <span className="font-semibold">{calculateNights()}</span></div>
                      <div>Type de chambre: <span className="font-semibold">
                        {roomTypes.find(room => room.id === formData.roomType)?.name}
                      </span></div>
                      <div>Prix par nuit: <span className="font-semibold">
                        ${roomTypes.find(room => room.id === formData.roomType)?.price}
                      </span></div>
                      <div className="text-lg font-bold text-amber-600">
                        {t('booking.total')}: ${calculateTotal()}
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!formData.checkIn || !formData.checkOut || calculateNights() <= 0}
                    className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Suivant
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Personal Information */}
            {currentStep === 2 && (
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
                  Vos informations personnelles
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {t('contact.form.name')}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {t('contact.form.email')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {t('contact.phone')}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Demandes spéciales (optionnel)
                    </label>
                    <textarea
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                      placeholder="Allergies alimentaires, demande de chambre spécifique, etc."
                    ></textarea>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="bg-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-all duration-300"
                  >
                    Précédent
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!formData.name || !formData.email || !formData.phone}
                    className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Suivant
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {currentStep === 3 && (
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
                  Confirmation de votre réservation
                </h3>
                
                <div className="bg-gray-50 p-6 rounded-xl mb-8">
                  <h4 className="font-bold text-gray-800 mb-4">Récapitulatif de votre réservation</h4>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm mb-6">
                    <div><strong>Nom:</strong> {formData.name}</div>
                    <div><strong>Email:</strong> {formData.email}</div>
                    <div><strong>Téléphone:</strong> {formData.phone}</div>
                    <div><strong>Arrivée:</strong> {new Date(formData.checkIn).toLocaleDateString('fr-FR')}</div>
                    <div><strong>Départ:</strong> {new Date(formData.checkOut).toLocaleDateString('fr-FR')}</div>
                    <div><strong>Durée:</strong> {calculateNights()} nuit{calculateNights() > 1 ? 's' : ''}</div>
                    <div><strong>Invités:</strong> {formData.guests} personne{formData.guests > 1 ? 's' : ''}</div>
                    <div><strong>Chambre:</strong> {roomTypes.find(room => room.id === formData.roomType)?.name}</div>
                  </div>
                  
                  {formData.specialRequests && (
                    <div className="mb-4">
                      <strong>Demandes spéciales:</strong>
                      <p className="text-gray-600 mt-1">{formData.specialRequests}</p>
                    </div>
                  )}
                  
                  <div className="border-t border-gray-300 pt-4">
                    <div className="flex justify-between items-center text-xl font-bold text-amber-600">
                      <span>Total à payer:</span>
                      <span>${calculateTotal()}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg mb-6 flex items-start gap-3">
                  <AlertCircle className="text-blue-500 flex-shrink-0 mt-1" size={20} />
                  <div className="text-sm text-blue-700">
                    <p className="font-semibold mb-1">Conditions de réservation:</p>
                    <ul className="space-y-1">
                      <li>• Annulation gratuite jusqu'à 48h avant l'arrivée</li>
                      <li>• Arrivée à partir de 15h00, départ avant 12h00</li>
                      <li>• Un acompte de 30% sera demandé pour confirmer la réservation</li>
                    </ul>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="bg-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-all duration-300"
                  >
                    Précédent
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Confirmation...
                      </>
                    ) : (
                      <>
                        <CreditCard size={20} />
                        Confirmer la réservation
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;