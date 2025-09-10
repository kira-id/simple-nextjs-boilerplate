import React from 'react';
import FunGame from './components/FunGame';

type Feature = { title: string; description: string };

const features: Feature[] = [
  {
    title: 'Fast, modern UI',
    description:
      'Expressive UI with delightful micro-interactions using Tailwind and Framer Motion.',
  },
  {
    title: 'Responsive by design',
    description:
      'Works beautifully on mobile, tablet, and desktop with accessible controls.',
  },
  {
    title: 'Headless-friendly',
    description:
      'Integrates with modern APIs and data layers for scalable products.',
  },
  {
    title: 'Accessible & inclusive',
    description: 'ARIA, keyboard navigation, and color contrast considerations baked in.',
  },
];

const testimonials = [
  {
    name: 'Alex Kim',
    text: 'This startup landing page design elevated our product launch with clarity and style.',
  },
  { name: 'Priya N', text: 'Clean, fast, and highly adaptable for different marketing campaigns.' },
  { name: 'Jordan Lee', text: 'The components are modular and easy to reuse across our site.' },
];

const Navbar: React.FC = () => {
  return (
    <header className="bg-white/90 backdrop-blur-md fixed w-full z-50 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="text-xl font-bold text-indigo-600">KiraStarter</span>
          <span className="text-sm text-gray-500 hidden md:inline">Launch quickly with style</span>
        </div>
        <div className="hidden md:flex space-x-6">
          <a href="#features" className="text-sm font-medium text-gray-700 hover:text-indigo-600">
            Features
          </a>
          <a href="#testimonials" className="text-sm font-medium text-gray-700 hover:text-indigo-600">
            Testimonials
          </a>
          <a href="#cta" className="text-sm font-medium text-gray-700 hover:text-indigo-600">Get Started</a>
        </div>
      </nav>
    </header>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
      <div className="max-w-7xl mx-auto px-4 py-20 sm:py-28 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Build remarkable web experiences faster
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-6">
            A starter landing page template designed for modern startups. Clean, fast, accessible, and ready to
            customize.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#cta"
              className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-md shadow hover:bg-gray-100 transition"
            >
              Get Started
            </a>
            <a
              href="#features"
              className="bg-transparent border border-white/70 text-white font-semibold px-6 py-3 rounded-md hover:bg-white/20 transition"
            >
              Learn More
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=60"
            alt="Startup hero art"
            width={720}
            height={480}
            className="rounded-xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

const FeatureCard: React.FC<{ feature: Feature }> = ({ feature }) => (
  <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition">
    <div className="h-12 w-12 rounded-md bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">🚀</div>
    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
    <p className="text-sm text-gray-600">{feature.description}</p>
  </div>
);

const FeaturesGrid: React.FC = () => {
  return (
    <section id="features" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-extrabold mb-6">Core capabilities</h2>
        <p className="mb-12 text-gray-600">A set of ready-to-use features for modern startups. Fully customizable and accessible.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => (
            <FeatureCard key={idx} feature={f} />
          ))}
        </div>
      </div>
    </section>
  );
};



const TestimonialCard: React.FC<{ t: { name: string; text: string } }> = ({ t }) => (
  <div className="bg-white rounded-xl p-6 shadow-md">
    <p className="text-gray-700">{t.text}</p>
    <div className="mt-4 flex items-center gap-3">
      <div className="h-9 w-9 rounded-full bg-gray-200" aria-label="avatar" />
      <strong>{t.name}</strong>
    </div>
  </div>
);

const TestimonialsCarousel: React.FC = () => {
  return (
    <section id="testimonials" className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-extrabold mb-6">Loved by early adopters</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection: React.FC = () => (
  <section id="cta" className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <h2 className="text-3xl font-extrabold mb-4">Ready to launch your startup?</h2>
      <p className="mb-6 text-gray-600">Join thousands who trust this starter landing page for rapid go-to-market.</p>
      <div className="flex justify-center items-center gap-4">
        <a href="#" className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700">
          Start Free
        </a>
        <a href="#" className="text-indigo-600 border border-indigo-600 px-6 py-3 rounded-md hover:bg-indigo-50">
          Schedule a Demo
        </a>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-gray-800 text-gray-100">
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 gap-6">
      <div>
        <strong>KiraStarter</strong>
        <p className="text-sm opacity-80 mt-2">© {new Date().getFullYear()} KiraStarter. All rights reserved.</p>
      </div>
      <div className="text-right">
        <a href="#features" className="text-sm text-gray-300 hover:text-white mx-2">
          Features
        </a>
        <a href="#testimonials" className="text-sm text-gray-300 hover:text-white mx-2">
          Testimonials
        </a>
        <a href="#cta" className="text-sm text-gray-300 hover:text-white mx-2">Get Started</a>
      </div>
    </div>
  </footer>
);

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <FeaturesGrid />
        <section id="game" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div>
                <h2 className="text-3xl font-extrabold mb-3">Take a quick brain break</h2>
                <p className="text-gray-600 mb-6">
                  Play a tiny arcade game right on the landing page. Catch the goodies, dodge the bombs, and see if you can
                  beat your high score!
                </p>
                <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                  <li>Keyboard: use ←/→ or A/D. Press P to pause.</li>
                  <li>Mobile: drag to move, tap the canvas to pause/resume.</li>
                  <li>Tip: streaks speed up the game and boost challenge.</li>
                </ul>
              </div>
              <FunGame />
            </div>
          </div>
        </section>
        <TestimonialsCarousel />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
