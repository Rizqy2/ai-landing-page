```typescript
// components/Pricing.tsx
import React from 'react';

interface PricingPlan {
  name: string;
  price: string;
  features: string[];
}

const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$9.99/month',
    features: ['100 AI requests', 'Basic support', 'Limited features'],
  },
  {
    name: 'Pro',
    price: '$29.99/month',
    features: ['1000 AI requests', 'Priority support', 'Advanced features'],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    features: ['Unlimited AI requests', 'Dedicated support', 'All features'],
  },
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Pricing Plans</h2>
        <div className="flex flex-wrap justify-center -mx-4">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className="w-full md:w-1/3 xl:w-1/3 p-4 mb-8 md:mb-0"
            >
              <div
                className={`bg-white rounded shadow-md p-8 text-center ${
                  index === 1 ? 'bg-blue-500 text-white' : ''
                }`}
              >
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <p className="text-4xl font-bold mb-4">{plan.price}</p>
                <ul>
                  {plan.features.map((feature, index) => (
                    <li key={index} className="mb-2">
                      <i className="fas fa-check text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {index === 1 ? (
                  <button className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded mt-8">
                    Get Started
                  </button>
                ) : (
                  <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mt-8">
                    Learn More
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
```