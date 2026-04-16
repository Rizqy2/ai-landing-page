```tsx
import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section
      className="h-screen bg-gradient-to-b from-slate-100 to-slate-200 flex flex-col justify-center items-center"
    >
      <div className="text-center">
        <h1
          className="text-7xl md:text-9xl font-extrabold variable-font leading-tight"
          style={{
            fontSize: 'clamp(4rem, 10vw, 7rem)',
          }}
        >
          Revolusi <span className="text-blue-500">AI</span> Anda
        </h1>
        <p
          className="text-lg md:text-2xl font-light mt-4"
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
          }}
        >
          Dapatkan akses awal ke teknologi AI terbaru kami
        </p>
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-8 transition duration-300 ease-in-out hover:scale-105"
          style={{
            boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.2)',
          }}
        >
          Daftar Waitlist Sekarang
        </button>
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 flex justify-center mb-4"
        style={{
          fontSize: 'clamp(0.5rem, 1vw, 1rem)',
        }}
      >
        <div
          className="h-1 w-1/2 bg-gray-200 rounded-full animate-pulse"
          style={{
            animation: 'fade-in 2s, slide-up 1s',
          }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
```

Namun, untuk membuatnya lebih modern dan menarik, kita bisa menambahkan beberapa fitur seperti:

* Particle/grain texture overlay
* Micro-animation pada CTA button
* Scroll indicator dengan animation

Berikut adalah contoh kode yang lebih lengkap:

```tsx
import React, { useState, useEffect } from 'react';

const HeroSection: React.FC = () => {
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = () => {
    const position = window.scrollY;
    setScrollPosition(position);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      className="h-screen bg-gradient-to-b from-slate-100 to-slate-200 flex flex-col justify-center items-center relative"
    >
      <div
        className="absolute top-0 left-0 right-0 bottom-0"
        style={{
          background: 'url(/grain-texture.png) repeat',
          opacity: 0.1,
        }}
      />
      <div className="text-center">
        <h1
          className="text-7xl md:text-9xl font-extrabold variable-font leading-tight"
          style={{
            fontSize: 'clamp(4rem, 10vw, 7rem)',
          }}
        >
          Revolusi <span className="text-blue-500">AI</span> Anda
        </h1>
        <p
          className="text-lg md:text-2xl font-light mt-4"
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
          }}
        >
          Dapatkan akses awal ke teknologi AI terbaru kami
        </p>
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-8 transition duration-300 ease-in-out hover:scale-105"
          style={{
            boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.2)',
          }}
        >
          Daftar Waitlist Sekarang
        </button>
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 flex justify-center mb-4"
        style={{
          fontSize: 'clamp(0.5rem, 1vw, 1rem)',
        }}
      >
        <div
          className="h-1 w-1/2 bg-gray-200 rounded-full animate-pulse"
          style={{
            animation: 'fade-in 2s, slide-up 1s',
          }}
        />
        <div
          className="h-1 w-1/2 bg-gray-200 rounded-full animate-pulse ml-2"
          style={{
            animation: 'fade-in 2s 0.5s, slide-up 1s 0.5s',
          }}
        />
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 flex justify-center mb-4"
        style={{
          fontSize: 'clamp(0.5rem, 1vw, 1rem)',
        }}
      >
        <div
          className={`h-1 w-1/2 bg-gray-200 rounded-full ${
            scrollPosition > 100 ? 'animate-scroll' : ''
          }`}
          style={{
            animationDuration: '1s',
          }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
```

Dan jangan lupa untuk menambahkan CSS untuk membuatnya lebih menarik:

```css
.animate-pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
}

.animate-scroll {
  animation: scroll 1s infinite;
}

@keyframes scroll {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(10px);
  }
  100% {
    transform: translateY(0);
  }
}

.variable-font {
  font-variation-settings: 'wght' 700;
}

.fade-in {
  animation: fade-in 2s;
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.slide-up {
  animation: slide-up 1s;
}

@keyframes slide-up {
  from {
    transform: translateY(20px);
  }
  to {
    transform: translateY(0);
  }
}
```