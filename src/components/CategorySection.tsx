import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { getAvailableProducts } from '../services/databaseService';


export function CategorySection() {
  const [dynamicCategories, setDynamicCategories] = useState<{id: string, name: string, iconName: string}[]>([]);

  useEffect(() => {
    getAvailableProducts().then(products => {
const medicines = products.map(p => p.product);
      const categoryCounts: Record<string, number> = {};
      medicines.forEach(med => {
        if (med.category_id) {
          categoryCounts[med.category_id] = (categoryCounts[med.category_id] || 0) + 1;
        }
      });

      // Sort by count descending and take top 8
      const topCategoriesList = Object.entries(categoryCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([name], index) => {
          let iconName = 'Box';
          const lowerName = name.toLowerCase();
          if (lowerName.includes('vitamin') || lowerName.includes('supplement')) iconName = 'Pill';
          else if (lowerName.includes('diabetes')) iconName = 'Activity';
          else if (lowerName.includes('device')) iconName = 'Stethoscope';
          else if (lowerName.includes('care') || lowerName.includes('skin')) iconName = 'Heart';
          else if (lowerName.includes('ayurved') || lowerName.includes('herb')) iconName = 'Leaf';
          else if (lowerName.includes('homeopath')) iconName = 'FlaskConical';
          else if (lowerName.includes('baby') || lowerName.includes('mom')) iconName = 'Baby';
          else if (lowerName.includes('pain') || lowerName.includes('relief')) iconName = 'ActivitySquare';

          return {
            id: `cat-${index}`,
            name,
            iconName
          };
        });

      setDynamicCategories(topCategoriesList);
    });
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-slate-200 mt-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900">Shop by Category</h2>
        <button className="text-emerald-600 font-medium text-sm hover:underline">View All</button>
      </div>
      
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6">
        {dynamicCategories.map((category, index) => {
          // Dynamically get the icon component from lucide-react
          const IconComponent = (Icons as any)[category.iconName] || Icons.Box;

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 group-hover:bg-emerald-50 group-hover:text-emerald-600 group-hover:border-emerald-200 transition-all shadow-sm mb-3">
                <IconComponent className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.5} />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-700 text-center leading-tight group-hover:text-emerald-700 transition-colors">
                {category.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
