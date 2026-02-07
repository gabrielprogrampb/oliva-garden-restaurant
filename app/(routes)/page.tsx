'use client';

import HeroSection from '@/components/home/HeroSection';
import FeaturedDishes from '@/components/home/FeaturedDishes';
import ChefSection from '@/components/home/ChefSection';
import InstagramFeed from '@/components/home/InstagramFeed';
import NewsletterSection from '@/components/home/NewsletterSection';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturedDishes />
      <ChefSection />
      <InstagramFeed />
      <NewsletterSection />
    </main>
  );
}
