import { Product, Service, Category } from './types';

export const services: Service[] = [
  {
    id: 's1',
    title: 'Order Medicines',
    description: 'Get flat 15% off on genuine medicines',
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=400&q=80',
    color: 'bg-emerald-50 text-emerald-900',
  },
  {
    id: 's2',
    title: 'Book Lab Tests',
    description: 'Free sample collection from home',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=400&q=80',
    color: 'bg-blue-50 text-blue-900',
  },
  {
    id: 's3',
    title: 'Consult Doctors',
    description: 'Chat or video call with specialists',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    color: 'bg-purple-50 text-purple-900',
  },
  {
    id: 's4',
    title: 'Ayurveda & Care',
    description: 'Natural remedies and wellness',
    image: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&w=400&q=80',
    color: 'bg-orange-50 text-orange-900',
  }
];

export const trendingProducts: Product[] = [
  {
    id: 'p1',
    name: 'Complete Multivitamin for Men & Women',
    brand: 'HealthCore',
    dosages: ['500mg', '1000mg', '1500mg'],
    image: 'https://images.unsplash.com/photo-1584308666744-24d5e4a50d24?auto=format&fit=crop&w=300&q=80',
    price: 450,
    originalPrice: 600,
    discount: '25%',
    rating: 4.5,
    reviews: 1240,
    condition: 'Vitamins & Supplements',
    stockCount: 15,
    priceHistory: [
      { month: 'Mar', price: 580 },
      { month: 'Apr', price: 550 },
      { month: 'May', price: 600 },
      { month: 'Jun', price: 520 },
      { month: 'Jul', price: 490 },
      { month: 'Aug', price: 450 }
    ]
  },
  {
    id: 'p2',
    name: 'Digital Blood Pressure Monitor with Large Display',
    brand: 'MediCheck',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=300&q=80',
    price: 1850,
    originalPrice: 2500,
    discount: '26%',
    rating: 4.7,
    reviews: 382,
    condition: 'Healthcare Devices',
    stockCount: 0,
    priceHistory: [
      { month: 'Mar', price: 2100 },
      { month: 'Apr', price: 2100 },
      { month: 'May', price: 2000 },
      { month: 'Jun', price: 1950 },
      { month: 'Jul', price: 1900 },
      { month: 'Aug', price: 1850 }
    ]
  },
  {
    id: 'p3',
    name: 'Advanced Omega 3 Fish Oil',
    brand: 'NatureWell',
    dosages: ['500mg', '1000mg', '2000mg'],
    image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=300&q=80',
    price: 799,
    originalPrice: 1299,
    discount: '38%',
    rating: 4.6,
    reviews: 890,
    condition: 'Heart Care',
    stockCount: 3,
    priceHistory: [
      { month: 'Mar', price: 950 },
      { month: 'Apr', price: 920 },
      { month: 'May', price: 890 },
      { month: 'Jun', price: 850 },
      { month: 'Jul', price: 820 },
      { month: 'Aug', price: 799 }
    ]
  },
  {
    id: 'p4',
    name: 'Ayurvedic Immunity Booster Drops',
    brand: 'VedaLife',
    dosages: ['15ml', '30ml', '50ml'],
    image: 'https://images.unsplash.com/photo-1611078426021-030a591db316?auto=format&fit=crop&w=300&q=80',
    price: 199,
    originalPrice: 250,
    discount: '20%',
    rating: 4.3,
    reviews: 512,
    condition: 'Immunity',
    stockCount: 42,
    priceHistory: [
      { month: 'Mar', price: 250 },
      { month: 'Apr', price: 240 },
      { month: 'May', price: 220 },
      { month: 'Jun', price: 210 },
      { month: 'Jul', price: 199 },
      { month: 'Aug', price: 199 }
    ]
  },
  {
    id: 'p5',
    name: 'Protein Powder Supplement - Chocolate Flavor',
    brand: 'FitNutrition',
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=300&q=80',
    price: 1250,
    originalPrice: 1800,
    discount: '30%',
    rating: 4.8,
    reviews: 2150,
    condition: 'Nutrition & Fitness',
    stockCount: 1,
    priceHistory: [
      { month: 'Mar', price: 1400 },
      { month: 'Apr', price: 1450 },
      { month: 'May', price: 1350 },
      { month: 'Jun', price: 1300 },
      { month: 'Jul', price: 1280 },
      { month: 'Aug', price: 1250 }
    ]
  }
];

export const topCategories = [
  { id: 'c1', name: 'Vitamins & Supplements', iconName: 'pill' },
  { id: 'c2', name: 'Diabetes Care', iconName: 'activity' },
  { id: 'c3', name: 'Healthcare Devices', iconName: 'stethoscope' },
  { id: 'c4', name: 'Personal Care', iconName: 'heart' },
  { id: 'c5', name: 'Ayurvedic', iconName: 'leaf' },
  { id: 'c6', name: 'Homeopathy', iconName: 'flask-conical' },
  { id: 'c7', name: 'Skin Care', iconName: 'sparkles' },
  { id: 'c8', name: 'Baby & Mom', iconName: 'baby' },
];
