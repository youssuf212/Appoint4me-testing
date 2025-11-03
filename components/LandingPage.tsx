import React, { useCallback } from 'react';
import GlassCard from './common/GlassCard';
import { 
  PRICING_TIERS, 
  Logo, 
  CheckIcon,
  SchedulingIcon,
  PaymentsFeatureIcon,
  QrIcon,
  RemindersIcon,
  StripeLogo,
  PayPalLogo,
  CashAppLogo,
  ApplePayLogo,
  GooglePayLogo,
  FacebookIcon,
  InstagramIcon,
} from '../constants';
import type { PricingTier } from '../types';
import { handleSubscription } from '../services/stripe';

interface LandingPageProps {
  onLogin: () => void;
}

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <li>
    <a href={href} className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">
      {children}
    </a>
  </li>
);

const FeatureCard: React.FC<{ icon: React.ElementType, title: string, text: string }> = ({ icon: Icon, title, text }) => (
    <GlassCard className="text-center flex flex-col items-center">
        <div className="p-4 bg-blue-500/10 rounded-xl mb-4">
            <Icon className="w-8 h-8 text-blue-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400">{text}</p>
    </GlassCard>
)

const PricingCard: React.FC<{ tier: PricingTier; onSelect: (tier: PricingTier) => void; }> = ({ tier, onSelect }) => (
  <GlassCard className={`relative flex flex-col ${tier.isFeatured ? 'border-blue-500 scale-105' : 'border-white/10'}`}>
    {tier.isFeatured && (
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
        MOST POPULAR
      </div>
    )}
    <h3 className="text-2xl font-bold text-white text-center">{tier.name}</h3>
    <p className="text-5xl font-extrabold text-white text-center my-4">
      {tier.price} <span className="text-lg font-medium text-gray-400">/mo</span>
    </p>
    <ul className="space-y-3 text-gray-300 flex-grow">
      {tier.features.map((feature, index) => (
        <li key={index} className="flex items-start">
          <CheckIcon className="w-5 h-5 text-blue-400 mr-2 mt-1 flex-shrink-0" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <button onClick={() => onSelect(tier)} className={`w-full mt-8 py-3 rounded-lg font-semibold text-white transition-all duration-300 ${tier.isFeatured ? 'bg-blue-600 hover:bg-blue-700' : 'bg-white/10 hover:bg-white/20'}`}>
      Get Started
    </button>
  </GlassCard>
);

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {

  const handleSelectPlan = useCallback(async (tier: PricingTier) => {
    if (tier.priceId) {
      // It's a paid plan, redirect to Stripe
      await handleSubscription(tier.priceId);
    } else {
      // It's the free plan, just log in
      onLogin();
    }
  }, [onLogin]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden font-sans">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15)_0%,_transparent_30%)]"></div>
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.15)_0%,_transparent_30%)]"></div>
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-50 py-4 bg-black/30 backdrop-blur-lg rounded-b-2xl border-b border-white/10">
            <div className="flex justify-between items-center px-4">
                <Logo className="h-10 w-auto" />
                <nav className="hidden md:block">
                    <ul className="flex items-center space-x-8">
                        <NavLink href="#features">Features</NavLink>
                        <NavLink href="#pricing">Pricing</NavLink>
                        <NavLink href="#faq">FAQ</NavLink>
                    </ul>
                </nav>
                <div className="flex items-center gap-4">
                    <button onClick={onLogin} className="bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300">
                        Login
                    </button>
                    <a href="#pricing" className="hidden sm:block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300">
                        Start Now
                    </a>
                </div>
            </div>
        </header>

        <main className="space-y-24 md:space-y-32 py-16">
          <section id="hero" className="text-center pt-20 md:pt-32">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400">
              Book More Clients. Work Less.
            </h1>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-blue-500 mt-2">
              Grow Faster.
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
              Appointment management made effortless for small businesses. Automate your bookings, manage clients, and focus on what you do best.
            </p>
            <div className="mt-10 flex justify-center gap-4">
                <a href="#pricing" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transform hover:scale-105 transition-all duration-300">
                    Start Now
                </a>
                 <a href="#demo" className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-lg text-lg transform hover:scale-105 transition-all duration-300">
                    See Demo
                </a>
            </div>
          </section>

          <section id="features" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-extrabold text-white">Everything you need, nothing you don't.</h2>
                <p className="text-lg text-gray-400 mt-2">Powerful features to streamline your business.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <FeatureCard icon={SchedulingIcon} title="Smart Scheduling" text="Intelligent, automated appointment management for you and your clients." />
                <FeatureCard icon={PaymentsFeatureIcon} title="Instant Payments" text="Accept Stripe, PayPal, and more—all seamlessly integrated." />
                <FeatureCard icon={QrIcon} title="QR Booking" text="Let customers book instantly with a scan—no downloads required." />
                <FeatureCard icon={RemindersIcon} title="Automated Reminders" text="Reduce no-shows with SMS and email notifications—hands-free." />
            </div>
          </section>
          
          <section id="pricing" className="py-20">
            <h2 className="text-4xl font-extrabold text-center text-white mb-12">
              Find the perfect plan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {PRICING_TIERS.map(tier => <PricingCard key={tier.name} tier={tier} onSelect={handleSelectPlan} />)}
            </div>
          </section>
          
          <section id="demo" className="text-center">
            <h2 className="text-4xl font-extrabold text-white mb-8">See Appoint4Me in Action</h2>
            <GlassCard className="max-w-4xl mx-auto p-4">
              <div className="aspect-video bg-black/30 rounded-lg flex items-center justify-center">
                <p className="text-gray-400">Video demo coming soon!</p>
              </div>
            </GlassCard>
          </section>
          
          <section id="testimonials" className="text-center">
             <h2 className="text-4xl font-extrabold text-white mb-12">What Our Users Say</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <GlassCard>
                    <p className="text-lg text-gray-300">“Appoint4Me made scheduling and payment so easy, my business doubled!”</p>
                    <p className="mt-4 font-bold text-white">- Dr. Jane, Smile Dental Clinic</p>
                </GlassCard>
                <GlassCard>
                    <p className="text-lg text-gray-300">“Love the QR booking and reminders. It’s like magic for my salon!”</p>
                    <p className="mt-4 font-bold text-white">- Amanda S., Salon Owner</p>
                </GlassCard>
             </div>
          </section>

          <section id="integrations" className="text-center">
             <h2 className="text-4xl font-extrabold text-white mb-8">Works With Your Favorite Tools</h2>
             <div className="flex justify-center items-center gap-8 flex-wrap opacity-60">
                <StripeLogo className="h-8" />
                <PayPalLogo className="h-8" />
                <CashAppLogo className="h-10" />
                <ApplePayLogo className="h-10" />
                <GooglePayLogo className="h-10" />
             </div>
          </section>

          <section id="faq" className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-extrabold text-center text-white mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
                <GlassCard>
                    <h4 className="font-bold text-lg text-white">Can I try Appoint4Me for free?</h4>
                    <p className="text-gray-400 mt-1">Yes! You can get started free, no credit card required.</p>
                </GlassCard>
                <GlassCard>
                    <h4 className="font-bold text-lg text-white">What payment methods do you support?</h4>
                    <p className="text-gray-400 mt-1">Stripe, PayPal, CashApp, Apple Pay, Google Pay and more.</p>
                </GlassCard>
                <GlassCard>
                    <h4 className="font-bold text-lg text-white">Is my data safe?</h4>
                    <p className="text-gray-400 mt-1">Absolutely. Your business and customer data is always encrypted and protected by industry standards.</p>
                </GlassCard>
            </div>
          </section>

          <section className="text-center py-20">
            <h2 className="text-5xl font-extrabold text-white">Ready to grow your business?</h2>
            <button onClick={() => handleSelectPlan(PRICING_TIERS[0])} className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-lg text-xl transform hover:scale-105 transition-all duration-300">
                Try Appoint4Me Free
            </button>
            <p className="mt-4 text-gray-400">No credit card needed.</p>
          </section>
        </main>

        <footer className="py-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-6 text-gray-400">
                    <a href="#" className="hover:text-white">Contact</a>
                    <a href="#" className="hover:text-white">Privacy Policy</a>
                    <a href="#" className="hover:text-white">Terms of Service</a>
                </div>
                <div className="flex items-center gap-6">
                    <a href="#" className="text-gray-400 hover:text-white"><FacebookIcon className="w-6 h-6" /></a>
                    <a href="#" className="text-gray-400 hover:text-white"><InstagramIcon className="w-6 h-6" /></a>
                </div>
            </div>
            <p className="text-center text-gray-500 mt-8">&copy; 2025 Appoint4Me. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;