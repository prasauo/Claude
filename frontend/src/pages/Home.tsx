import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              WildaPost - Twój Broker Kurierski
            </h1>
            <p className="text-xl mb-8">
              Porównaj ceny i wybierz najlepszą ofertę od wiodących firm kurierskich w Polsce
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/create-shipment"
                className="bg-white text-primary-600 px-8 py-3 rounded-md hover:bg-primary-50 transition text-lg font-medium"
              >
                Nadaj przesyłkę
              </Link>
              <Link
                to="/tracking"
                className="border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white hover:text-primary-600 transition text-lg font-medium"
              >
                Śledź przesyłkę
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Dlaczego WildaPost?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">Najlepsze ceny</h3>
              <p className="text-gray-600">
                Porównujemy oferty wielu kurierów, żebyś zawsze płacił najlepszą cenę
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">Szybko i prosto</h3>
              <p className="text-gray-600">
                Wypełnij jeden formularz i otrzymaj oferty od wszystkich kurierów
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">📦</div>
              <h3 className="text-xl font-bold mb-2">Śledzenie przesyłek</h3>
              <p className="text-gray-600">
                Śledź swoje paczki w jednym miejscu, niezależnie od kuriera
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Couriers Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Współpracujemy z najlepszymi
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {['DPD', 'InPost', 'UPS', 'DHL', 'GLS'].map((courier) => (
              <div
                key={courier}
                className="bg-white p-6 rounded-lg shadow-md flex items-center justify-center"
              >
                <span className="text-2xl font-bold text-gray-700">{courier}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Jak to działa?</h2>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="flex-1">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mr-4">
                    1
                  </div>
                  <h3 className="text-xl font-bold">Wypełnij formularz</h3>
                </div>
                <p className="text-gray-600 ml-16">
                  Podaj dane nadawcy, odbiorcy i parametry paczki
                </p>
              </div>
              <div className="flex-1">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mr-4">
                    2
                  </div>
                  <h3 className="text-xl font-bold">Wybierz ofertę</h3>
                </div>
                <p className="text-gray-600 ml-16">
                  Porównaj ceny i wybierz najlepszą opcję dla siebie
                </p>
              </div>
              <div className="flex-1">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mr-4">
                    3
                  </div>
                  <h3 className="text-xl font-bold">Opłać i wyślij</h3>
                </div>
                <p className="text-gray-600 ml-16">
                  Zapłać online i pobierz etykietę kurierską
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Gotowy, aby rozpocząć?</h2>
          <p className="text-xl mb-8">
            Nadaj pierwszą przesyłkę już dziś i przekonaj się, ile możesz zaoszczędzić
          </p>
          <Link
            to="/create-shipment"
            className="bg-white text-primary-600 px-8 py-3 rounded-md hover:bg-primary-50 transition text-lg font-medium inline-block"
          >
            Nadaj przesyłkę teraz
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
