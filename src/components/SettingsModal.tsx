
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {X, Settings, Save, RotateCcw, Eye, EyeOff, Copy, Check, Zap, Palette, Globe, Code, Database, Cpu, Monitor, Shield, Bell, Download, Upload, Trash2, Plus, Minus, Key, Server, Link, FileJson, Terminal, Webhook, Type, MessageSquare} from 'lucide-react';
import toast from 'react-hot-toast';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ApiEndpoint {
  id: string;
  name: string;
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers: Record<string, string>;
  enabled: boolean;
}

interface McpServer {
  id: string;
  name: string;
  command: string;
  args: string[];
  env: Record<string, string>;
  enabled: boolean;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('general');
  const [showApiKeys, setShowApiKeys] = useState(false);
  const [copied, setCopied] = useState('');

  // General Settings
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');
  const [autoSave, setAutoSave] = useState(true);
  const [notifications, setNotifications] = useState(true);

  // Image API Settings
  const [primaryApiUrl, setPrimaryApiUrl] = useState('https://image.pollinations.ai/prompt/');
  const [fallbackApiUrl, setFallbackApiUrl] = useState('https://api.openai.com/v1/images/generations');
  const [apiKey, setApiKey] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');
  const [stabilityKey, setStabilityKey] = useState('');
  const [midJourneyKey, setMidJourneyKey] = useState('');
  const [customHeaders, setCustomHeaders] = useState('{"Authorization": "Bearer YOUR_TOKEN"}');

  // Text API Settings
  const [textApiUrl, setTextApiUrl] = useState('https://text.pollinations.ai/');
  const [textApiKey, setTextApiKey] = useState('');
  const [defaultTextModel, setDefaultTextModel] = useState('openai');
  const [maxTokens, setMaxTokens] = useState(500);
  const [temperature, setTemperature] = useState(0.7);

  // Generation Settings
  const [defaultModel, setDefaultModel] = useState('flux');
  const [maxRetries, setMaxRetries] = useState(3);
  const [timeout, setTimeout] = useState(30);
  const [batchSize, setBatchSize] = useState(1);
  const [qualityPreset, setQualityPreset] = useState('high');

  // Custom API Endpoints
  const [customEndpoints, setCustomEndpoints] = useState<ApiEndpoint[]>([
    {
      id: '1',
      name: 'Pollinations AI',
      url: 'https://image.pollinations.ai/prompt/',
      method: 'GET',
      headers: {},
      enabled: true
    }
  ]);

  // MCP Servers
  const [mcpServers, setMcpServers] = useState<McpServer[]>([
    {
      id: '1',
      name: 'Local Image Generator',
      command: 'npx',
      args: ['@modelcontextprotocol/server-everything'],
      env: { PORT: '3001' },
      enabled: false
    }
  ]);

