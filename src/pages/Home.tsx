import React from 'react';
import { HeroBanner } from '../components/HeroBanner';
import { UploadPrescription } from '../components/UploadPrescription';
import { ServiceCards } from '../components/ServiceCards';
import { CategorySection } from '../components/CategorySection';
import { ProductGrid } from '../components/ProductGrid';
import { Testimonials } from '../components/Testimonials';
import { OrderTracking } from '../components/OrderTracking';

export function Home() {
  return (
    <main>
      <HeroBanner />
      <UploadPrescription />
      <ServiceCards />
      <CategorySection />
      <ProductGrid />
      <Testimonials />
      <OrderTracking />
    </main>
  );
}
