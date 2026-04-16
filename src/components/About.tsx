```typescript
// components/About.tsx
import React from 'react';

interface AboutProps {
  title: string;
  description: string;
  teamMembers: {
    name: string;
    role: string;
    image: string;
  }[];
}

const About: React.FC<AboutProps> = ({ title, description, teamMembers }) => {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
        <p className="text-lg text-gray-600 mb-8">{description}</p>
        <div className="flex flex-wrap -mx-4">
          {teamMembers.map((member, index) => (
            <div key={index} className="w-full md:w-1/2 xl:w-1/3 px-4 mb-8">
              <div className="bg-white rounded-lg shadow-lg p-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 mx-auto rounded-full mb-4"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-lg text-gray-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
```

```typescript
// pages/index.tsx (example usage)
import React from 'react';
import About from '../components/About';

const IndexPage = () => {
  const aboutData = {
    title: 'About Us',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet nulla auctor, vestibulum magna sed, convallis ex.',
    teamMembers: [
      {
        name: 'John Doe',
        role: 'CEO',
        image: '/john-doe.jpg',
      },
      {
        name: 'Jane Doe',
        role: 'CTO',
        image: '/jane-doe.jpg',
      },
      {
        name: 'Bob Smith',
        role: 'CMO',
        image: '/bob-smith.jpg',
      },
    ],
  };

  return (
    <div>
      <About {...aboutData} />
    </div>
  );
};

export default IndexPage;
```