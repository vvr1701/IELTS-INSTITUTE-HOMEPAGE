import React from 'react';

const featuresData = [
  {
    icon: '🗣️',
    title: 'Speaking Practice',
    description: 'Real-time AI feedback on pronunciation and fluency.',
  },
  {
    icon: '📝',
    title: 'Mock Tests',
    description: 'Full-length simulated IELTS exams with instant scoring.',
  },
  {
    icon: '🤖',
    title: 'AI Band Score',
    description: 'Predict your band score with advanced AI analysis.',
  },
  {
    icon: '📊',
    title: 'Personalized Plans',
    description: 'Custom study plans based on your strengths and weaknesses.',
  },
];

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 border border-transparent hover:border-gray-100">
    <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-xl mb-4">{icon}</div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

const Features = () => {
  return (
    <section id="features" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why Choose IELTS Pro?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresData.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;