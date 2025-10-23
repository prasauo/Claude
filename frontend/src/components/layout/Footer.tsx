import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">WildaPost</h3>
            <p className="text-gray-300">
              Twój broker kurierski - najlepsze ceny wysyłki od wiodących firm kurierskich w Polsce.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Szybkie linki</h3>
            <ul className="space-y-2">
              <li>
                <a href="/create-shipment" className="text-gray-300 hover:text-white transition">
                  Nadaj przesyłkę
                </a>
              </li>
              <li>
                <a href="/tracking" className="text-gray-300 hover:text-white transition">
                  Śledź przesyłkę
                </a>
              </li>
              <li>
                <a href="/my-shipments" className="text-gray-300 hover:text-white transition">
                  Moje przesyłki
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Kontakt</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Email: kontakt@wildapost.pl</li>
              <li>Tel: +48 123 456 789</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2024 WildaPost. Wszystkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
