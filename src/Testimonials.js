import React from 'react';

const testimonialsData = [
  {
    avatar: '/assets/avatar-a.svg',
    name: 'Alice Johnson',
    quote: 'Thanks to IELTS Pro, I improved my band score from 6.5 to 8.0 in just two months!',
  },
  {
    avatar: '/assets/avatar-b.svg',
    name: 'Bob Smith',
    quote: 'The AI feedback is spot on. Highly recommend for anyone preparing for IELTS.',
  },
  {
    avatar: '/assets/avatar-c.svg',
    name: 'Carol Davis',
    quote: "My students love the mock tests. It's a game-changer for IELTS preparation.",
  },
];

const TestimonialCard = ({ avatar, name, quote }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-50">
    <img src={avatar} alt={name} className="w-16 h-16 rounded-full mx-auto mb-4 ring-2 ring-indigo-50" />
    <p className="text-gray-700 italic mb-4">"{quote}"</p>
    <p className="font-semibold text-gray-900">{name}</p>
  </div>
);

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Success Stories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;