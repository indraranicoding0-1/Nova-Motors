
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">NOVA<span className="text-blue-400">MOTORS</span></h3>
            <p>Driving the future, today.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Models</h4>
            <ul>
              <li className="mb-2"><a href="#featured" className="hover:text-white">Pulsar</a></li>
              <li className="mb-2"><a href="#featured" className="hover:text-white">Equinox</a></li>
              <li className="mb-2"><a href="#featured" className="hover:text-white">Apex</a></li>
              <li className="mb-2"><a href="#featured" className="hover:text-white">Terra</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul>
              <li className="mb-2"><a href="#" className="hover:text-white">About Us</a></li>
              <li className="mb-2"><a href="#" className="hover:text-white">Careers</a></li>
              <li className="mb-2"><a href="#" className="hover:text-white">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <ul>
              <li className="mb-2"><a href="#" className="hover:text-white">Facebook</a></li>
              <li className="mb-2"><a href="#" className="hover:text-white">Twitter</a></li>
              <li className="mb-2"><a href="#" className="hover:text-white">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Nova Motors. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
