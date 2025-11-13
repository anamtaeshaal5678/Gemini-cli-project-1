import React from 'react';

const Future = () => {
  return (
    <section id="future" className="py-20 bg-green-200">
      <div className="container mx-auto">
        <h2 className=" text-green-950 text-3xl font-bold text-center mb-8">The Future of AI in Agriculture</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className=" text-green-950 text-2xl font-bold mb-4">Autonomous Drones and Robotics</h3>
            <p className="text-green-950">
              The future of agriculture lies in automation. Our smart drones and
              robots are designed to perform tasks such as planting, spraying, and
              harvesting with unparalleled precision and efficiency. This not only
              reduces labor costs but also improves crop quality.
            </p>
          </div>
          <div>
            <img
              src="/images/1d85047d522555c9abb8446700ce761f.jpg"
              alt="Smart drone"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Future;
