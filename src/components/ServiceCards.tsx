import React from 'react';
import { motion } from 'motion/react';
import { services } from '../data';
import { ArrowRight } from 'lucide-react';

export function ServiceCards() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        What are you looking for?
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`group cursor-pointer rounded-2xl ${service.color} p-5 flex flex-col h-full hover:shadow-md transition-shadow`}
          >
            <div className="h-24 w-full mb-4 rounded-xl overflow-hidden">
              <img 
                src={service.image || undefined} 
                alt={service.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="font-bold text-base mb-1">{service.title}</h3>
            <p className="text-xs opacity-80 mb-4 flex-grow">{service.description}</p>
            <div className="flex items-center text-xs font-bold mt-auto group-hover:underline">
              Explore <ArrowRight className="w-3 h-3 ml-1" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
