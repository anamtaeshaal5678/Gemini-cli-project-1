import React from 'react';

const Hero = () => {
  return (
    <section
      className="bg-cover bg-center h-screen text-green-950"
      style={{ backgroundImage: "url('/images/close-up-agriculture-scenery-field-wheat-farming-background-hd-321461037.webp')" }}

    >
      <div className="container mx-auto h-full flex flex-col justify-start items-center bg-opacity-50">
        <h2 className="text-5xl font-bold mb-4">The Future of Farming is Here</h2>
        <p className="text-xl">Harnessing the power of Artificial Intelligence to revolutionize agriculture.</p>
      </div>
    </section>
  );
};

export default Hero;
