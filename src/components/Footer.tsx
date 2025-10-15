
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Github, Twitter, Heart, Mail, ExternalLink } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
    { name: 'Generator', href: '/generator' },
    { name: 'Text Generator', href: '/text-generator' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Styles', href: '/styles' },
    { name: 'Examples', href: '/examples' },
    { name: 'Pricing', href: '/pricing' }],

    company: [
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' }],

    support: [
    { name: 'Documentation', href: '/docs' },
    { name: 'Help Center', href: '/help' },
    { name: 'API Reference', href: '/api' },
    { name: 'Status', href: '/status' }],

    legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'DMCA', href: '/dmca' }]

  };

  const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/essmats',
    icon: Github,
    color: 'hover:text-gray-300'
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/essmats',
    icon: Twitter,
    color: 'hover:text-blue-400'
  },
  {
    name: 'Email',
    href: 'mailto:haclcakt@gmail.com',
    icon: Mail,
    color: 'hover:text-purple-400'
  }];


  return (
    <footer className="relative bg-slate-900/50 backdrop-blur-xl border-t border-slate-700/50 mt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}>

              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Deep Down AI
                  </span>
                  <p className="text-sm text-slate-400">by Essmats</p>
                </div>
              </div>
              
              <p className="text-slate-300 mb-6 max-w-md text-base leading-relaxed">
                Transform your imagination into stunning visual art with our cutting-edge AI text-to-image generator. 
                Create, explore, and share your artistic vision with the world.
              </p>

              









              

















            </motion.div>
          </div>

          {/* Product Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}>

              <h3 className="text-white font-semibold mb-4 text-lg">Product</h3>
              <ul className="space-y-3">
                {footerLinks.product.map((link) =>
                <li key={link.name}>
                    <Link
                    to={link.href}
                    className="text-slate-400 hover:text-white transition-colors duration-300 text-sm flex items-center gap-2 group">

                      {link.name}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                )}
              </ul>
            </motion.div>
          </div>

          {/* Company Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}>

              <h3 className="text-white font-semibold mb-4 text-lg">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) =>
                <li key={link.name}>
                    <Link
                    to={link.href}
                    className="text-slate-400 hover:text-white transition-colors duration-300 text-sm flex items-center gap-2 group">

                      {link.name}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                )}
              </ul>
            </motion.div>
          </div>

          {/* Support Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}>

              <h3 className="text-white font-semibold mb-4 text-lg">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link) =>
                <li key={link.name}>
                    <Link
                    to={link.href}
                    className="text-slate-400 hover:text-white transition-colors duration-300 text-sm flex items-center gap-2 group">

                      {link.name}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                )}
              </ul>
            </motion.div>
          </div>

          {/* Legal Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}>

              <h3 className="text-white font-semibold mb-4 text-lg">Legal</h3>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) =>
                <li key={link.name}>
                    <Link
                    to={link.href}
                    className="text-slate-400 hover:text-white transition-colors duration-300 text-sm flex items-center gap-2 group">

                      {link.name}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                )}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="border-t border-slate-700/50 mt-12 pt-8">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <span>© {currentYear} Deep Down AI by Essmats. Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span>for creators worldwide.</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <span className="text-slate-500">All rights reserved.</span>
              <div className="flex items-center gap-2 text-slate-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>All systems operational</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>);

};

export default Footer;