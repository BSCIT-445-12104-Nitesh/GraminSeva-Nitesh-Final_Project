
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, Brain, Sprout, Heart, Wallet, AlertTriangle,
  ArrowRight, Users, Building2, GanttChart, CheckCircle, Search,
  Languages, Info, Phone, Ambulance
} from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: FileText,
    title: 'Complaint Box',
    description: 'Submit and track grievances with ease. Get real-time updates on complaint status.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    link: '/complaints'
  },
  {
    icon: Brain,
    title: 'AI Legal Aid',
    description: 'Get instant legal assistance and guidance using advanced AI technology.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    link: '/ai-assistant'
  },
  {
    icon: Sprout,
    title: 'Krishi Help',
    description: 'Access agricultural insights, weather updates, and expert farming advice.',
    color: 'text-green-600',
    bg: 'bg-green-50',
    link: '/agriculture'
  },
  {
    icon: Heart,
    title: 'Healthcare',
    description: 'Connect with healthcare services, book appointments, and access telemedicine.',
    color: 'text-red-600',
    bg: 'bg-red-50',
    link: '/healthcare'
  },
  {
    icon: Wallet,
    title: 'Banking Solutions',
    description: 'Access banking services, link Aadhaar, and manage financial transactions.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    link: '/banking'
  },
  {
    icon: AlertTriangle,
    title: 'Emergency Alerts',
    description: 'Receive instant notifications for disasters and emergency situations.',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    link: '/emergency'
  }
];

const stats = [
  { number: '10K+', label: 'Villages Connected' },
  { number: '50K+', label: 'Resolved Complaints' },
  { number: '100K+', label: 'Citizens Served' },
  { number: '24/7', label: 'Support Available' }
];

const highlights = [
  { icon: Users, title: 'Community-Driven', description: 'Built for and by the rural community' },
  { icon: Building2, title: 'Government Integration', description: 'Direct connection with local authorities' },
  { icon: GanttChart, title: 'Real-time Tracking', description: 'Monitor your requests and applications' },
  { icon: CheckCircle, title: 'Verified Services', description: 'All services are officially verified' }
];

const bannerImages = [
  '/banner/1.png',
  '/banner/2.png'
];

