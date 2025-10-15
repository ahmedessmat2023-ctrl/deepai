import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {Type, Settings, Copy, Share2, History, Shuffle, Zap, Crown, Lock, FileText, MessageSquare, BookOpen, PenTool} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import SettingsModal from '../components/SettingsModal';

const TextGenerator = () => {
  const { user, isAuthenticated, userRole } = useAuth();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedModel, setSelectedModel] = useState('openai');
  const [maxTokens, setMaxTokens] = useState(500);
  const [temperature, setTemperature] = useState(1.0); // Keep at 1.0 but don't send to API
  const [generatedText, setGeneratedText] = useState<string>('');
  const [generationHistory, setGenerationHistory] = useState<Array<{prompt: string, response: string, timestamp: number}>>([]);
  const [showSettings, setShowSettings] = useState(false);

  // Check if user is admin
  const isAdmin = isAuthenticated && userRole === 'ADMIN';

  // Load user's generation history on login
  useEffect(() => {
    if (isAuthenticated && user) {
      const savedHistory = localStorage.getItem(`text_history_${user.userId}`);
      if (savedHistory) {
        setGenerationHistory(JSON.parse(savedHistory));
      }
    }
  }, [isAuthenticated, user]);

  // Save generation history when it changes
  useEffect(() => {
    if (isAuthenticated && user && generationHistory.length > 0) {
      localStorage.setItem(`text_history_${user.userId}`, JSON.stringify(generationHistory));
    }
  }, [generationHistory, isAuthenticated, user]);

  const textModels = [
    {
      id: 'openai',
      name: 'OpenAI GPT',
      description: 'Advanced conversational AI',
      premium: false
    },
    {
      id: 'claude',
      name: 'Anthropic Claude',
      description: 'Helpful, harmless, and honest AI',
      premium: true
    },
    {
      id: 'mistral',
      name: 'Mistral AI',
      description: 'Fast and efficient language model',
      premium: true
    },
    {
      id: 'llama',
      name: 'Meta LLaMA',
      description: 'Open-source language model',
      premium: false
    }
  ];

  const promptTemplates = [
    {
      category: 'Creative Writing',
      icon: PenTool,
      prompts: [
        "Write a short story about a time traveler who discovers their actions are creating paradoxes",
        "Create a poem about the beauty of artificial intelligence and human creativity working together",
        "Describe a futuristic city where nature and technology have perfectly merged"
      ]
    },
    {
      category: 'Business & Professional',
      icon: FileText,
      prompts: [
        "Write a professional email explaining a project delay and proposing solutions",
        "Create a compelling product description for an innovative AI-powered tool",
        "Draft a brief executive summary for a new sustainable technology initiative"
      ]
    },
    {
      category: 'Educational',
      icon: BookOpen,
      prompts: [
        "Explain quantum computing in simple terms for a high school student",
        "Create a step-by-step guide for learning a new programming language",
        "Write an engaging introduction to the history of artificial intelligence"
      ]
    },
    {
      category: 'Conversational',
      icon: MessageSquare,
      prompts: [
        "Have a philosophical discussion about the nature of consciousness and AI",
        "Explain the pros and cons of remote work in the modern workplace",
        "Discuss the impact of social media on human relationships and communication"
      ]
    }
  ];

  // Check if user can access premium features
  const canAccessPremium = isAuthenticated && (userRole === 'ADMIN' || userRole === 'USER');

  // Load API settings from localStorage
  const getTextApiSettings = () => {
    const savedSettings = localStorage.getItem('deepdown_settings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      return {
        textApiUrl: settings.textApiUrl || 'https://text.pollinations.ai/',
        textApiKey: settings.textApiKey || '',
        defaultTextModel: settings.defaultTextModel || 'openai',
        maxTokens: settings.maxTokens || 500,
        temperature: 1.0 // Always use 1.0 for API
      };
    }
    return {
      textApiUrl: 'https://text.pollinations.ai/',
      textApiKey: '',
      defaultTextModel: 'openai',
      maxTokens: 500,
      temperature: 1.0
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

  // Generate text using Pollinations API - COMPLETELY FIXED VERSION
  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    // Check if model requires authentication
    const selectedModelData = textModels.find((model) => model.id === selectedModel);
    if (selectedModelData?.premium && !canAccessPremium) {
      toast.error('Please sign in to access premium models');
      return;
    }

    // Limit generations for non-authenticated users
    if (!isAuthenticated && generationHistory.length >= 5) {
      toast.error('Sign in to generate unlimited text');
      return;
    }

    setIsGenerating(true);

    try {
      const apiSettings = getTextApiSettings();
      
      const requestUrl = `${apiSettings.textApiUrl.replace(/\/$/, '')}`;
      
      // Build request body - NEVER include temperature parameter
      const requestBody: any = {
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        model: selectedModel
      };

      // Only include max_tokens if it's different from default
      if (maxTokens && maxTokens !== 500) {
        requestBody.max_tokens = maxTokens;
      }

      // CRITICAL FIX: Never include temperature parameter at all
      // The Azure OpenAI backend only supports temperature = 1 and throws errors for any other value

      console.log('Making request to:', requestUrl);
      console.log('Request body:', requestBody);

      // Make API request to Pollinations
      const response = await fetch(requestUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...(apiSettings.textApiKey && { 'Authorization': `Bearer ${apiSettings.textApiKey}` })
        },
        body: JSON.stringify(requestBody)
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        
        // Parse error for better user feedback
        try {
          const errorData = JSON.parse(errorText);
          if (errorData.details?.error?.message) {
            throw new Error(errorData.details.error.message);
          }
        } catch (parseError) {
          // If we can't parse the error, use the raw text
        }
        
        throw new Error(`API request failed: ${response.status} - ${errorText}`);
      }

      const responseText = await response.text();
      console.log('Raw response:', responseText);

      let generatedResponse;
      
      try {
        // Try to parse as JSON first
        const data = JSON.parse(responseText);
        generatedResponse = data.choices?.[0]?.message?.content || 
                          data.response || 
                          data.text || 
                          data.content ||
                          responseText;
      } catch (parseError) {
        // If not JSON, use the raw text
        generatedResponse = responseText;
      }

      if (!generatedResponse || generatedResponse.trim() === '') {
        throw new Error('Empty response from API');
      }

      setGeneratedText(generatedResponse);

      // Add to history
      const newEntry = {
        prompt,
        response: generatedResponse,
        timestamp: Date.now()
      };
      setGenerationHistory((prev) => [newEntry, ...prev.slice(0, 19)]); // Keep last 20 entries

      toast.success('Text generated successfully with Deep Down AI!');

    } catch (error) {
      console.error('Generation error:', error);
      
      // Provide more specific error messages
      if (error instanceof TypeError && error.message.includes('fetch')) {
        toast.error('Network error: Please check your internet connection');
      } else if (error.message.includes('401')) {
        toast.error('Authentication failed: Check your API key');
      } else if (error.message.includes('429')) {
        toast.error('Rate limit exceeded: Please try again later');
      } else if (error.message.includes('500')) {
        toast.error('Server error: The API service is temporarily unavailable');
      } else if (error.message.includes('temperature')) {
        toast.error('Temperature parameter not supported by this model');
      } else {
        toast.error(`Generation failed: ${error.message}`);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyText = () => {
    if (generatedText) {
      navigator.clipboard.writeText(generatedText);
      toast.success('Text copied to clipboard!');
    }
  };

  const handleShareText = async () => {
    if (generatedText && navigator.share) {
      try {
        await navigator.share({
          title: 'Deep Down AI Generated Text',
          text: `Prompt: ${prompt}\n\nResponse: ${generatedText}`
        });
      } catch (error) {
        // Fallback to copying
        navigator.clipboard.writeText(`Prompt: ${prompt}\n\nResponse: ${generatedText}`);
        toast.success('Text copied to clipboard!');
      }
    } else if (generatedText) {
      navigator.clipboard.writeText(`Prompt: ${prompt}\n\nResponse: ${generatedText}`);
      toast.success('Text copied to clipboard!');
    }
  };

  const handlePromptSelect = (promptText: string) => {
    setPrompt(promptText);
    toast.success('Prompt loaded!');
  };

  const handleModelSelect = (modelId: string) => {
    const model = textModels.find(m => m.id === modelId);
    if (model?.premium && !canAccessPremium) {
      toast.error('Sign in to access premium models');
      return;
    }
    setSelectedModel(modelId);
  };

  const handleHistorySelect = (entry: {prompt: string, response: string}) => {
    setPrompt(entry.prompt);
    setGeneratedText(entry.response);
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
          <div className="flex items-center justify-center gap-4 mb-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              AI <span className="bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] bg-clip-text text-transparent">Text Generator</span>
            </h1>
            {/* Admin-only settings button */}
            {isAdmin && (
              <button
                onClick={handleSettingsClick}
                className="p-3 bg-black/40 backdrop-blur-xl border border-white/20 rounded-xl text-white/80 hover:text-white hover:border-[#7DBFFF]/50 transition-all group relative"
                title="Admin Settings"
              >
                <Settings className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
                <div className="absolute -top-2 -right-2 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              </button>
            )}
          </div>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Generate compelling text with Deep Down AI by Essmats.
            {isAuthenticated ? (
              <span className="block text-[#7DBFFF] mt-2">
                Welcome back, {user?.userName}! 
                {isAdmin && <span className="text-yellow-400 ml-2">[Admin Access]</span>}
                {!isAdmin && " Unlimited generations available."}
              </span>
            ) : (
              <span className="block text-white/60 mt-2">Sign in for unlimited generations and premium models.</span>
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
              <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/10 to-[#7DBFFF]/10 rounded-2xl blur-xl" />
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Type className="w-5 h-5 text-[#7DBFFF]" />
                  Text Prompt
                  {!isAuthenticated && (
                    <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-full">
                      {5 - generationHistory.length} free left
                    </span>
                  )}
                </h3>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ask me anything or describe what you want me to write..."
                  className="w-full h-32 bg-black/20 border border-white/10 rounded-xl p-4 text-white placeholder-white/50 resize-none focus:outline-none focus:border-[#7DBFFF]/50"
                />

                <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] font-semibold rounded-xl hover:shadow-lg hover:shadow-[#7DBFFF]/25 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 text-white"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Type className="w-5 h-5" />
                      Generate Text
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Model Selection */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/10 to-[#7DBFFF]/10 rounded-2xl blur-xl" />
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">AI Models</h3>
                <div className="space-y-3">
                  {textModels.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => handleModelSelect(model.id)}
                      className={`w-full p-4 rounded-xl transition-all duration-300 text-left ${
                        selectedModel === model.id
                          ? 'bg-gradient-to-r from-[#923FFF]/20 to-[#7DBFFF]/20 border border-[#7DBFFF]/50'
                          : 'bg-black/20 border border-white/10 hover:bg-white/5 hover:border-[#7DBFFF]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-white font-medium">{model.name}</span>
                            {model.premium && <Crown className="w-4 h-4 text-yellow-400" />}
                          </div>
                          <p className="text-white/60 text-sm">{model.description}</p>
                        </div>
                        {model.premium && !canAccessPremium && (
                          <Lock className="w-4 h-4 text-white/50" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Generation Settings */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/10 to-[#7DBFFF]/10 rounded-2xl blur-xl" />
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-[#7DBFFF]" />
                  Generation Settings
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/80 text-sm mb-2">Max Tokens: {maxTokens}</label>
                    <input
                      type="range"
                      min="50"
                      max="2000"
                      value={maxTokens}
                      onChange={(e) => setMaxTokens(Number(e.target.value))}
                      className="w-full h-2 bg-black/20 rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm mb-2">
                      Temperature: {temperature}
                      <span className="text-yellow-400 text-xs ml-2">(Display only - API uses default)</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="2"
                      step="0.1"
                      value={temperature}
                      onChange={(e) => setTemperature(Number(e.target.value))}
                      className="w-full h-2 bg-black/20 rounded-lg appearance-none cursor-pointer slider opacity-50"
                      disabled
                    />
                    <div className="flex justify-between text-xs text-white/50 mt-1">
                      <span>Focused</span>
                      <span>Default (1.0)</span>
                      <span>Creative</span>
                    </div>
                    <div className="bg-yellow-400/10 border border-yellow-400/20 rounded-lg p-3 mt-3">
                      <p className="text-yellow-400/90 text-xs">
                        <Lock className="w-3 h-3 inline mr-1" />
                        Temperature is locked to 1.0 (default) by the API provider. This setting is for display only.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Main Generation Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Generated Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/10 to-[#7DBFFF]/10 rounded-2xl blur-xl" />
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Generated Text</h3>
                  {generatedText && (
                    <div className="flex gap-2">
                      <button
                        onClick={handleCopyText}
                        className="p-2 bg-[#7DBFFF]/20 border border-[#7DBFFF]/30 rounded-lg text-[#7DBFFF] hover:bg-[#7DBFFF]/30 transition-colors"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleShareText}
                        className="p-2 bg-[#7DBFFF]/20 border border-[#7DBFFF]/30 rounded-lg text-[#7DBFFF] hover:bg-[#7DBFFF]/30 transition-colors"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="min-h-[400px] bg-gradient-to-br from-[#923FFF]/10 via-[#583FFF]/10 to-[#7DBFFF]/10 rounded-xl p-6">
                  {isGenerating ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <div className="w-16 h-16 border-4 border-[#7DBFFF]/30 border-t-[#7DBFFF] rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-white/80">Deep Down AI is crafting your text...</p>
                        <p className="text-white/60 text-sm mt-2">Powered by Essmats Technology</p>
                      </div>
                    </div>
                  ) : generatedText ? (
                    <div className="prose prose-invert max-w-none">
                      <pre className="whitespace-pre-wrap text-white/90 font-sans leading-relaxed">
                        {generatedText}
                      </pre>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <Type className="w-16 h-16 text-[#7DBFFF]/50 mx-auto mb-4" />
                        <p className="text-white/60">Your generated text will appear here</p>
                        <p className="text-white/40 text-sm mt-2">Powered by Deep Down AI</p>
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
                <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/10 to-[#7DBFFF]/10 rounded-2xl blur-xl" />
                <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <History className="w-5 h-5 text-[#7DBFFF]" />
                    {isAuthenticated ? 'Your Generation History' : 'Recent Generations'}
                  </h3>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {generationHistory.slice(0, 10).map((entry, index) => (
                      <button
                        key={index}
                        onClick={() => handleHistorySelect(entry)}
                        className="w-full p-3 bg-black/20 border border-white/10 rounded-lg text-left hover:bg-white/5 hover:border-[#7DBFFF]/30 transition-all"
                      >
                        <p className="text-white/80 text-sm truncate mb-1">{entry.prompt}</p>
                        <p className="text-white/50 text-xs">
                          {new Date(entry.timestamp).toLocaleString()}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Prompt Templates */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#923FFF]/10 to-[#7DBFFF]/10 rounded-2xl blur-xl" />
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Prompt Templates</h3>
                <div className="space-y-6">
                  {promptTemplates.map((category) => {
                    const Icon = category.icon;
                    return (
                      <div key={category.category}>
                        <h4 className="text-white/80 font-medium mb-3 flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[#7DBFFF]" />
                          {category.category}
                        </h4>
                        <div className="space-y-2">
                          {category.prompts.map((prompt, index) => (
                            <button
                              key={index}
                              onClick={() => handlePromptSelect(prompt)}
                              className="w-full p-3 bg-black/20 border border-white/10 rounded-lg text-left text-white/80 hover:bg-white/5 hover:border-[#7DBFFF]/30 transition-all duration-300 group/prompt"
                            >
                              <div className="flex items-start gap-3">
                                <Copy className="w-4 h-4 text-[#7DBFFF] mt-0.5 group-hover/prompt:scale-110 transition-transform" />
                                <span className="text-sm leading-relaxed">{prompt}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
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

export default TextGenerator;
