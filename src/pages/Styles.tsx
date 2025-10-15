
import React from 'react'
import { motion } from 'framer-motion'
import {Palette, Camera, Brush, Sparkles, Mountain, Zap, ArrowRight} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Styles = () => {
  const navigate = useNavigate()

  const styles = [
    {
      id: 'photorealistic',
      name: 'Photorealistic',
      icon: Camera,
      description: 'Ultra-realistic images that look like professional photography',
      features: ['High detail', 'Natural lighting', 'Professional quality', 'Portrait perfect'],
      preview: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-blue-500 to-purple-600',
      examplePrompt: 'A professional portrait of a person with natural lighting, shallow depth of field, 85mm lens, photorealistic, high detail'
    },
    {
      id: 'painterly',
      name: 'Painterly',
      icon: Brush,
      description: 'Traditional painting styles with visible brush strokes and artistic flair',
      features: ['Oil painting effect', 'Artistic brush strokes', 'Rich textures', 'Classical beauty'],
      preview: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-orange-500 to-red-600',
      examplePrompt: 'A beautiful landscape painting with visible brush strokes, oil painting style, rich colors, artistic composition'
    },
    {
      id: 'anime',
      name: 'Anime',
      icon: Sparkles,
      description: 'Japanese animation style with vibrant colors and expressive characters',
      features: ['Vibrant colors', 'Expressive eyes', 'Dynamic poses', 'Manga inspired'],
      preview: 'https://images.pexels.com/photos/8923670/pexels-photo-8923670.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-pink-500 to-purple-600',
      examplePrompt: 'Anime character with large expressive eyes, colorful hair, dynamic pose, studio ghibli style, vibrant colors'
    },
    {
      id: '3d',
      name: '3D Render',
      icon: Zap,
      description: 'Modern 3D rendered artwork with perfect lighting and materials',
      features: ['Volumetric lighting', 'Perfect materials', 'Cinematic quality', 'Hyper detailed'],
      preview: 'https://images.pexels.com/photos/7135057/pexels-photo-7135057.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-cyan-500 to-blue-600',
      examplePrompt: 'A futuristic 3D rendered scene with volumetric lighting, metallic materials, cinematic composition, unreal engine'
    },
    {
      id: 'wabi-sabi',
      name: 'Wabi-Sabi',
      icon: Mountain,
      description: 'Japanese aesthetic of imperfect beauty and natural simplicity',
      features: ['Natural imperfection', 'Muted colors', 'Organic textures', 'Peaceful mood'],
      preview: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-green-500 to-teal-600',
      examplePrompt: 'A zen garden with natural imperfections, muted earth tones, peaceful atmosphere, wabi-sabi aesthetic'
    },
    {
      id: 'cyberpunk',
      name: 'Cyberpunk',
      icon: Zap,
      description: 'Futuristic neon-lit scenes with high-tech urban environments',
      features: ['Neon lighting', 'Urban decay', 'High contrast', 'Futuristic mood'],
      preview: 'https://images.pexels.com/photos/2159065/pexels-photo-2159065.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-purple-500 to-pink-600',
      examplePrompt: 'A cyberpunk cityscape at night with neon lights, urban decay, rain-soaked streets, high contrast lighting'
    }
  ]

  const handleTryStyle = (style: any) => {
    // Navigate to generator with the style's example prompt
    navigate('/generator', { 
      state: { 
        prompt: style.examplePrompt,
        style: style.id 
      } 
    })
  }

  const comparisonPrompt = "A majestic mountain landscape at sunset with golden light"
  
  const comparisonImages = [
    { 
      style: 'Photorealistic', 
      image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=400',
      prompt: `${comparisonPrompt}, photorealistic, professional photography, high detail`
    },
    { 
      style: 'Painterly', 
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=400',
      prompt: `${comparisonPrompt}, oil painting style, visible brush strokes, artistic composition`
    },
    { 
      style: 'Anime', 
      image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=400',
      prompt: `${comparisonPrompt}, anime style, vibrant colors, studio ghibli inspired`
    }
  ]

  const handleComparisonClick = (comparison: any) => {
    navigate('/generator', { state: { prompt: comparison.prompt } })
  }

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
            Art <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Styles</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore our diverse collection of artistic styles. From photorealistic portraits to abstract digital art, 
            find the perfect style to bring your vision to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {styles.map((style, index) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative group cursor-pointer"
              onClick={() => handleTryStyle(style)}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <div className="relative bg-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-2xl overflow-hidden group-hover:border-blue-500/30 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-blue-500/10 group-hover:scale-105">
                {/* Preview Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={style.preview} 
                    alt={style.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <div className={`p-3 bg-gradient-to-r ${style.gradient} rounded-xl`}>
                      <style.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center">
                      <ArrowRight className="w-8 h-8 text-white mx-auto mb-2" />
                      <p className="text-white font-medium">Try This Style</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{style.name}</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{style.description}</p>
                  
                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {style.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                        <span className="text-gray-400 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Try Button */}
                  <button 
                    className="w-full px-4 py-3 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-blue-500/30 text-blue-400 font-semibold rounded-xl hover:bg-gradient-to-r hover:from-purple-500/30 hover:to-blue-500/30 transition-all duration-300 flex items-center justify-center gap-2 group-hover:border-blue-400 group-hover:text-blue-300"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleTryStyle(style)
                    }}
                  >
                    <Palette className="w-4 h-4" />
                    Try This Style
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Style Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Style <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Comparison</span>
            </h2>
            <p className="text-lg text-gray-300">See how the same prompt looks in different styles</p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-3xl blur-xl" />
            <div className="relative bg-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8">
              <div className="text-center mb-8">
                <div className="inline-block px-6 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl">
                  <p className="text-gray-300 italic">
                    "{comparisonPrompt}"
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {comparisonImages.map((comparison, index) => (
                  <motion.div 
                    key={index} 
                    className="text-center group cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    onClick={() => handleComparisonClick(comparison)}
                  >
                    <div className="aspect-square rounded-xl overflow-hidden mb-3 relative">
                      <img 
                        src={comparison.image} 
                        alt={comparison.style}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="text-center">
                          <ArrowRight className="w-6 h-6 text-white mx-auto mb-1" />
                          <p className="text-white text-sm font-medium">Try This</p>
                        </div>
                      </div>
                    </div>
                    <p className="text-white font-medium group-hover:text-blue-400 transition-colors">
                      {comparison.style}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="text-center mt-8">
                <button
                  onClick={() => navigate('/generator', { state: { prompt: comparisonPrompt } })}
                  className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center gap-2 mx-auto"
                >
                  <Sparkles className="w-5 h-5" />
                  Try This Prompt
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Styles
