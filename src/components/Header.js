import React from 'react';

const Header = () => {
  return (
    <header className="bg-blue-100 text-green-900 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">AI in Agriculture</h1>
        <nav>
          <ul className="flex space-x-4">
            <li><a href="#solutions" className="text-green-900">AI Solutions</a></li>
            <li><a href="#future" className="text-green-900">Future of AI</a></li>
            <li><a href="#contact" className="text-green-900">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