  // Advanced Settings
  const [enableCache, setEnableCache] = useState(true);
  const [cacheSize, setCacheSize] = useState(100);
  const [enableMetrics, setEnableMetrics] = useState(false);
  const [debugMode, setDebugMode] = useState(false);

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('deepdown_settings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      // Apply saved settings
      setTheme(settings.theme || 'dark');
      setLanguage(settings.language || 'en');
      setAutoSave(settings.autoSave ?? true);
      setNotifications(settings.notifications ?? true);
      setPrimaryApiUrl(settings.primaryApiUrl || 'https://image.pollinations.ai/prompt/');
      setApiKey(settings.apiKey || '');
      setDefaultModel(settings.defaultModel || 'flux');
      setMaxRetries(settings.maxRetries || 3);
      setTimeout(settings.timeout || 30);
      setEnableCache(settings.enableCache ?? true);
      setCacheSize(settings.cacheSize || 100);
      setCustomEndpoints(settings.customEndpoints || customEndpoints);
      setMcpServers(settings.mcpServers || mcpServers);
      
      // Text API settings
      setTextApiUrl(settings.textApiUrl || 'https://text.pollinations.ai/');
      setTextApiKey(settings.textApiKey || '');
      setDefaultTextModel(settings.defaultTextModel || 'openai');
      setMaxTokens(settings.maxTokens || 500);
      setTemperature(settings.temperature || 0.7);
    }
  }, []);

  const saveSettings = () => {
    const settings = {
      theme,
      language,
      autoSave,
      notifications,
      primaryApiUrl,
      fallbackApiUrl,
      apiKey,
      openaiKey,
      stabilityKey,
      midJourneyKey,
      customHeaders,
      textApiUrl,
      textApiKey,
      defaultTextModel,
      maxTokens,
      temperature,
      defaultModel,
      maxRetries,
      timeout,
      batchSize,
      qualityPreset,
      enableCache,
      cacheSize,
      enableMetrics,
      debugMode,
      customEndpoints,
      mcpServers
    };

    localStorage.setItem('deepdown_settings', JSON.stringify(settings));
    toast.success('Settings saved successfully!');
  };

  const resetSettings = () => {
    localStorage.removeItem('deepdown_settings');
    // Reset to defaults
    setTheme('dark');
    setLanguage('en');
    setAutoSave(true);
    setNotifications(true);
    setPrimaryApiUrl('https://image.pollinations.ai/prompt/');
    setApiKey('');
    setDefaultModel('flux');
    setMaxRetries(3);
    setTimeout(30);
    setEnableCache(true);
    setCacheSize(100);
    setTextApiUrl('https://text.pollinations.ai/');
    setTextApiKey('');
    setDefaultTextModel('openai');
    setMaxTokens(500);
    setTemperature(0.7);
    toast.success('Settings reset to defaults!');
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
    toast.success('Copied to clipboard!');
  };

  const addCustomEndpoint = () => {
    const newEndpoint: ApiEndpoint = {
      id: Date.now().toString(),
      name: 'New API Endpoint',
      url: 'https://api.example.com/',
      method: 'POST',
      headers: {},
      enabled: false
    };
    setCustomEndpoints([...customEndpoints, newEndpoint]);
  };

  const removeCustomEndpoint = (id: string) => {
    setCustomEndpoints(customEndpoints.filter(ep => ep.id !== id));
  };

  const updateCustomEndpoint = (id: string, field: keyof ApiEndpoint, value: any) => {
    setCustomEndpoints(customEndpoints.map(ep => 
      ep.id === id ? { ...ep, [field]: value } : ep
    ));
  };

  const addMcpServer = () => {
    const newServer: McpServer = {
      id: Date.now().toString(),
      name: 'New MCP Server',
      command: 'node',
      args: ['server.js'],
      env: {},
      enabled: false
    };
    setMcpServers([...mcpServers, newServer]);
  };

  const removeMcpServer = (id: string) => {
    setMcpServers(mcpServers.filter(server => server.id !== id));
  };

  const updateMcpServer = (id: string, field: keyof McpServer, value: any) => {
    setMcpServers(mcpServers.map(server => 
      server.id === id ? { ...server, [field]: value } : server
    ));
  };

  const exportSettings = () => {
    const settings = {
      theme, language, autoSave, notifications, primaryApiUrl, fallbackApiUrl,
      defaultModel, maxRetries, timeout, batchSize, qualityPreset,
      enableCache, cacheSize, enableMetrics, debugMode,
      customEndpoints, mcpServers, textApiUrl, textApiKey, defaultTextModel,
      maxTokens, temperature
    };
    const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'deepdown-settings.json';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Settings exported!');
  };

  const importSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const settings = JSON.parse(e.target?.result as string);
          localStorage.setItem('deepdown_settings', JSON.stringify(settings));
          window.location.reload();
        } catch (error) {
          toast.error('Invalid settings file!');
        }
      };
      reader.readAsText(file);
    }
  };

  const tabs = [
    { id: 'general', name: 'General', icon: Settings },
    { id: 'apis', name: 'Image APIs', icon: Globe },
    { id: 'text-apis', name: 'Text APIs', icon: MessageSquare },
    { id: 'generation', name: 'Generation', icon: Zap },
    { id: 'endpoints', name: 'Endpoints', icon: Link },
    { id: 'mcp', name: 'MCP Servers', icon: Server },
    { id: 'advanced', name: 'Advanced', icon: Code }
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-6xl max-h-[90vh] bg-black/90 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Settings className="w-6 h-6 text-[#7DBFFF]" />
              <h2 className="text-2xl font-bold text-white">Deep Down AI Settings</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={exportSettings}
                className="p-2 text-white/60 hover:text-white transition-colors"
                title="Export Settings"
              >
                <Download className="w-5 h-5" />
              </button>
              <label className="p-2 text-white/60 hover:text-white transition-colors cursor-pointer" title="Import Settings">
                <Upload className="w-5 h-5" />
                <input
                  type="file"
                  accept=".json"
                  onChange={importSettings}
                  className="hidden"
                />
              </label>
              <button
                onClick={onClose}
                className="p-2 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex h-[calc(90vh-140px)]">
            {/* Sidebar */}
            <div className="w-64 bg-black/40 border-r border-white/10 p-4">
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-[#923FFF]/20 to-[#7DBFFF]/20 border border-[#7DBFFF]/30 text-[#7DBFFF]'
                          : 'text-white/60 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-6">
                {/* General Settings */}
                {activeTab === 'general' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-white mb-4">General Settings</h3>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white/80 text-sm mb-2">Theme</label>
                        <select
                          value={theme}
                          onChange={(e) => setTheme(e.target.value)}
                          className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                        >
                          <option value="dark">Dark</option>
                          <option value="light">Light</option>
                          <option value="auto">Auto</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-white/80 text-sm mb-2">Language</label>
                        <select
                          value={language}
                          onChange={(e) => setLanguage(e.target.value)}
                          className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                        >
                          <option value="en">English</option>
                          <option value="es">Español</option>
                          <option value="fr">Français</option>
                          <option value="de">Deutsch</option>
                          <option value="ja">日本語</option>
                          <option value="zh">中文</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={autoSave}
                          onChange={(e) => setAutoSave(e.target.checked)}
                          className="w-5 h-5 text-[#7DBFFF] bg-black/20 border-white/10 rounded focus:ring-[#7DBFFF]/50"
                        />
                        <span className="text-white/80">Auto-save generated content</span>
                      </label>

                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={notifications}
                          onChange={(e) => setNotifications(e.target.checked)}
                          className="w-5 h-5 text-[#7DBFFF] bg-black/20 border-white/10 rounded focus:ring-[#7DBFFF]/50"
                        />
                        <span className="text-white/80">Enable notifications</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Image API Settings */}
                {activeTab === 'apis' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-white">Image API Configuration</h3>
                      <button
                        onClick={() => setShowApiKeys(!showApiKeys)}
                        className="flex items-center gap-2 px-3 py-2 bg-[#7DBFFF]/20 border border-[#7DBFFF]/30 rounded-lg text-[#7DBFFF] hover:bg-[#7DBFFF]/30 transition-colors"
                      >
                        {showApiKeys ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        {showApiKeys ? 'Hide' : 'Show'} API Keys
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-white/80 text-sm mb-2">Primary Image API URL</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={primaryApiUrl}
                            onChange={(e) => setPrimaryApiUrl(e.target.value)}
                            className="flex-1 bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                            placeholder="https://image.pollinations.ai/prompt/"
                          />
                          <button
                            onClick={() => copyToClipboard(primaryApiUrl, 'primary')}
                            className="p-3 bg-[#7DBFFF]/20 border border-[#7DBFFF]/30 rounded-lg text-[#7DBFFF] hover:bg-[#7DBFFF]/30 transition-colors"
                          >
                            {copied === 'primary' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-white/80 text-sm mb-2">Fallback Image API URL</label>
                        <input
                          type="text"
                          value={fallbackApiUrl}
                          onChange={(e) => setFallbackApiUrl(e.target.value)}
                          className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                          placeholder="https://api.openai.com/v1/images/generations"
                        />
                      </div>

                      {showApiKeys && (
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-white/80 text-sm mb-2">
                              <Key className="w-4 h-4 inline mr-1" />
                              OpenAI API Key
                            </label>
                            <input
                              type="password"
                              value={openaiKey}
                              onChange={(e) => setOpenaiKey(e.target.value)}
                              className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                              placeholder="sk-..."
                            />
                          </div>

                          <div>
                            <label className="block text-white/80 text-sm mb-2">
                              <Key className="w-4 h-4 inline mr-1" />
                              Stability AI Key
                            </label>
                            <input
                              type="password"
                              value={stabilityKey}
                              onChange={(e) => setStabilityKey(e.target.value)}
                              className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                              placeholder="sk-..."
                            />
                          </div>

                          <div>
                            <label className="block text-white/80 text-sm mb-2">
                              <Key className="w-4 h-4 inline mr-1" />
                              MidJourney Key
                            </label>
                            <input
                              type="password"
                              value={midJourneyKey}
                              onChange={(e) => setMidJourneyKey(e.target.value)}
                              className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                              placeholder="mj-..."
                            />
                          </div>

                          <div>
                            <label className="block text-white/80 text-sm mb-2">
                              <Key className="w-4 h-4 inline mr-1" />
                              Custom API Key
                            </label>
                            <input
                              type="password"
                              value={apiKey}
                              onChange={(e) => setApiKey(e.target.value)}
                              className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                              placeholder="Your API key..."
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-white/80 text-sm mb-2">
                          <FileJson className="w-4 h-4 inline mr-1" />
                          Custom Headers (JSON)
                        </label>
                        <textarea
                          value={customHeaders}
                          onChange={(e) => setCustomHeaders(e.target.value)}
                          className="w-full h-24 bg-black/20 border border-white/10 rounded-lg p-3 text-white font-mono text-sm focus:outline-none focus:border-[#7DBFFF]/50"
                          placeholder='{"Authorization": "Bearer YOUR_TOKEN", "Content-Type": "application/json"}'
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Text API Settings */}
                {activeTab === 'text-apis' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                          <Type className="w-6 h-6 text-[#7DBFFF]" />
                          Text API Configuration
                        </h3>
                        <p className="text-white/60 text-sm mt-1">Configure Pollinations text-to-text API settings</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-white/80 text-sm mb-2">Pollinations Text API URL</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={textApiUrl}
                            onChange={(e) => setTextApiUrl(e.target.value)}
                            className="flex-1 bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                            placeholder="https://text.pollinations.ai/"
                          />
                          <button
                            onClick={() => copyToClipboard(textApiUrl, 'textApi')}
                            className="p-3 bg-[#7DBFFF]/20 border border-[#7DBFFF]/30 rounded-lg text-[#7DBFFF] hover:bg-[#7DBFFF]/30 transition-colors"
                          >
                            {copied === 'textApi' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {showApiKeys && (
                        <div>
                          <label className="block text-white/80 text-sm mb-2">
                            <Key className="w-4 h-4 inline mr-1" />
                            Text API Key (Optional)
                          </label>
                          <input
                            type="password"
                            value={textApiKey}
                            onChange={(e) => setTextApiKey(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                            placeholder="Optional API key for enhanced features"
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-white/80 text-sm mb-2">Default Text Model</label>
                          <select
                            value={defaultTextModel}
                            onChange={(e) => setDefaultTextModel(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                          >
                            <option value="openai">OpenAI GPT</option>
                            <option value="claude">Anthropic Claude</option>
                            <option value="mistral">Mistral AI</option>
                            <option value="llama">Meta LLaMA</option>
                          </select>
                        </div>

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
                      </div>

                      <div>
                        <label className="block text-white/80 text-sm mb-2">Temperature: {temperature}</label>
                        <input
                          type="range"
                          min="0"
                          max="2"
                          step="0.1"
                          value={temperature}
                          onChange={(e) => setTemperature(Number(e.target.value))}
                          className="w-full h-2 bg-black/20 rounded-lg appearance-none cursor-pointer slider"
                        />
                        <div className="flex justify-between text-xs text-white/50 mt-1">
                          <span>Focused (0.0)</span>
                          <span>Balanced (1.0)</span>
                          <span>Creative (2.0)</span>
                        </div>
                      </div>

                      <div className="bg-[#7DBFFF]/10 border border-[#7DBFFF]/20 rounded-lg p-4">
                        <h4 className="text-[#7DBFFF] font-medium mb-2">Text Generation Features</h4>
                        <ul className="text-white/70 text-sm space-y-1">
                          <li>• Multiple AI models (OpenAI, Claude, Mistral, LLaMA)</li>
                          <li>• Adjustable creativity and response length</li>
                          <li>• Generation history and prompt templates</li>
                          <li>• Professional and creative writing assistance</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* Generation Settings */}
                {activeTab === 'generation' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-white mb-4">Generation Parameters</h3>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white/80 text-sm mb-2">Default Image Model</label>
                        <select
                          value={defaultModel}
                          onChange={(e) => setDefaultModel(e.target.value)}
                          className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                        >
                          <option value="flux">Flux</option>
                          <option value="sdxl">SDXL</option>
                          <option value="sd3">Stable Diffusion 3</option>
                          <option value="dalle3">DALL-E 3</option>
                          <option value="midjourney">MidJourney</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-white/80 text-sm mb-2">Quality Preset</label>
                        <select
                          value={qualityPreset}
                          onChange={(e) => setQualityPreset(e.target.value)}
                          className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                        >
                          <option value="draft">Draft</option>
                          <option value="standard">Standard</option>
                          <option value="high">High Quality</option>
                          <option value="ultra">Ultra Quality</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-white/80 text-sm mb-2">Max Retries: {maxRetries}</label>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={maxRetries}
                          onChange={(e) => setMaxRetries(Number(e.target.value))}
                          className="w-full h-2 bg-black/20 rounded-lg appearance-none cursor-pointer slider"
                        />
                      </div>

                      <div>
                        <label className="block text-white/80 text-sm mb-2">Timeout (seconds): {timeout}</label>
                        <input
                          type="range"
                          min="10"
                          max="120"
                          value={timeout}
                          onChange={(e) => setTimeout(Number(e.target.value))}
                          className="w-full h-2 bg-black/20 rounded-lg appearance-none cursor-pointer slider"
                        />
                      </div>

                      <div>
                        <label className="block text-white/80 text-sm mb-2">Batch Size: {batchSize}</label>
                        <input
                          type="range"
                          min="1"
                          max="8"
                          value={batchSize}
                          onChange={(e) => setBatchSize(Number(e.target.value))}
                          className="w-full h-2 bg-black/20 rounded-lg appearance-none cursor-pointer slider"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Custom Endpoints */}
                {activeTab === 'endpoints' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-white">Custom API Endpoints</h3>
                      <button
                        onClick={addCustomEndpoint}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] rounded-lg text-white font-medium hover:shadow-lg hover:shadow-[#7DBFFF]/25 transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        Add Endpoint
                      </button>
                    </div>

                    <div className="space-y-4">
                      {customEndpoints.map((endpoint) => (
                        <div key={endpoint.id} className="bg-black/40 border border-white/10 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={endpoint.enabled}
                                onChange={(e) => updateCustomEndpoint(endpoint.id, 'enabled', e.target.checked)}
                                className="w-5 h-5 text-[#7DBFFF] bg-black/20 border-white/10 rounded focus:ring-[#7DBFFF]/50"
                              />
                              <input
                                type="text"
                                value={endpoint.name}
                                onChange={(e) => updateCustomEndpoint(endpoint.id, 'name', e.target.value)}
                                className="bg-transparent text-white font-medium focus:outline-none focus:bg-black/20 rounded px-2 py-1"
                              />
                            </div>
                            <button
                              onClick={() => removeCustomEndpoint(endpoint.id)}
                              className="p-2 text-red-400 hover:text-red-300 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-4 gap-4">
                            <div className="col-span-2">
                              <label className="block text-white/60 text-xs mb-1">URL</label>
                              <input
                                type="text"
                                value={endpoint.url}
                                onChange={(e) => updateCustomEndpoint(endpoint.id, 'url', e.target.value)}
                                className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm text-white focus:outline-none focus:border-[#7DBFFF]/50"
                              />
                            </div>
                            <div>
                              <label className="block text-white/60 text-xs mb-1">Method</label>
                              <select
                                value={endpoint.method}
                                onChange={(e) => updateCustomEndpoint(endpoint.id, 'method', e.target.value)}
                                className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm text-white focus:outline-none focus:border-[#7DBFFF]/50"
                              >
                                <option value="GET">GET</option>
                                <option value="POST">POST</option>
                                <option value="PUT">PUT</option>
                                <option value="DELETE">DELETE</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-white/60 text-xs mb-1">Headers</label>
                              <input
                                type="text"
                                value={JSON.stringify(endpoint.headers)}
                                onChange={(e) => {
                                  try {
                                    updateCustomEndpoint(endpoint.id, 'headers', JSON.parse(e.target.value));
                                  } catch {}
                                }}
                                className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm text-white focus:outline-none focus:border-[#7DBFFF]/50"
                                placeholder="{}"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* MCP Servers */}
                {activeTab === 'mcp' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white">Model Context Protocol Servers</h3>
                        <p className="text-white/60 text-sm mt-1">Configure MCP servers for extended AI capabilities</p>
                      </div>
                      <button
                        onClick={addMcpServer}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] rounded-lg text-white font-medium hover:shadow-lg hover:shadow-[#7DBFFF]/25 transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        Add MCP Server
                      </button>
                    </div>

                    <div className="space-y-4">
                      {mcpServers.map((server) => (
                        <div key={server.id} className="bg-black/40 border border-white/10 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={server.enabled}
                                onChange={(e) => updateMcpServer(server.id, 'enabled', e.target.checked)}
                                className="w-5 h-5 text-[#7DBFFF] bg-black/20 border-white/10 rounded focus:ring-[#7DBFFF]/50"
                              />
                              <input
                                type="text"
                                value={server.name}
                                onChange={(e) => updateMcpServer(server.id, 'name', e.target.value)}
                                className="bg-transparent text-white font-medium focus:outline-none focus:bg-black/20 rounded px-2 py-1"
                              />
                              <span className="text-xs bg-[#7DBFFF]/20 text-[#7DBFFF] px-2 py-1 rounded">
                                <Terminal className="w-3 h-3 inline mr-1" />
                                MCP
                              </span>
                            </div>
                            <button
                              onClick={() => removeMcpServer(server.id)}
                              className="p-2 text-red-400 hover:text-red-300 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-white/60 text-xs mb-1">Command</label>
                              <input
                                type="text"
                                value={server.command}
                                onChange={(e) => updateMcpServer(server.id, 'command', e.target.value)}
                                className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm text-white focus:outline-none focus:border-[#7DBFFF]/50"
                                placeholder="node, python, npx..."
                              />
                            </div>
                            <div>
                              <label className="block text-white/60 text-xs mb-1">Arguments</label>
                              <input
                                type="text"
                                value={server.args.join(' ')}
                                onChange={(e) => updateMcpServer(server.id, 'args', e.target.value.split(' '))}
                                className="w-full bg-black/20 border border-white/10 rounded p-2 text-sm text-white focus:outline-none focus:border-[#7DBFFF]/50"
                                placeholder="server.js --port 3001"
                              />
                            </div>
                          </div>

                          <div className="mt-4">
                            <label className="block text-white/60 text-xs mb-1">Environment Variables (JSON)</label>
                            <textarea
                              value={JSON.stringify(server.env, null, 2)}
                              onChange={(e) => {
                                try {
                                  updateMcpServer(server.id, 'env', JSON.parse(e.target.value));
                                } catch {}
                              }}
                              className="w-full h-20 bg-black/20 border border-white/10 rounded p-2 text-sm text-white font-mono focus:outline-none focus:border-[#7DBFFF]/50"
                              placeholder='{"PORT": "3001", "API_KEY": "..."}'
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Advanced Settings */}
                {activeTab === 'advanced' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-white mb-4">Advanced Configuration</h3>
                    
                    <div className="space-y-6">
                      <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                        <h4 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                          <Database className="w-5 h-5 text-[#7DBFFF]" />
                          Cache Settings
                        </h4>
                        <div className="space-y-4">
                          <label className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={enableCache}
                              onChange={(e) => setEnableCache(e.target.checked)}
                              className="w-5 h-5 text-[#7DBFFF] bg-black/20 border-white/10 rounded focus:ring-[#7DBFFF]/50"
                            />
                            <span className="text-white/80">Enable caching</span>
                          </label>
                          <div>
                            <label className="block text-white/80 text-sm mb-2">Cache Size (MB): {cacheSize}</label>
                            <input
                              type="range"
                              min="10"
                              max="1000"
                              value={cacheSize}
                              onChange={(e) => setCacheSize(Number(e.target.value))}
                              className="w-full h-2 bg-black/20 rounded-lg appearance-none cursor-pointer slider"
                              disabled={!enableCache}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                        <h4 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                          <Monitor className="w-5 h-5 text-[#7DBFFF]" />
                          Monitoring & Debug
                        </h4>
                        <div className="space-y-4">
                          <label className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={enableMetrics}
                              onChange={(e) => setEnableMetrics(e.target.checked)}
                              className="w-5 h-5 text-[#7DBFFF] bg-black/20 border-white/10 rounded focus:ring-[#7DBFFF]/50"
                            />
                            <span className="text-white/80">Enable performance metrics</span>
                          </label>
                          <label className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={debugMode}
                              onChange={(e) => setDebugMode(e.target.checked)}
                              className="w-5 h-5 text-[#7DBFFF] bg-black/20 border-white/10 rounded focus:ring-[#7DBFFF]/50"
                            />
                            <span className="text-white/80">Enable debug mode</span>
                          </label>
                        </div>
                      </div>

                      <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                        <h4 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                          <Webhook className="w-5 h-5 text-[#7DBFFF]" />
                          Webhooks & Integrations
                        </h4>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-white/80 text-sm mb-2">Webhook URL</label>
                            <input
                              type="text"
                              placeholder="https://your-webhook.com/endpoint"
                              className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                            />
                          </div>
                          <div>
                            <label className="block text-white/80 text-sm mb-2">Discord Bot Token</label>
                            <input
                              type="password"
                              placeholder="Bot token for Discord integration"
                              className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[#7DBFFF]/50"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-white/10 bg-black/40">
            <div className="text-sm text-white/60">
              Settings are automatically saved to local storage
            </div>
            <div className="flex gap-3">
              <button
                onClick={resetSettings}
                className="px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-500/30 transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button
                onClick={saveSettings}
                className="px-6 py-2 bg-gradient-to-r from-[#923FFF] to-[#7DBFFF] rounded-lg text-white font-medium hover:shadow-lg hover:shadow-[#7DBFFF]/25 transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Settings
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SettingsModal;
