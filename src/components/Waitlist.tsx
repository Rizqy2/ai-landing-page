```typescript
import React, { useState } from 'react';

interface WaitlistProps {
  title: string;
  subtitle: string;
  buttonText: string;
}

const Waitlist: React.FC<WaitlistProps> = ({ title, subtitle, buttonText }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) {
      setError('Please enter a valid email address');
      return;
    }
    // Add API call to submit email to waitlist
    // For demonstration purposes, we'll just log the email
    console.log(`Email submitted: ${email}`);
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <section className="bg-gray-100 py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
        <p className="text-lg text-gray-600 mb-8">{subtitle}</p>
        {isSubmitted ? (
          <div className="bg-green-100 border border-green-500 text-green-600 px-4 py-3 rounded mb-4">
            You have been added to the waitlist. Thank you!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row justify-center">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="w-full md:w-1/2 py-3 pl-10 text-sm text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-600"
            />
            <button
              type="submit"
              className="mt-4 md:mt-0 md:ml-4 py-3 px-6 bg-gray-900 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
            >
              {buttonText}
            </button>
          </form>
        )}
        {error && (
          <div className="bg-red-100 border border-red-500 text-red-600 px-4 py-3 rounded mt-4">
            {error}
          </div>
        )}
      </div>
    </section>
  );
};

export default Waitlist;
```