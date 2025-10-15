
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {Wand2, Settings, Download, Share2, History, Shuffle, Copy, Lock, Crown, Zap, Sparkles, Image as ImageIcon, Palette, Sliders} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import SettingsModal from '../components/SettingsModal';

const Generator = () => {
  const { user, isAuthenticated, userRole } = useAuth();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('photorealistic');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [resolution, setResolution] = useState('1024x1024');
  const [steps, setSteps] = useState(30);
  const [guidance, setGuidance] = useState(7.5);
  const [seed, setSeed] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generationHistory, setGenerationHistory] = useState<string[]>([]);
  const [showSettings, setShowSettings] = useState(false);

  // Load user's generation history on login
  useEffect(() => {
    if (isAuthenticated && user) {
      const savedHistory = localStorage.getItem(`generation_history_${user.userId}`);
      if (savedHistory) {
        setGenerationHistory(JSON.parse(savedHistory));
      }
    }
  }, [isAuthenticated, user]);

  // Save generation history when it changes
  useEffect(() => {
    if (isAuthenticated && user && generationHistory.length > 0) {
      localStorage.setItem(`generation_history_${user.userId}`, JSON.stringify(generationHistory));
    }
  }, [generationHistory, isAuthenticated, user]);

  const stylePresets = [
    {
      id: 'photorealistic',
      name: 'Photorealistic',
      preview: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      suffix: ', photorealistic, 8k, high detail, professional photography',
      premium: false,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'painterly',
      name: 'Painterly',
      preview: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=400',
      suffix: ', oil painting, artistic, painterly style, brush strokes',
      premium: false,
      gradient: 'from-orange-500 to-red-500'
    },
    {
      id: 'anime',
      name: 'Anime',
      preview: 'https://images.pexels.com/photos/8923670/pexels-photo-8923670.jpeg?auto=compress&cs=tinysrgb&w=400',
      suffix: ', anime style, manga, cel shading, vibrant colors',
      premium: true,
      gradient: 'from-pink-500 to-purple-500'
    },
    {
      id: '3d',
      name: '3D Render',
      preview: 'https://images.pexels.com/photos/7135057/pexels-photo-7135057.jpeg?auto=compress&cs=tinysrgb&w=400',
      suffix: ', 3d render, octane render, unreal engine, high detail',
      premium: true,
      gradient: 'from-green-500 to-teal-500'
    },
    {
      id: 'wabi-sabi',
      name: 'Wabi-Sabi',
      preview: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=400',
      suffix: ', wabi-sabi aesthetic, minimalist, natural, imperfect beauty',
      premium: true,
      gradient: 'from-gray-500 to-slate-500'
    },
    {
      id: 'cyberpunk',
      name: 'Cyberpunk',
      preview: 'https://images.pexels.com/photos/2159065/pexels-photo-2159065.jpeg?auto=compress&cs=tinysrgb&w=400',
      suffix: ', cyberpunk, neon lights, futuristic, sci-fi, high tech',
      premium: true,
      gradient: 'from-purple-500 to-indigo-500'
    }
  ];

  const starterPrompts = [
    "A close-up portrait of a young woman with sunlit skin, shallow depth of field, cinematic backlight, golden hour, 85mm lens",
    "An aged tea house beside a mossy stone path at dawn, mist rolling, muted palette, textured brush strokes",
    "A neon-lit cyberpunk market at night, bustling crowd, volumetric fog, reflective wet pavement, high detail",
    "A majestic dragon soaring through clouds above mountain peaks, fantasy art style, dramatic lighting",
    "Modern minimalist living room with floor-to-ceiling windows, natural light, Scandinavian design"
  ];

  // Check if user can access premium features
  const canAccessPremium = isAuthenticated && (userRole === 'ADMIN' || userRole === 'USER');

  // Check if user is admin (only admins can access settings)
  const isAdmin = isAuthenticated && userRole === 'ADMIN';

  // Get dimensions from resolution
  const getDimensions = () => {
    const [width, height] = resolution.split('x').map(Number);
    return { width, height };
  };

  // Load API settings from localStorage
  const getApiSettings = () => {
    const savedSettings = localStorage.getItem('deepdown_settings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      return {
        primaryApiUrl: settings.primaryApiUrl || 'https://image.pollinations.ai/prompt/',
        fallbackApiUrl: settings.fallbackApiUrl || 'https://api.openai.com/v1/images/generations',
        defaultModel: settings.defaultModel || 'flux',
        maxRetries: settings.maxRetries || 3,
        timeout: settings.timeout || 30
      };
    }
    return {
      primaryApiUrl: 'https://image.pollinations.ai/prompt/',
      fallbackApiUrl: 'https://api.openai.com/v1/images/generations',
      defaultModel: 'flux',
      maxRetries: 3,
      timeout: 30
    };
  };

  // Handle settings button click with admin check
  const handleSettingsClick = () => {
    if (!isAdmin) {
      toast.error('Access denied: Admin privileges required');
      return;
    }
    setShowSettings(true);
  };

  // Generate image using configured API
  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    // Check if style requires authentication
    const selectedStyleData = stylePresets.find((style) => style.id === selectedStyle);
    if (selectedStyleData?.premium && !canAccessPremium) {
      toast.error('Please sign in to access premium styles');
      return;
    }

    // Limit generations for non-authenticated users
    if (!isAuthenticated && generationHistory.length >= 3) {
      toast.error('Sign in to generate unlimited images');
      return;
    }

    setIsGenerating(true);

    try {
      const apiSettings = getApiSettings();
      
      // Get style suffix
      const stylePrompt = prompt + (selectedStyleData?.suffix || '');

      // Generate random seed if not provided
      const finalSeed = seed || Math.floor(Math.random() * 1000000).toString();
      setSeed(finalSeed);

      // Get dimensions
      const { width, height } = getDimensions();

      // Encode prompt for URL
      const encodedPrompt = encodeURIComponent(stylePrompt);

      // Build API URL with configured settings
      const apiUrl = `${apiSettings.primaryApiUrl}${encodedPrompt}?width=${width}&height=${height}&seed=${finalSeed}&model=${apiSettings.defaultModel}`;

      // Add loading delay for better UX
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Set the generated image
      setGeneratedImage(apiUrl);

      // Add to history
      setGenerationHistory((prev) => [apiUrl, ...prev.slice(0, 9)]); // Keep last 10 images

      toast.success('Image generated successfully with Deep Down AI!');

    } catch (error) {
      console.error('Generation error:', error);
      toast.error('Failed to generate image. Check your API settings.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRandomSeed = () => {
    setSeed(Math.floor(Math.random() * 1000000).toString());
  };

  const handleCopyPrompt = (promptText: string) => {
    setPrompt(promptText);
    toast.success('Prompt copied!');
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `deepdown-ai-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success('Image downloaded!');
    }
  };

  const handleShare = async () => {
    if (generatedImage && navigator.share) {
      try {
        await navigator.share({
          title: 'Deep Down AI Generated Image',
          text: `Check out this AI generated image: ${prompt}`,
          url: generatedImage
        });
      } catch (error) {
        // Fallback to copying URL
        navigator.clipboard.writeText(generatedImage);
        toast.success('Image URL copied to clipboard!');
      }
    } else if (generatedImage) {
      navigator.clipboard.writeText(generatedImage);
      toast.success('Image URL copied to clipboard!');
    }
  };

  const handleStyleSelect = (styleId: string) => {
    const style = stylePresets.find(s => s.id === styleId);
    if (style?.premium && !canAccessPremium) {
      toast.error('Sign in to access premium styles');
      return;
    }
    setSelectedStyle(styleId);
  };

  return (
    <div className="pt-20 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-16 h-16 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl"
            >
              <Wand2 className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              AI <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Generator</span>
            </h1>
            {/* Admin-only settings button */}
            {isAdmin && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSettingsClick}
                className="relative p-3 glass-effect rounded-xl text-slate-300 hover:text-white hover:border-purple-400/50 transition-all group"
                title="Admin Settings"
              >
                <Settings className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              </motion.button>
            )}
          </div>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Create stunning artwork with Deep Down AI by Essmats. 
            {isAuthenticated ? (
              <span className="block text-purple-400 mt-2">
                Welcome back, {user?.userName}! 
                {isAdmin && <span className="text-yellow-400 ml-2">[Admin Access]</span>}
                {!isAdmin && " Unlimited generations available."}
              </span>
            ) : (
              <span className="block text-slate-400 mt-2">Sign in for unlimited generations and premium styles.</span>
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Controls Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* Prompt Input */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur-xl" />
              <div className="relative glass-effect rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  Creative Prompt
                  {!isAuthenticated && (
                    <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-full">
                      {3 - generationHistory.length} free left
                    </span>
                  )}
                </h3>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your vision in vivid detail..."
                  className="w-full h-32 bg-slate-800/50 border border-slate-600/50 rounded-xl p-4 text-white placeholder-slate-400 resize-none focus:outline-none focus:border-purple-400/50 focus:bg-slate-800/70 transition-all"
                />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 font-semibold rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 text-white"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Generating Magic...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      Generate with Deep Down AI
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Style Presets */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur-xl" />
              <div className="relative glass-effect rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-purple-400" />
                  Style Presets
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {stylePresets.map((style) => (
                    <motion.button
                      key={style.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleStyleSelect(style.id)}
                      className={`relative group/style overflow-hidden rounded-xl transition-all duration-300 ${
                        selectedStyle === style.id
                          ? 'ring-2 ring-purple-400 ring-offset-2 ring-offset-slate-900'
                          : 'hover:scale-105'
                      }`}
                    >
                      <img
                        src={style.preview}
                        alt={style.name}
                        className="w-full h-20 object-cover"
                      />

                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <span className="text-white text-sm font-medium">{style.name}</span>
                            {style.premium && (
                              <Crown className="w-3 h-3 text-yellow-400" />
                            )}
                          </div>
                          {style.premium && !canAccessPremium && (
                            <Lock className="w-3 h-3 text-white/50 mx-auto" />
                          )}
                        </div>
                      </div>

                      {selectedStyle === style.id && (
                        <div className={`absolute inset-0 bg-gradient-to-br ${style.gradient} opacity-20`} />
                      )}

                      {style.premium && !canAccessPremium && (
                        <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                          <Lock className="w-4 h-4 text-white/50" />
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Advanced Settings */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur-xl" />
              <div className="relative glass-effect rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-purple-400" />
                  Generation Settings
                </h3>
                
                <div className="space-y-4">
                  {/* Aspect Ratio */}
                  <div>
                    <label className="block text-slate-300 text-sm mb-2 font-medium">Aspect Ratio</label>
                    <select
                      value={aspectRatio}
                      onChange={(e) => {
                        setAspectRatio(e.target.value);
                        // Update resolution based on aspect ratio
                        switch (e.target.value) {
                          case '1:1': setResolution('1024x1024'); break;
                          case '16:9': setResolution('1024x576'); break;
                          case '9:16': setResolution('576x1024'); break;
                          case '4:3': setResolution('1024x768'); break;
                        }
                      }}
                      className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg p-3 text-white focus:outline-none focus:border-purple-400/50 transition-all"
                    >
                      <option value="1:1">Square (1:1)</option>
                      <option value="16:9">Landscape (16:9)</option>
                      <option value="9:16">Portrait (9:16)</option>
                      <option value="4:3">Classic (4:3)</option>
                    </select>
                  </div>

                  {/* Resolution */}
                  <div>
                    <label className="block text-slate-300 text-sm mb-2 font-medium">Resolution</label>
                    <select
                      value={resolution}
                      onChange={(e) => setResolution(e.target.value)}
                      className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg p-3 text-white focus:outline-none focus:border-purple-400/50 transition-all"
                    >
                      <option value="512x512">512×512</option>
                      <option value="1024x1024">1024×1024</option>
                      <option value="1024x576">1024×576</option>
                      <option value="576x1024">576×1024</option>
                      <option value="1024x768">1024×768</option>
                    </select>
                  </div>

                  {/* Seed */}
                  <div>
                    <label className="block text-slate-300 text-sm mb-2 font-medium">Seed</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={seed}
                        onChange={(e) => setSeed(e.target.value)}
                        placeholder="Random"
                        className="flex-1 bg-slate-800/50 border border-slate-600/50 rounded-lg p-3 text-white focus:outline-none focus:border-purple-400/50 transition-all"
                      />
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleRandomSeed}
                        className="px-3 py-3 bg-purple-500/20 border border-purple-400/30 rounded-lg text-purple-400 hover:bg-purple-500/30 transition-colors"
                      >
                        <Shuffle className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Main Generation Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Generated Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur-xl" />
              <div className="relative glass-effect rounded-2xl p-6">
                <div className="aspect-square bg-gradient-to-br from-slate-800/50 via-slate-700/50 to-slate-800/50 rounded-xl overflow-hidden relative">
                  {isGenerating ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="w-16 h-16 border-4 border-purple-400/30 border-t-purple-400 rounded-full mx-auto mb-4"
                        />
                        <p className="text-white/80 text-lg font-medium">Deep Down AI is creating your masterpiece...</p>
                        <p className="text-slate-400 text-sm mt-2">Powered by Essmats Technology</p>
                        <div className="w-64 bg-slate-700/50 rounded-full h-2 mt-4 overflow-hidden">
                          <motion.div 
                            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-2 rounded-full"
                            animate={{ width: ['0%', '100%'] }}
                            transition={{ duration: 3, repeat: Infinity }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : generatedImage ? (
                    <div className="relative w-full h-full group">
                      <img
                        src={generatedImage}
                        alt="Generated artwork"
                        className="w-full h-full object-cover rounded-lg"
                        onError={(e) => {
                          console.error('Image load error:', e);
                          toast.error('Failed to load generated image');
                        }}
                      />

                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 rounded-lg">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={handleDownload}
                          className="p-4 bg-slate-800/80 backdrop-blur-sm rounded-xl text-white hover:bg-slate-700/80 transition-colors shadow-lg"
                        >
                          <Download className="w-6 h-6" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={handleShare}
                          className="p-4 bg-slate-800/80 backdrop-blur-sm rounded-xl text-white hover:bg-slate-700/80 transition-colors shadow-lg"
                        >
                          <Share2 className="w-6 h-6" />
                        </motion.button>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <ImageIcon className="w-20 h-20 text-purple-400/50 mx-auto mb-4" />
                        </motion.div>
                        <p className="text-slate-400 text-lg">Your generated image will appear here</p>
                        <p className="text-slate-500 text-sm mt-2">Powered by Deep Down AI</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Generation History */}
            {generationHistory.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur-xl" />
                <div className="relative glass-effect rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <History className="w-5 h-5 text-purple-400" />
                    {isAuthenticated ? 'Your Generation History' : 'Recent Generations'}
                  </h3>
                  <div className="grid grid-cols-5 gap-3">
                    {generationHistory.slice(0, 10).map((imageUrl, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setGeneratedImage(imageUrl)}
                        className="aspect-square rounded-lg overflow-hidden hover:ring-2 hover:ring-purple-400 transition-all"
                      >
                        <img
                          src={imageUrl}
                          alt={`Generated ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Starter Prompts */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur-xl" />
              <div className="relative glass-effect rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  Inspiration Prompts
                </h3>
                <div className="space-y-3">
                  {starterPrompts.map((starterPrompt, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleCopyPrompt(starterPrompt)}
                      className="w-full p-4 bg-slate-800/30 border border-slate-600/30 rounded-xl text-left text-slate-300 hover:bg-slate-700/30 hover:border-purple-400/30 hover:text-white transition-all duration-300 group/prompt"
                    >
                      <div className="flex items-start gap-3">
                        <Copy className="w-5 h-5 text-purple-400 mt-0.5 group-hover/prompt:scale-110 transition-transform" />
                        <span className="text-sm leading-relaxed">{starterPrompt}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Admin-Only Settings Modal */}
      {isAdmin && (
        <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
};

export default Generator;
