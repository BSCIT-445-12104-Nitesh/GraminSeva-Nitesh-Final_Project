import React, { useState, useEffect } from 'react';
import { Navigate, Outlet, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const carouselImages = [

  '/banner/3.png',
  '/banner/4.png',
  
];

export function AuthLayout() {
  const { user } = useAuthStore();
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-white relative">
        <Link
          to="/"
          className="absolute top-4 left-4 p-2 rounded-full hover:bg-[#f58634]/10 transition-colors"
        >
          <X className="w-6 h-6 text-[#f58634]" />
        </Link>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto w-full max-w-md"
        >
          <div className="text-center">
            <motion.img
              src="/GraminSevaLogo.png"
              alt="GraminSeva Logo"
              className="h-16 mx-auto mb-4"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-2 text-sm text-gray-600"
            >
              Your Gateway to Digital Rural Services
            </motion.p>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8"
          >
            <div className="bg-white py-8 px-4 shadow-2xl sm:rounded-lg sm:px-10">
              <Outlet />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Right side - Image Carousel */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-[#f58634]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${carouselImages[currentImage]})` }}
          />
        </AnimatePresence>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === currentImage ? 'bg-white' : 'bg-white/60 hover:bg-white'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}