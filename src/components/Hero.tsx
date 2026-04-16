```typescript
// components/Hero.tsx
import Link from 'next/link';
import { useState } from 'react';

interface HeroProps {
  title: string;
  subtitle: string;
  callToAction: string;
  backgroundImage: string;
}

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  callToAction,
  backgroundImage,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      className="h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      <div className="container mx-auto p-4 md:p-6 lg:p-8">
        <h1
          className={`text-4xl md:text-6xl lg:text-8xl font-bold text-white ${
            isHovered ? 'text-blue-500' : ''
          } transition duration-300`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {title}
        </h1>
        <p className="text-lg md:text-2xl lg:text-3xl text-white mt-4">
          {subtitle}
        </p>
        <Link href="#waitlist">
          <a
            className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${
              isHovered ? 'bg-blue-700' : ''
            } transition duration-300 mt-8`}
          >
            {callToAction}
          </a>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
```

```typescript
// pages/index.tsx
import Hero from '../components/Hero';

const HomePage = () => {
  return (
    <div>
      <Hero
        title="AI Startup"
        subtitle="Revolutionizing the future with AI"
        callToAction="Join Waitlist"
        backgroundImage="/background-image.jpg"
      />
    </div>
  );
};

export default HomePage;
```