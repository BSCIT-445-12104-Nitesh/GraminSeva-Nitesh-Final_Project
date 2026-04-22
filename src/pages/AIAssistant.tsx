import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, Send, Loader2, ChevronDown, Check, Brain, 
  Sprout, Gavel, Stethoscope, Landmark, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChatMessage, 
  FREE_MODELS, 
  OpenRouterModel, 
  sendChatRequest, 
  getLocalResponse 
} from '../services/openRouterService';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

// Curated questions for different categories
const curatedQuestions = {
  agriculture: [
    "What crops are suitable for sandy soil with low rainfall?",
    "How can I protect my crops from common pests without expensive chemicals?",
    "When is the best time to sow wheat in northern India?",
    "How do I apply for the PM-KISAN scheme?"
  ],
  legal: [
    "What are my rights as a tenant farmer?",
    "How can I resolve a land boundary dispute with my neighbor?",
    "What documents do I need for land inheritance?",
    "How do I get legal aid for free in my village?"
  ],
  health: [
    "What vaccinations are available for free at village health centers?",
    "How can I register for Ayushman Bharat health insurance?",
    "What precautions should I take during monsoon season to prevent diseases?",
    "Where can I find the nearest health center for emergency care?"
  ],
  finance: [
    "How do I open a zero-balance bank account?",
    "What loan schemes are available for small farmers?",
    "How can I get crop insurance for my farm?",
    "What documents do I need to apply for a Kisan Credit Card?"
  ]
};

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "नमस्ते! मैं आपका AI सहायक हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?\n\nHello! I'm your AI assistant for rural services. How can I help you today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<OpenRouterModel>(FREE_MODELS[0]);
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [activeSuggestionCategory, setActiveSuggestionCategory] = useState<keyof typeof curatedQuestions>('agriculture');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [apiKeyAvailable, setApiKeyAvailable] = useState(false);

  // Check if API key is available
  useEffect(() => {
    const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
    setApiKeyAvailable(!!apiKey && apiKey.length > 0);
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // Hide suggestions when user sends a message
    setShowSuggestions(false);

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    // Update chat history
    const updatedChatHistory = [
      ...chatHistory,
      { role: 'user', content: input }
    ];
    setChatHistory(updatedChatHistory);

    // Add user message to UI
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      let aiResponseText = '';
      
      if (apiKeyAvailable) {
        // Use OpenRouter API
        aiResponseText = await sendChatRequest(updatedChatHistory, selectedModel.id);
        // Update chat history with AI response
        setChatHistory([
          ...updatedChatHistory,
          { role: 'assistant', content: aiResponseText }
        ]);
      } else {
        // Use fallback local response
        aiResponseText = getLocalResponse(input);
      }

      // Add AI response to UI
      const aiResponse: Message = {
        id: messages.length + 2,
        text: aiResponseText,
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      // Add error message
      const errorResponse: Message = {
        id: messages.length + 2,
        text: "I'm sorry, I encountered an error while processing your request. Please try again later.",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (question: string) => {
    setInput(question);
    // Don't auto-submit to give user a chance to edit
  };

  const renderSuggestionCategory = (category: keyof typeof curatedQuestions, icon: React.ReactNode, label: string) => (
    <button
      onClick={() => setActiveSuggestionCategory(category)}
      className={`px-3 py-2 rounded-md flex items-center gap-2 transition-colors ${
        activeSuggestionCategory === category 
          ? 'bg-[#f58634] text-white' 
          : 'bg-white text-gray-700 hover:bg-orange-50'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="h-[calc(100vh-8rem)]">
      <div className="flex flex-col h-full bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#f58634] to-[#f58634]/80 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-semibold flex items-center gap-2">
                <Brain className="w-6 h-6" />
                AI Assistant
              </h1>
              <p className="text-sm text-white/80">Get instant help with your queries</p>
            </div>
            
            {/* Model selector */}
            <div className="relative">
              <button
                onClick={() => setShowModelDropdown(!showModelDropdown)}
                className="flex items-center gap-2 px-3 py-2 text-sm bg-white/20 hover:bg-white/30 rounded-md transition-colors text-white"
              >
                <span>{selectedModel.name}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {showModelDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-64 bg-white rounded-md shadow-lg z-10 border border-gray-200"
                  >
                    <div className="py-1">
                      <div className="px-4 py-2 text-xs font-semibold text-gray-500 border-b">
                        Select AI Model
                      </div>
                      {FREE_MODELS.map((model) => (
                        <button
                          key={model.id}
                          onClick={() => {
                            setSelectedModel(model);
                            setShowModelDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-orange-50 flex items-center justify-between transition-colors"
                        >
                          <div>
                            <div className="font-medium">{model.name}</div>
                            <div className="text-xs text-gray-500">{model.description}</div>
                          </div>
                          {model.id === selectedModel.id && (
                            <Check className="w-4 h-4 text-[#f58634]" />
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="px-4 py-2 text-xs text-gray-500 border-t">
                      {apiKeyAvailable 
                        ? "Using OpenRouter API" 
                        : "API key not configured - using demo mode"}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-3 shadow-sm ${
                    message.sender === 'user'
                      ? 'bg-[#f58634] text-white rounded-tr-none'
                      : 'bg-white text-gray-800 rounded-tl-none'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {message.sender === 'ai' && (
                      <MessageSquare className="w-5 h-5 mt-1 flex-shrink-0 text-[#f58634]" />
                    )}
                    <div>
                      <p className="whitespace-pre-wrap">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-white text-gray-900 rounded-lg px-4 py-3 shadow-sm rounded-tl-none">
                <div className="flex items-center gap-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-[#f58634] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-[#f58634] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-[#f58634] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                  <p className="text-sm text-gray-600">Thinking...</p>
                </div>
              </div>
            </motion.div>
          )}
          
          {/* Suggested questions */}
          <AnimatePresence>
            {showSuggestions && messages.length === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                className="mt-6"
              >
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">What would you like to know about?</h3>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {renderSuggestionCategory('agriculture', <Sprout className="w-4 h-4" />, 'Agriculture')}
                    {renderSuggestionCategory('legal', <Gavel className="w-4 h-4" />, 'Legal')}
                    {renderSuggestionCategory('health', <Stethoscope className="w-4 h-4" />, 'Health')}
                    {renderSuggestionCategory('finance', <Landmark className="w-4 h-4" />, 'Finance')}
                  </div>
                  
                  <div className="grid grid-cols-1 gap-2">
                    {curatedQuestions[activeSuggestionCategory].map((question, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(question)}
                        className="text-left p-3 bg-orange-50 hover:bg-orange-100 rounded-md text-sm text-gray-700 transition-colors flex items-start"
                      >
                        <HelpCircle className="w-4 h-4 text-[#f58634] mr-2 mt-0.5 flex-shrink-0" />
                        <span>{question}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 bg-white">
          <form onSubmit={handleSubmit} className="p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                disabled={isLoading}
                className="flex-1 rounded-full border-gray-300 focus:border-[#f58634] focus:ring-[#f58634] disabled:opacity-70 disabled:cursor-not-allowed px-4 py-3"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-3 bg-[#f58634] text-white rounded-full hover:bg-[#e07729] focus:outline-none focus:ring-2 focus:ring-[#f58634] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
            {!apiKeyAvailable && (
              <p className="mt-2 text-xs text-amber-600 text-center">
                Note: Running in demo mode. Add VITE_OPENROUTER_API_KEY to your .env file for full functionality.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}