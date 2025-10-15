
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {Heart, Share2, Download, User, Star, X, Eye, Sparkles} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<any>(null)
  const [filter, setFilter] = useState('all')
  const navigate = useNavigate()

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'A close-up portrait of a young woman with sunlit skin, shallow depth of field, cinematic backlight, golden hour, 85mm lens, photorealistic',
      style: 'photorealistic',
      user: 'Sarah Chen',
      likes: 234,
      views: 1205
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'An aged tea house beside a mossy stone path at dawn, mist rolling, muted palette, textured brush strokes, wabi-sabi aesthetic',
      style: 'painterly',
      user: 'Alex Rivera',
      likes: 189,
      views: 892
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/2159065/pexels-photo-2159065.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'A neon-lit cyberpunk market at night, bustling crowd, volumetric fog, reflective wet pavement, high detail, unreal engine',
      style: 'cyberpunk',
      user: 'Marcus Kim',
      likes: 456,
      views: 2103
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/8923670/pexels-photo-8923670.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'Anime girl with flowing hair in cherry blossom garden, soft pink petals, magical atmosphere, studio ghibli style',
      style: 'anime',
      user: 'Yuki Tanaka',
      likes: 312,
      views: 1567
    },
    {
      id: 5,
      src: 'https://images.pexels.com/photos/7135057/pexels-photo-7135057.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'Futuristic space station interior, holographic displays, metallic surfaces, dramatic lighting, 3D render',
      style: '3d',
      user: 'David Park',
      likes: 278,
      views: 1334
    },
    {
      id: 6,
      src: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=600',
      prompt: 'Minimalist zen garden with stone arrangements, soft morning light, peaceful meditation space',
      style: 'wabi-sabi',
      user: 'Emma Wilson',
      likes: 167,
      views: 743
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Digital Artist',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      text: 'ArtGen AI has revolutionized my creative process. The quality and variety of styles is incredible!',
      rating: 5
    },
    {
      name: 'Marcus Kim',
      role: 'Game Developer',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
      text: 'Perfect for concept art and rapid prototyping. The cyberpunk style is exactly what I needed.',
      rating: 5
    },
    {
      name: 'Emma Wilson',
      role: 'Art Director',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
      text: 'The photorealistic results are stunning. Our clients are amazed by the quality and speed.',
      rating: 5
    }
  ]

  const filters = [
    { id: 'all', name: 'All Styles' },
    { id: 'photorealistic', name: 'Photorealistic' },
    { id: 'painterly', name: 'Painterly' },
    { id: 'anime', name: 'Anime' },
    { id: '3d', name: '3D Render' },
    { id: 'cyberpunk', name: 'Cyberpunk' },
    { id: 'wabi-sabi', name: 'Wabi-Sabi' }
  ]

  const filteredImages = filter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.style === filter)

  const handleUsePrompt = (prompt: string) => {
    // Navigate to generator with the prompt
    navigate('/generator', { state: { prompt } })
  }

  const handleImageClick = (image: any) => {
    // Update views count (in real app, this would be an API call)
    image.views += 1
    setSelectedImage(image)
  }

  const handleLike = (imageId: number, e: React.MouseEvent) => {
    e.stopPropagation()
    // In real app, this would be an API call
    const image = galleryImages.find(img => img.id === imageId)
    if (image) {
      image.likes += 1
    }
  }

  const handleShare = async (image: any, e: React.MouseEvent) => {
    e.stopPropagation()
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Amazing AI Art',
          text: image.prompt,
          url: window.location.href
        })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`Check out this amazing AI art: "${image.prompt}" - ${window.location.href}`)
    }
  }

  const handleDownload = (image: any, e: React.MouseEvent) => {
    e.stopPropagation()
    // Create download link
    const link = document.createElement('a')
    link.href = image.src
    link.download = `ai-art-${image.id}.jpg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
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
            Community <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Gallery</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover amazing artwork created by our community of artists and creators. 
            Get inspired and see what's possible with AI-generated art.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {filters.map((filterOption) => (
            <button
              key={filterOption.id}
              onClick={() => setFilter(filterOption.id)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                filter === filterOption.id
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                  : 'bg-gray-800/50 border border-gray-700 text-gray-300 hover:border-blue-500/30 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              {filterOption.name}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group cursor-pointer"
                onClick={() => handleImageClick(image)}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                <div className="relative bg-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-2xl overflow-hidden group-hover:border-blue-500/30 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-blue-500/10">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={image.src} 
                      alt={image.prompt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center">
                        <Eye className="w-8 h-8 text-white mx-auto mb-2" />
                        <p className="text-white font-medium">View Details</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-4 h-4 text-blue-400" />
                      <span className="text-gray-300 text-sm">{image.user}</span>
                    </div>
                    <p className="text-gray-400 text-sm line-clamp-2 mb-3">{image.prompt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={(e) => handleLike(image.id, e)}
                          className="flex items-center gap-1 hover:text-red-400 transition-colors"
                        >
                          <Heart className="w-4 h-4 text-red-400" />
                          <span className="text-gray-400 text-sm">{image.likes}</span>
                        </button>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4 text-blue-400" />
                          <span className="text-gray-400 text-sm">{image.views}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={(e) => handleShare(image, e)}
                          className="p-2 bg-gray-800/60 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700/60 transition-colors"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={(e) => handleDownload(image, e)}
                          className="p-2 bg-gray-800/60 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700/60 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What Our <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Community</span> Says
            </h2>
            <p className="text-lg text-gray-300">Real feedback from artists and creators</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur-xl" />
                <div className="relative bg-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="text-white font-semibold">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 leading-relaxed">{testimonial.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-gray-800/80 rounded-xl text-white hover:bg-gray-700/80 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="aspect-square">
                  <img 
                    src={selectedImage.src} 
                    alt={selectedImage.prompt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <User className="w-5 h-5 text-blue-400" />
                    <span className="text-white font-medium">{selectedImage.user}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">Prompt</h3>
                  <p className="text-gray-300 leading-relaxed mb-6 bg-gray-800/50 p-4 rounded-xl border border-gray-700/50">
                    {selectedImage.prompt}
                  </p>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-6">
                      <button
                        onClick={(e) => handleLike(selectedImage.id, e)}
                        className="flex items-center gap-2 hover:text-red-400 transition-colors"
                      >
                        <Heart className="w-5 h-5 text-red-400" />
                        <span className="text-white">{selectedImage.likes}</span>
                      </button>
                      <div className="flex items-center gap-2">
                        <Eye className="w-5 h-5 text-blue-400" />
                        <span className="text-white">{selectedImage.views}</span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={(e) => handleShare(selectedImage, e)}
                        className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-xl text-blue-400 hover:bg-blue-500/30 transition-colors"
                      >
                        <Share2 className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={(e) => handleDownload(selectedImage, e)}
                        className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-xl text-blue-400 hover:bg-blue-500/30 transition-colors"
                      >
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleUsePrompt(selectedImage.prompt)}
                    className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    Use This Prompt
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery
