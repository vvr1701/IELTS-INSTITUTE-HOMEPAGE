import React from 'react';
import BannerImg from './assets/girl-hero.svg';

const Hero = () => {
  return (
  <section id="home" className="pt-20 md:pt-24 pb-12 bg-white">
      <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-10">
        {/* Left Column (Text Content) */}
  <div className="md:w-1/2 text-center md:text-left reveal-on-scroll">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Achieve Your Dream IELTS Score
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto md:mx-0">
            Personalized practice, AI-powered feedback, and expert guidance to help you succeed.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <a href="#signup" className="inline-block bg-indigo-600 text-white font-semibold py-3 px-6 rounded-full hover:bg-indigo-700 transition-shadow shadow-lg cta-elevate">
              Get Started Free
            </a>
            <a href="#features" className="inline-block bg-transparent text-indigo-600 font-medium py-3 px-6 rounded-full border border-indigo-100 hover:bg-indigo-50 transition">
              Learn More
            </a>
          </div>
        </div>

        {/* Right Column (Image) */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
              <div className="w-full max-w-xl bg-transparent rounded-2xl p-4 flex items-center justify-center reveal-on-scroll">
                <div className="w-full rounded-lg overflow-hidden shadow-lg bg-white p-4 hero-float">
                  <img src={BannerImg} alt="IELTS student illustration" className="w-full h-auto" />
                </div>
              </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;