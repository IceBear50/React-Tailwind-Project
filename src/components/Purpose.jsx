import React from 'react';

const Purpose = () => {
  const features = [
    {
      icon: "🟣",
      title: "Built for impact",
      description: "We identify and nurture a truly diverse team of designers, developers and marketers"
    },
    {
      icon: "🔴",
      title: "In sync with you",
      description: "We work the way you do by adapting to your workflows and rhythm we aim to blend in for a seamless."
    }
  ];

  return (
    <section className="w-full bg-gray-50 py-16 px-4 sm:px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Left Column - Header */}
          <div className="md:w-1/2">
            <div className="mb-4">
              <span className="inline-block text-sm text-purple-600 font-medium px-3 py-1 bg-purple-50 rounded-full">
                ACHIEVE MORE
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Purpose of a convoy is to keep your team
            </h2>
          </div>

          {/* Right Column - Features */}
          <div className="md:w-1/2">
            <div className="space-y-10">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex gap-6 group cursor-default transition-all duration-300 hover:transform hover:-translate-y-1"
                >
                  {/* Icon Container */}
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-white shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow duration-300">
                      <span className="text-2xl">{feature.icon}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Purpose;