export function Home() {
  const [fontSize, setFontSize] = useState(16);
  const [language, setLanguage] = useState('en');
  const [currentSlide, setCurrentSlide] = useState(0);

  const increaseFontSize = () => setFontSize(prev => Math.min(prev + 2, 24));
  const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 2, 12));
  const resetFontSize = () => setFontSize(16);

  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'hi' : 'en');

  const prevSlide = () => {
    setCurrentSlide(prev => (prev === 0 ? bannerImages.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev === bannerImages.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const aboutContent = {
    title: 'About GraminSeva',
    description: 'GraminSeva is a comprehensive digital platform dedicated to empowering rural communities across India. Our mission is to bridge the digital divide and provide easy access to essential government services, healthcare, agriculture support, and more.',
    vision: 'Creating a digitally empowered rural India where every citizen has seamless access to government services and community resources.',
    mission: 'To provide innovative digital solutions that address the unique challenges faced by rural communities while ensuring accessibility, transparency, and efficiency.'
  };

  const initiatives = [
    {
      title: 'Digital Literacy Program',
      description: 'Empowering rural citizens with essential digital skills through community-based training programs.'
    },
    {
      title: 'Mobile Service Centers',
      description: 'Bringing government services directly to remote villages through mobile service units.'
    },
    {
      title: 'Rural Innovation Hub',
      description: 'Supporting local entrepreneurs and innovators in developing solutions for rural challenges.'
    },
    {
      title: 'Community Engagement',
      description: 'Building strong partnerships with local communities to ensure effective service delivery.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <img src="/GraminSevaLogo.png" alt="GraminSeva Logo" className="h-16" />
            </div>
            <div className="flex items-center">
              {/* Login Button */}
              <Link
                to="/login"
                className="flex items-center px-6 py-2.5 text-sm font-medium text-white bg-[#f58634] hover:bg-[#f58634]/90 rounded-md transition-colors"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden group">
        {bannerImages.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url("${image}")` }}
          />
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-[#f58634] text-gray-800 hover:text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-[#f58634] text-gray-800 hover:text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {bannerImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === currentSlide ? 'bg-[#f58634]' : 'bg-white/60 hover:bg-white'}`}
            />
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white py-16 border-b"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-[#f58634]">{stat.number}</div>
                <div className="mt-2 text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* About Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">{aboutContent.title}</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">{aboutContent.description}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold text-[#f58634] mb-4">Our Vision</h3>
              <p className="text-gray-600">{aboutContent.vision}</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold text-[#f58634] mb-4">Our Mission</h3>
              <p className="text-gray-600">{aboutContent.mission}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Announcements */}
      <div className="bg-gray-50 py-16 border-t border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Important Announcements</h2>

          {/* Scrolling Announcements */}
          <div className="relative h-48 overflow-hidden mb-6">
            <div className="absolute w-full animate-scroll">
              <a href="/schemes/pm-kisan-2026.pdf" className="block py-3 px-4 hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <span className="text-lg text-gray-900">🌾 PM-KISAN 18th Installment Released</span>
                  <span className="text-sm text-gray-500">January 15, 2026</span>
                </div>
              </a>
              <a href="/alerts/cold-wave-advisory.pdf" className="block py-3 px-4 hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <span className="text-lg text-gray-900">⚠️ Cold Wave Alert - Northern & Central India</span>
                  <span className="text-sm text-gray-500">January 14, 2026</span>
                </div>
              </a>
              <a href="/healthcare/ayushman-camp.pdf" className="block py-3 px-4 hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <span className="text-lg text-gray-900">🏥 Ayushman Bharat - Free Health Checkup Camp</span>
                  <span className="text-sm text-gray-500">January 12, 2026</span>
                </div>
              </a>
              <a href="/education/digital-india-2026.pdf" className="block py-3 px-4 hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <span className="text-lg text-gray-900">🎓 Digital India Initiative - Free Smartphone Distribution</span>
                  <span className="text-sm text-gray-500">January 10, 2026</span>
                </div>
              </a>
              <a href="/schemes/solar-subsidy.pdf" className="block py-3 px-4 hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <span className="text-lg text-gray-900">⚡ Solar Panel Installation - 80% Government Subsidy</span>
                  <span className="text-sm text-gray-500">January 5, 2026</span>
                </div>
              </a>
            </div>
          </div>

          {/* See More Button */}
          <div className="text-center">
            <Link to="/announcements" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-[#f58634] hover:bg-[#f58634]/90 transition-colors">
              See All Announcements
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Initiatives Section */}
      <div className="bg-white py-16 border-t border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Initiatives</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {initiatives.map((initiative, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-[#f58634] mb-3">{initiative.title}</h3>
                <p className="text-gray-600">{initiative.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1 p-8 flex flex-col items-center text-center"
                style={{ fontSize: `${fontSize}px` }}
              >
                <div className="p-4 rounded-full bg-[#f58634]/10 mb-6">
                  <feature.icon className="w-8 h-8 text-[#f58634]" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
                <div className="mt-6 flex items-center text-[#f58634] hover:text-[#a1cd47]">
                  <span className="mr-2">Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>





      {/* Success Stories */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
              <p className="text-gray-600 italic">"I filed a complaint about the broken road in my village, and within a week, it was repaired! Thank you, GraminSeva!"</p>
              <p className="mt-4 font-medium text-[#f58634]">- Ramesh Kumar, Bihar</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
              <p className="text-gray-600 italic">"The AI legal assistance helped me understand my land rights. Very helpful service!"</p>
              <p className="mt-4 font-medium text-[#f58634]">- Priya Singh, Uttar Pradesh</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow">
              <p className="text-gray-600 italic">"Thanks to Krishi Help, I learned modern farming techniques that doubled my crop yield."</p>
              <p className="mt-4 font-medium text-[#f58634]">- Mohan Patel, Gujarat</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#f58634] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Emergency Contacts */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Emergency Helpline</h3>
              <div className="space-y-2">
                <a href="tel:100" className="flex items-center hover:text-white/80 transition-colors">
                  <Phone className="w-5 h-5 mr-2" /> Police: 100
                </a>
                <a href="tel:108" className="flex items-center hover:text-white/80 transition-colors">
                  <Ambulance className="w-5 h-5 mr-2" /> Ambulance: 108
                </a>
                <a href="tel:1098" className="flex items-center hover:text-white/80 transition-colors">
                  <Phone className="w-5 h-5 mr-2" /> Child Helpline: 1098
                </a>
              </div>
            </div>
            {/* Social Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-white/80 transition-colors">Facebook</a>
                <a href="#" className="hover:text-white/80 transition-colors">WhatsApp</a>
                <a href="#" className="hover:text-white/80 transition-colors">Telegram</a>
              </div>
            </div>
            {/* Credits */}
            <div>
              <h3 className="text-lg font-semibold mb-4">About</h3>
              <p>Powered by Sochworks Studios</p>
              <p className="mt-2">Making digital governance accessible to every village</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}