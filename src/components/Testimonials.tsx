import React, { useRef } from 'react';
import { Star, BadgeCheck, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    id: 't1',
    name: 'Rahul Desai',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80',
    review: 'The medicine delivery is incredibly fast. I ordered my prescription at 10 AM and received it by 2 PM. Highly reliable service during emergencies!',
    rating: 5,
    verified: true
  },
  {
    id: 't2',
    name: 'Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    review: 'Booking a lab test from home was seamless. The phlebotomist was professional, hygienic, and arrived exactly on time. Reports were available on the app within 12 hours.',
    rating: 5,
    verified: true
  },
  {
    id: 't3',
    name: 'Amit Kumar',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    review: 'Consulting a specialist via video call was a great experience. The doctor was very patient and listened to all my queries. The e-prescription was instantly available.',
    rating: 4,
    verified: true
  },
  {
    id: 't4',
    name: 'Sneha Patel',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    review: 'I love the Care Plan! The extra discounts on medicines and free consultations have saved me a lot of money over the past year. Totally worth subscribing.',
    rating: 5,
    verified: true
  }
];

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -current.offsetWidth / 1.5 : current.offsetWidth / 1.5;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">What Our Patients Say</h2>
            <p className="text-sm text-slate-600">Millions of users trust GuptaMeds for their healthcare needs.</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button 
              onClick={() => scroll('left')}
              className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-4 snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="min-w-[300px] md:min-w-[400px] flex-shrink-0 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 snap-start relative flex flex-col"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-emerald-100" />
              
              <div className="flex items-center gap-1 mb-4 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < testimonial.rating ? 'fill-current' : 'text-slate-200'}`} 
                  />
                ))}
              </div>
              
              <p className="text-slate-700 text-sm leading-relaxed mb-6 italic relative z-10 flex-grow">
                "{testimonial.review}"
              </p>
              
              <div className="flex items-center gap-3 mt-auto border-t border-slate-100 pt-4">
                <img 
                  src={testimonial.avatar || undefined} 
                  alt={testimonial.name} 
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{testimonial.name}</h4>
                  {testimonial.verified && (
                    <div className="flex items-center text-emerald-600 text-[10px] font-bold uppercase tracking-wider">
                      <BadgeCheck className="w-3 h-3 mr-1" />
                      Verified Patient
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
