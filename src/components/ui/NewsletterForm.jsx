import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle } from 'lucide-react';

const NewsletterForm = () => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Newsletter subscription:', data);
    setIsSubscribed(true);
    reset();
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  return (
    <div className="max-w-xl mx-auto text-center">
      <h3 className="text-xl font-semibold mb-2">Subscribe to Our Newsletter</h3>
      <p className="text-gray-400 mb-6">Get the latest updates on our programs and events</p>
      
      {isSubscribed ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-500/20 border border-green-500 rounded-lg p-4 flex items-center justify-center gap-2"
        >
          <CheckCircle className="w-5 h-5 text-green-400" />
          <span className="text-green-400">Thank you for subscribing!</span>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            {...register('email', { 
              required: 'Email is required',
              pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' }
            })}
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            Subscribe
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
};

export default NewsletterForm;