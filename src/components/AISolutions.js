import React from 'react';

const AISolutions = () => {
  return (
    <section id="solutions" className= "bg-green-200 py-20">
      <div className=" bg-green-200 container mx-auto">
        <h2 className=" bg-green-200 text-green-950 text-3xl font-bold text-center mb-8">AI-Powered Solutions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <img
              src="/images/istockphoto-2150078427-612x612.jpg"
              alt="AI in a farm"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h3 className=" text-green-950 text-2xl font-bold mb-4">Smart Farming for a Sustainable Future</h3>
            <p className="text-green-950">
              Our AI-driven solutions help farmers optimize crop yields, manage resources
              efficiently, and reduce environmental impact. From automated irrigation
              systems to predictive analytics for pest control, we are committed to
              transforming agriculture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISolutions;
