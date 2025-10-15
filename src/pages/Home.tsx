
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Star, Users, Image, Crown, Zap, Palette, Shield, Rocket, Brain, Wand2 } from 'lucide-react';

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;

      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;

      heroRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
  {
    icon: Brain,
    title: 'Advanced AI Engine',
    description: 'Powered by cutting-edge neural networks for unparalleled image generation quality',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Generate stunning images in seconds with our optimized processing pipeline',
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Palette,
    title: 'Artistic Styles',
    description: 'Choose from photorealistic, artistic, anime, and countless creative styles',
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    icon: Crown,
    title: 'Premium Quality',
    description: 'High-resolution outputs with professional-grade detail and clarity',
    gradient: 'from-purple-500 to-indigo-500'
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your creations are protected with enterprise-level security measures',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Rocket,
    title: 'Constantly Evolving',
    description: 'Regular updates with new features, models, and capabilities',
    gradient: 'from-indigo-500 to-blue-500'
  }];


  const stats = [
  { number: '2M+', label: 'Images Generated', icon: Image },
  { number: '100K+', label: 'Happy Creators', icon: Users },
  { number: '99.9%', label: 'Uptime', icon: Shield },
  { number: '24/7', label: 'AI Support', icon: Rocket }];


  const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Digital Artist',
    content: 'Deep Down AI has revolutionized my creative workflow. The quality is absolutely stunning.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Content Creator',
    content: 'The speed and variety of styles available is incredible. It\'s become essential for my work.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Emma Thompson',
    role: 'Marketing Director',
    content: 'Our team productivity has increased 300% since we started using Deep Down AI for visuals.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400'
  }];


  return (
    <div className="pt-16 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            ref={heroRef}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl transition-transform duration-1000 ease-out" />

          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-indigo-500/20 rounded-full blur-3xl floating-animation" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-slate-900/50 via-transparent to-slate-900/50" />
        </div>

        <div className="relative max-w-7xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8">

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="flex items-center justify-center gap-3 mb-6">

              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center pulse-glow">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <span className="text-lg text-slate-300 font-medium">Powered by Essmats</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Deep Down AI
              </span>
              <br />
              <span className="text-white/90 text-4xl md:text-6xl font-bold">Artwork Generation

              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12">

              Unleash your creativity with advanced AI that goes deeper than the surface. 
              Create stunning, professional-quality images from simple text descriptions with 
              unparalleled precision and artistic flair.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">

              <Link
                to="/generator"
                className="group relative px-8 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl font-semibold text-lg text-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 flex items-center gap-3">

                <Wand2 className="w-6 h-6" />
                Start Creating Magic
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </Link>
              
              <Link
                to="/gallery"
                className="px-8 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl font-semibold text-lg text-white hover:bg-slate-700/50 hover:border-purple-400/50 transition-all duration-300">

                Explore Gallery
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">

              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="text-center group">

                    <div className="flex items-center justify-center mb-3">
                      <Icon className="w-8 h-8 text-purple-400 group-hover:text-pink-400 transition-colors" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                      {stat.number}
                    </div>
                    <div className="text-slate-400 group-hover:text-slate-300 transition-colors">
                      {stat.label}
                    </div>
                  </motion.div>);

              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2">

          <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-purple-400 rounded-full mt-2" />

          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent" />
        
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20">

            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
              Why Choose{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Deep Down AI
              </span>?
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Experience the next generation of AI-powered creativity with features designed 
              for professionals, artists, and visionaries alike.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="group relative">

                  <div className="absolute inset-0 bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                  <div className="relative glass-effect rounded-3xl p-8 h-full hover:border-purple-400/50 transition-all duration-500">
                    <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>);

            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20">

            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
              Loved by{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Creators
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Join thousands of artists, designers, and creators who trust Deep Down AI
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass-effect rounded-3xl p-8 hover:border-purple-400/50 transition-all duration-300">

                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) =>
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                )}
                </div>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover" />

                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-slate-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative">

            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl" />
            <div className="relative glass-effect rounded-3xl p-16 border-purple-400/30">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-20 h-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl">

                <Sparkles className="w-10 h-10 text-white" />
              </motion.div>
              
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
                Ready to Go{' '}
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Deep Down
                </span>?
              </h2>
              
              <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
                Join the AI revolution and transform your creative vision into stunning reality. 
                Your imagination is the only limit.
              </p>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}>

                <Link
                  to="/generator"
                  className="inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl font-bold text-xl text-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-300">

                  <Image className="w-7 h-7" />
                  Start Creating Now
                  <ArrowRight className="w-6 h-6" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>);

};

export default Home;