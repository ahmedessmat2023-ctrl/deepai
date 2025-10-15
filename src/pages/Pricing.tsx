
import React from 'react'
import { motion } from 'framer-motion'
import {Check, Star, Zap, Crown, Users} from 'lucide-react'

const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      icon: Star,
      price: '$0',
      period: 'forever',
      description: 'Perfect for exploring AI art generation',
      features: [
        '10 generations per month',
        'Basic style presets',
        'Standard resolution (512x512)',
        'Community gallery access',
        'Basic prompt templates'
      ],
      limitations: [
        'Watermarked images',
        'No commercial use',
        'Limited styles'
      ],
      buttonText: 'Get Started Free',
      buttonStyle: 'border border-white/20 text-white hover:bg-white/10',
      popular: false
    },
    {
      name: 'Pro',
      icon: Zap,
      price: '$19',
      period: 'per month',
      description: 'For serious creators and professionals',
      features: [
        '500 generations per month',
        'All style presets & models',
        'High resolution up to 1536x1536',
        'No watermarks',
        'Commercial license included',
        'Priority generation queue',
        'Advanced prompt editor',
        'Batch generation',
        'Export in multiple formats',
        'Email support'
      ],
      limitations: [],
      buttonText: 'Start Pro Trial',
      buttonStyle: 'bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] text-white hover:shadow-lg hover:shadow-[#7DBFFF]/25',
      popular: true
    },
    {
      name: 'Enterprise',
      icon: Crown,
      price: '$99',
      period: 'per month',
      description: 'For teams and large-scale projects',
      features: [
        'Unlimited generations',
        'Custom model training',
        'API access',
        'Team collaboration tools',
        'Custom style development',
        'Dedicated account manager',
        'SLA guarantee',
        'Advanced analytics',
        'White-label options',
        'Priority phone support',
        'Custom integrations',
        'Enterprise security'
      ],
      limitations: [],
      buttonText: 'Contact Sales',
      buttonStyle: 'border border-[#7DBFFF]/50 text-[#7DBFFF] hover:bg-[#7DBFFF]/10',
      popular: false
    }
  ]

  const faqs = [
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. Your access will continue until the end of your current billing period.'
    },
    {
      question: 'Do I own the images I generate?',
      answer: 'With Pro and Enterprise plans, you have full commercial rights to the images you generate. Free plan images are for personal use only.'
    },
    {
      question: 'What happens if I exceed my generation limit?',
      answer: 'You can purchase additional generations or upgrade to a higher plan. We\'ll notify you when you\'re approaching your limit.'
    },
    {
      question: 'Is there a free trial for Pro plan?',
      answer: 'Yes, we offer a 7-day free trial for the Pro plan. No credit card required to start.'
    }
  ]

  return (
    <div className="pt-20 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Simple, <span className="bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] bg-clip-text text-transparent">Transparent</span> Pricing
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Choose the perfect plan for your creative needs. Start free and upgrade as you grow.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative group ${plan.popular ? 'scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="px-4 py-2 bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] text-white text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/10 to-[#7DBFFF]/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <div className={`relative bg-black/40 backdrop-blur-xl border rounded-2xl p-8 h-full ${
                plan.popular ? 'border-[#7DBFFF]/50' : 'border-white/20'
              } group-hover:border-[#7DBFFF]/30 transition-all duration-300`}>
                
                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#923FFF]/20 to-[#7DBFFF]/20 rounded-2xl mb-4">
                    <plan.icon className="w-8 h-8 text-[#7DBFFF]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-white/60 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-white/60">/{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-white font-semibold mb-4">What's included:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-white/80 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {plan.limitations.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <h5 className="text-white/60 text-sm font-medium mb-3">Limitations:</h5>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, limitIndex) => (
                          <li key={limitIndex} className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 bg-white/40 rounded-full mt-2 flex-shrink-0" />
                            <span className="text-white/60 text-sm">{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <button className={`w-full px-6 py-3 font-semibold rounded-xl transition-all duration-300 ${plan.buttonStyle}`}>
                  {plan.buttonText}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Compare <span className="bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="text-lg text-white/80">See what's included in each plan</p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/10 to-[#7DBFFF]/10 rounded-2xl blur-xl" />
            <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-6 text-white font-semibold">Features</th>
                      <th className="text-center p-6 text-white font-semibold">Free</th>
                      <th className="text-center p-6 text-white font-semibold">Pro</th>
                      <th className="text-center p-6 text-white font-semibold">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Monthly Generations', '10', '500', 'Unlimited'],
                      ['Max Resolution', '512x512', '1536x1536', '2048x2048'],
                      ['Style Presets', 'Basic', 'All', 'All + Custom'],
                      ['Commercial License', '✗', '✓', '✓'],
                      ['API Access', '✗', '✗', '✓'],
                      ['Priority Support', '✗', '✓', '✓'],
                      ['Custom Training', '✗', '✗', '✓']
                    ].map((row, index) => (
                      <tr key={index} className="border-b border-white/5 last:border-b-0">
                        <td className="p-6 text-white/80">{row[0]}</td>
                        <td className="p-6 text-center text-white/60">{row[1]}</td>
                        <td className="p-6 text-center text-white/80">{row[2]}</td>
                        <td className="p-6 text-center text-white/80">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Frequently Asked <span className="bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-lg text-white/80">Get answers to common questions about our pricing</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/10 to-[#7DBFFF]/10 rounded-2xl blur-xl" />
                <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                  <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Pricing
