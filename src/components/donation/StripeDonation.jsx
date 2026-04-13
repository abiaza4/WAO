import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { motion } from 'framer-motion';
import { CreditCard, CheckCircle, User, Mail } from 'lucide-react';
import { donateOptions } from '../../data/content';

const stripePromise = loadStripe('pk_test_placeholder');

const CheckoutForm = ({ amount, customAmount }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    const cardElement = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (error) {
      setError(error.message);
      setProcessing(false);
    } else {
      console.log('PaymentMethod:', paymentMethod);
      setSuccess(true);
      setProcessing(false);
    }
  };

  const donationAmount = customAmount || amount;

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-secondary mb-2">Thank You!</h3>
        <p className="text-secondary-light">
          Your donation of ${donationAmount} has been processed successfully.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gray-50 p-4 rounded-lg">
        <p className="text-secondary font-medium">
          Donation Amount: <span className="text-primary">${donationAmount}</span>
        </p>
      </div>

      {/* Anonymous Option */}
      <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
        <input
          type="checkbox"
          checked={isAnonymous}
          onChange={(e) => setIsAnonymous(e.target.checked)}
          className="w-5 h-5 text-primary rounded"
        />
        <div className="flex-1">
          <p className="font-medium text-secondary flex items-center gap-2">
            <User className="w-4 h-4" />
            Make my donation anonymous
          </p>
          <p className="text-sm text-secondary-light">
            Your name won't be displayed publicly
          </p>
        </div>
      </label>

      {!isAnonymous && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">
              <Mail className="w-4 h-4 inline mr-1" />
              Email (for receipt)
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-secondary mb-2">
          Card Details
        </label>
        <div className="border border-gray-300 rounded-lg p-4 bg-white">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#1e293b',
                  '::placeholder': { color: '#9ca3af' }
                },
                invalid: { color: '#ef4444' }
              }
            }}
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || processing}
        className="w-full py-4 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {processing ? 'Processing...' : `Donate $${donationAmount}`}
      </button>

      <p className="text-xs text-gray-500 text-center">
        This is a test integration. Replace with your Stripe publishable key.
      </p>
    </form>
  );
};

const StripeDonation = () => {
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');

  const handleCustomAmount = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setCustomAmount(value);
    setSelectedAmount(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="flex items-center gap-3 mb-6">
        <CreditCard className="w-6 h-6 text-primary" />
        <h3 className="text-2xl font-bold text-secondary">Donate with Card</h3>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-secondary mb-3">
          Select Amount
        </label>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {donateOptions.slice(0, 3).map((option) => (
            <button
              key={option.amount}
              type="button"
              onClick={() => {
                setSelectedAmount(option.amount);
                setCustomAmount('');
              }}
              className={`py-3 px-4 rounded-lg font-medium transition-all ${
                selectedAmount === option.amount
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-secondary hover:bg-gray-200'
              }`}
            >
              ${option.amount}
            </button>
          ))}
        </div>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
          <input
            type="text"
            value={customAmount}
            onChange={handleCustomAmount}
            placeholder="Custom amount"
            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      <Elements stripe={stripePromise}>
        <CheckoutForm 
          amount={selectedAmount} 
          customAmount={customAmount ? parseInt(customAmount) : null} 
        />
      </Elements>
    </div>
  );
};

export default StripeDonation;