```typescript
import { Hero } from '@/components/Hero';
import { Pricing } from '@/components/Pricing';
import { Waitlist } from '@/components/Waitlist';
import { About } from '@/components/About';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Hero
        title="Revolutionizing AI Solutions"
        subtitle="Discover the power of artificial intelligence with our innovative startup"
        image="/hero-image.jpg"
        imageAlt="AI startup hero image"
        callToAction="Learn More"
      />
      <Pricing
        title="Flexible Pricing Plans"
        subtitle="Choose the plan that suits your needs"
        plans={[
          {
            name: 'Basic',
            price: 9.99,
            features: ['Limited features', 'Support for 1 user'],
          },
          {
            name: 'Premium',
            price: 29.99,
            features: ['Full features', 'Support for 5 users'],
          },
          {
            name: 'Enterprise',
            price: 99.99,
            features: ['All premium features', 'Support for 10 users', 'Dedicated support'],
          },
        ]}
      />
      <Waitlist
        title="Join Our Waitlist"
        subtitle="Be the first to experience our AI solutions"
        callToAction="Sign Up"
        placeholder="Enter your email address"
      />
      <About
        title="About Us"
        subtitle="Our mission is to revolutionize the AI industry"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus."
        image="/about-image.jpg"
        imageAlt="About image"
      />
    </div>
  );
}
```