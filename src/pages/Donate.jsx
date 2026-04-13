import { motion } from 'framer-motion';
import { Heart, Gift, Banknote, CreditCard, Smartphone, Building2, User, Mail } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import StripeDonation from '../components/donation/StripeDonation';
import { donateOptions, bankDetails, paymentMethods } from '../data/content';

const Donate = () => {
  return (
    <>
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 bg-primary">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/heroes/IMG_8873-1.jpg)' }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative h-full flex items-center">
          <div className="container">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-white"
            >
              Donate
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Ways to Give */}
      <section className="py-20 bg-white">
        <div className="container">
          <SectionTitle title="Ways to Give" subtitle="Support our mission" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-secondary mb-2">One-Time</h3>
              <p className="text-secondary-light text-sm mb-4">
                Make a single donation
              </p>
              <a href="#donate-now" className="text-primary text-sm font-medium hover:underline">
                Donate Now ↓
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-secondary mb-2">Monthly</h3>
              <p className="text-secondary-light text-sm mb-4">
                Recurring support
              </p>
              <a href="#donate-now" className="text-primary text-sm font-medium hover:underline">
                Set Up ↓
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Banknote className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-secondary mb-2">Bank Transfer</h3>
              <p className="text-secondary-light text-sm mb-4">
                Direct transfer
              </p>
              <a href="#bank-details" className="text-primary text-sm font-medium hover:underline">
                View ↓
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-7 h-7 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary mb-2">MTN</h3>
              <p className="text-secondary-light text-sm mb-4">
                Mobile Money
              </p>
              <a href="#mobile-money" className="text-primary text-sm font-medium hover:underline">
                Learn More ↓
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary mb-2">Zain</h3>
              <p className="text-secondary-light text-sm mb-4">
                Cash
              </p>
              <a href="#mobile-money" className="text-primary text-sm font-medium hover:underline">
                Learn More ↓
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Donation Options */}
      <section id="donate-now" className="py-20 bg-gray-50">
        <div className="container">
          <SectionTitle title="Your Donation Matters" subtitle="Choose an amount to donate" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
            {/* Donation Amounts */}
            <div>
              <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                <h3 className="text-xl font-semibold text-secondary mb-6">Suggested Amounts</h3>
                <div className="grid grid-cols-2 gap-4">
                  {donateOptions.map((option, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-gray-50 rounded-lg p-4 text-center hover:bg-primary/10 hover:border-primary border-2 border-transparent transition-all cursor-pointer"
                    >
                      <p className="text-2xl font-bold text-primary">${option.amount}</p>
                      <p className="text-sm text-secondary-light mt-1">{option.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <StripeDonation />
            </div>

            {/* Impact */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-primary rounded-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Your Impact</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-bold">$25</span>
                    </div>
                    <div>
                      <p className="font-medium">Provides school supplies for one child</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-bold">$50</span>
                    </div>
                    <div>
                      <p className="font-medium">Funds vocational training materials for one woman</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-bold">$100</span>
                    </div>
                    <div>
                      <p className="font-medium">Supports a family with food supplies for a month</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-bold">$250</span>
                    </div>
                    <div>
                      <p className="font-medium">Sponsors a GBV survivor with psychosocial support</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-bold">$1000</span>
                    </div>
                    <div>
                      <p className="font-medium">Supports a complete TVET program for one beneficiary</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bank Details */}
      <section id="bank-details" className="py-20 bg-white">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <Banknote className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-semibold text-secondary">Bank Transfer Details</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-secondary-light">Bank Name</span>
                  <span className="font-medium text-secondary">{bankDetails.bankName}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-secondary-light">Account Name</span>
                  <span className="font-medium text-secondary">{bankDetails.accountName}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-secondary-light">Account Number</span>
                  <span className="font-medium text-secondary">{bankDetails.accountNumber}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-secondary-light">SWIFT Code</span>
                  <span className="font-medium text-secondary">{bankDetails.swiftCode}</span>
                </div>
              </div>
              <p className="text-sm text-secondary-light mt-6">
                * Please contact us at info@womenadvancement.org to confirm bank details before making a transfer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Money */}
      <section id="mobile-money" className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary mb-3">Mobile Money</h2>
            <p className="text-secondary-light">Transfer using MTN or Zain mobile money apps</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* MTN */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-yellow-50 rounded-xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">MTN Mobile Money</h3>
              <p className="text-3xl font-bold text-primary mb-4">{paymentMethods.mtn.phone}</p>
              <p className="text-secondary-light text-sm mb-4">Transfer to this number via MTN app</p>
              <a 
                href={`tel:${paymentMethods.mtn.phone.replace(/\s/g, '')}`}
                className="inline-block px-6 py-3 bg-yellow-500 text-white font-medium rounded-lg hover:bg-yellow-600 transition-colors"
              >
                Call to Donate
              </a>
            </motion.div>

            {/* Zain */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-red-50 rounded-xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">Zain Cash</h3>
              <p className="text-3xl font-bold text-primary mb-4">{paymentMethods.zain.phone}</p>
              <p className="text-secondary-light text-sm mb-4">Transfer to this number via Zain app</p>
              <a 
                href={`tel:${paymentMethods.zain.phone.replace(/\s/g, '')}`}
                className="inline-block px-6 py-3 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition-colors"
              >
                Call to Donate
              </a>
            </motion.div>
          </div>

          <div className="text-center mt-8">
            <p className="text-secondary-light">
              For mobile money donations, please contact us at{' '}
              <a href="mailto:info@womenadvancement.org" className="text-primary font-medium">
                info@womenadvancement.org
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Heart className="w-12 h-12 text-white mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Thank You for Your Support</h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Every donation helps us continue our vital work in empowering women and youth 
              across South Sudan.
            </p>
            <p className="text-white/60 text-sm">
              Women Advancement Organization is a registered non-profit. Your donation may be tax-deductible.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Donate;