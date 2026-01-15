
import React, { useState } from 'react';
import { Service, BookingStatus } from '../types';
import { Icons, COLORS } from '../constants';

interface BookingFlowProps {
  service: Service;
  onComplete: (booking: any) => void;
  onCancel: () => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ service, onComplete, onCancel }) => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const slots = ['09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM', '05:00 PM'];

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate Razorpay/Payment delay
    setTimeout(() => {
      setIsProcessing(false);
      onComplete({
        id: Math.random().toString(36).substr(2, 9),
        serviceId: service.id,
        serviceName: service.name,
        date: selectedDate,
        time: selectedSlot,
        totalAmount: service.price,
        status: BookingStatus.CONFIRMED,
        paymentStatus: 'paid'
      });
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-300 my-8">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-serif font-bold text-gray-900">Book {service.name}</h3>
            <p className="text-sm text-gray-500">Step {step} of 3</p>
          </div>
          <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Icons.X />
          </button>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <label className="block text-sm font-bold text-gray-700">Select Date</label>
              <input
                type="date"
                className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
              <button
                disabled={!selectedDate}
                onClick={handleNext}
                className="w-full bg-pink-600 text-white py-4 rounded-xl font-bold hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
              >
                Choose Time Slot
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <label className="block text-sm font-bold text-gray-700">Available Slots for {selectedDate}</label>
              <div className="grid grid-cols-2 gap-3">
                {slots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                      selectedSlot === slot
                        ? 'bg-pink-600 text-white border-pink-600 shadow-md scale-105'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-pink-300'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              <div className="flex space-x-3 pt-4">
                <button onClick={() => setStep(1)} className="flex-1 py-4 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition-colors">Back</button>
                <button
                  disabled={!selectedSlot}
                  onClick={handleNext}
                  className="flex-[2] bg-pink-600 text-white py-4 rounded-xl font-bold hover:bg-pink-700 disabled:opacity-50 transition-all shadow-lg"
                >
                  Confirm Details
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-lg font-serif font-bold text-gray-900 border-b border-gray-100 pb-2">Final Confirmation</h4>
                
                {/* Booking Summary Box */}
                <div className="bg-white border-2 border-pink-100 p-6 rounded-2xl space-y-4 shadow-sm">
                  <div className="flex justify-between items-center border-b border-pink-50 pb-3">
                    <span className="text-gray-500 text-sm font-medium">Service</span>
                    <span className="font-bold text-gray-900">{service.name}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-pink-50 pb-3">
                    <span className="text-gray-500 text-sm font-medium">Scheduled Date</span>
                    <span className="font-bold text-gray-900">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-pink-50 pb-3">
                    <span className="text-gray-500 text-sm font-medium">Time Slot</span>
                    <span className="font-bold text-gray-900">{selectedSlot}</span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-gray-900 font-bold uppercase tracking-wider text-xs">Total Amount</span>
                    <span className="text-pink-600 font-bold text-2xl">₹{service.price}</span>
                  </div>
                </div>

                {/* Cancellation Policy Section */}
                <div className="bg-orange-50 border border-orange-100 p-5 rounded-xl">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="text-orange-600 w-4 h-4">
                      <svg fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
                    </div>
                    <span className="text-xs font-bold text-orange-800 uppercase tracking-widest">Cancellation Policy</span>
                  </div>
                  <p className="text-xs text-orange-700 leading-relaxed">
                    Cancellations made <span className="font-bold">24 hours or more</span> before the appointment time are eligible for a <span className="font-bold">full refund</span>. 
                    Cancellations within 24 hours of the slot are subject to a <span className="font-bold">50% cancellation fee</span>.
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl text-xs text-gray-500 flex items-start space-x-3">
                   <div className="mt-0.5 text-green-500"><Icons.Check /></div>
                   <p>By clicking "Pay & Book", you agree to our terms of service and the cancellation policy stated above. Payment is securely handled via Razorpay.</p>
                </div>
              </div>

              <div className="flex space-x-3 pt-2">
                <button 
                  disabled={isProcessing}
                  onClick={() => setStep(2)} 
                  className="flex-1 py-4 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  Back
                </button>
                <button
                  disabled={isProcessing}
                  onClick={handlePayment}
                  className="flex-[2] bg-pink-600 text-white py-4 rounded-xl font-bold hover:bg-pink-700 transition-all shadow-xl shadow-pink-200 flex items-center justify-center space-x-2 group"
                >
                  {isProcessing ? (
                    <span className="flex items-center space-x-2">
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      <span>Processing Payment...</span>
                    </span>
                  ) : (
                    <>
                      <span>Pay ₹{service.price} & Book</span>
                      <span className="group-hover:translate-x-1 transition-transform"><Icons.ArrowRight /></span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;
