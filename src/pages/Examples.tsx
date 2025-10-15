
import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {Copy, Play, BookOpen, Lightbulb, Palette} from 'lucide-react'
import toast from 'react-hot-toast'

const Examples = () => {
  const examples = [
    {
      id: 1,
      title: 'Photorealistic Portrait',
      category: 'Portrait Photography',
      prompt: 'A close-up portrait of a young woman with sunlit skin, shallow depth of field, cinematic backlight, golden hour, 85mm lens, photorealistic, professional photography, soft shadows, natural makeup, flowing hair',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=800',
      tips: [
        'Use specific camera lens details (85mm, 50mm)',
        'Mention lighting conditions (golden hour, soft light)',
        'Include depth of field for professional look',
        'Add skin texture details for realism'
      ],
      settings: {
        style: 'Photorealistic',
        steps: 35,
        guidance: 8.5,
        resolution: '1024x1024'
      }
    },
    {
      id: 2,
      title: 'Wabi-Sabi Landscape',
      category: 'Artistic Landscape',
      prompt: 'An aged tea house beside a mossy stone path at dawn, mist rolling through ancient trees, muted earth tones palette, visible brush strokes, wabi-sabi aesthetic, imperfect beauty, weathered wood textures, 3:2 aspect ratio',
      image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
      tips: [
        'Emphasize imperfection and natural aging',
        'Use muted, earthy color palettes',
        'Include texture descriptions (weathered, mossy)',
        'Mention specific aesthetic styles'
      ],
      settings: {
        style: 'Wabi-Sabi',
        steps: 40,
        guidance: 7.0,
        resolution: '1536x1024'
      }
    },
    {
      id: 3,
      title: 'Cyberpunk Cityscape',
      category: 'Futuristic Scene',
      prompt: 'A neon-lit cyberpunk market at night, bustling crowd silhouettes, volumetric fog rolling through streets, reflective wet pavement, holographic advertisements, high detail architecture, unreal engine quality, 16:9 cinematic composition',
      image: 'https://images.pexels.com/photos/2159065/pexels-photo-2159065.jpeg?auto=compress&cs=tinysrgb&w=800',
      tips: [
        'Layer atmospheric effects (fog, reflections)',
        'Use technical terms (volumetric, unreal engine)',
        'Specify aspect ratios for composition',
        'Include crowd and activity descriptions'
      ],
      settings: {
        style: 'Cyberpunk',
        steps: 45,
        guidance: 9.0,
        resolution: '1536x864'
      }
    },
    {
      id: 4,
      title: 'Fantasy Creature',
      category: 'Fantasy Art',
      prompt: 'Majestic dragon with iridescent scales perched on crystal formations, ethereal blue and purple lighting, magical particles floating in air, fantasy digital art style, highly detailed scales and wings, mystical atmosphere, dramatic composition',
      image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=800',
      tips: [
        'Use vivid descriptive adjectives (iridescent, ethereal)',
        'Include magical elements (particles, glowing)',
        'Specify material details (crystal, scales)',
        'Mention composition style (dramatic, mystical)'
      ],
      settings: {
        style: 'Fantasy Digital Art',
        steps: 50,
        guidance: 8.0,
        resolution: '1024x1024'
      }
    }
  ]

  const promptTechniques = [
    {
      icon: Lightbulb,
      title: 'Descriptive Details',
      description: 'Use specific, vivid adjectives to describe textures, colors, and materials.',
      example: 'Instead of "red car" → "glossy crimson sports car with chrome details"'
    },
    {
      icon: Palette,
      title: 'Art Style References',
      description: 'Reference specific art movements, artists, or technical terms.',
      example: 'Add "in the style of Monet" or "photorealistic" or "anime style"'
    },
    {
      icon: Play,
      title: 'Camera & Lighting',
      description: 'Include photography terms for realistic results.',
      example: '"85mm lens, shallow depth of field, golden hour lighting"'
    },
    {
      icon: BookOpen,
      title: 'Composition Terms',
      description: 'Use composition and framing terminology.',
      example: '"rule of thirds, low angle shot, cinematic composition"'
    }
  ]

  const copyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt)
    toast.success('Prompt copied to clipboard!')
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
            Prompt <span className="bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] bg-clip-text text-transparent">Examples</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Learn from curated examples and master the art of prompt engineering. 
            Discover techniques to create stunning, professional-quality artwork.
          </p>
        </motion.div>

        {/* Prompt Techniques */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-20"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
            Prompt Writing <span className="bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] bg-clip-text text-transparent">Techniques</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {promptTechniques.map((technique, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 + index * 0.1 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/10 to-[#7DBFFF]/10 rounded-2xl blur-xl" />
                <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-6 h-full">
                  <technique.icon className="w-8 h-8 text-[#7DBFFF] mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-3">{technique.title}</h3>
                  <p className="text-white/70 text-sm mb-4 leading-relaxed">{technique.description}</p>
                  <div className="bg-black/20 border border-white/10 rounded-lg p-3">
                    <p className="text-[#7DBFFF] text-xs italic">{technique.example}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Examples */}
        <div className="space-y-20">
          {examples.map((example, index) => {
            const [ref, inView] = useInView({
              threshold: 0.3,
              triggerOnce: true
            })

            return (
              <motion.div
                key={example.id}
                ref={ref}
                initial={{ opacity: 0, y: 60 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/5 to-[#7DBFFF]/5 rounded-3xl blur-2xl" />
                <div className="relative bg-black/30 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden">
                  <div className={`grid grid-cols-1 lg:grid-cols-2 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    {/* Image */}
                    <div className={`relative aspect-square lg:aspect-auto ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                      <img 
                        src={example.image} 
                        alt={example.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
                      <div className="absolute top-6 left-6">
                        <span className="px-3 py-1 bg-[#7DBFFF]/20 backdrop-blur-sm border border-[#7DBFFF]/30 rounded-full text-[#7DBFFF] text-sm font-medium">
                          {example.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{example.title}</h3>
                      
                      {/* Prompt */}
                      <div className="mb-8">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-lg font-semibold text-white">Prompt</h4>
                          <button
                            onClick={() => copyPrompt(example.prompt)}
                            className="p-2 bg-[#7DBFFF]/20 border border-[#7DBFFF]/30 rounded-lg text-[#7DBFFF] hover:bg-[#7DBFFF]/30 transition-colors"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="bg-black/40 border border-white/20 rounded-xl p-4">
                          <p className="text-white/80 leading-relaxed italic">{example.prompt}</p>
                        </div>
                      </div>

                      {/* Tips */}
                      <div className="mb-8">
                        <h4 className="text-lg font-semibold text-white mb-3">Pro Tips</h4>
                        <ul className="space-y-2">
                          {example.tips.map((tip, tipIndex) => (
                            <li key={tipIndex} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 bg-[#7DBFFF] rounded-full mt-2 flex-shrink-0" />
                              <span className="text-white/70 text-sm">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Settings */}
                      <div className="grid grid-cols-2 gap-4">
                        {Object.entries(example.settings).map(([key, value]) => (
                          <div key={key} className="bg-black/20 border border-white/10 rounded-lg p-3">
                            <p className="text-white/60 text-xs uppercase tracking-wide mb-1">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </p>
                            <p className="text-white font-medium">{value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] rounded-3xl blur-3xl opacity-20" />
            <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Create Your Own Masterpiece?
              </h2>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                Use these techniques and examples to craft amazing prompts and generate stunning artwork.
              </p>
              <button className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#7DBFFF]/25 transition-all duration-300 text-lg">
                <Play className="w-5 h-5" />
                Try These Examples
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Examples
