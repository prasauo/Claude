import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shipment } from '../types';
import shipmentService from '../services/shipmentService';
import { useAuth } from '../context/AuthContext';

const MyShipments: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    const fetchShipments = async () => {
      try {
        const data = await shipmentService.getUserShipments();
        setShipments(data);
      } catch (error) {
        console.error('Error fetching shipments:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchShipments();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Zaloguj się</h1>
          <p className="mb-6">Aby zobaczyć swoje przesyłki, musisz się zalogować.</p>
          <Link
            to="/login"
            className="bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700 transition"
          >
            Zaloguj się
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p>Ładowanie przesyłek...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Moje przesyłki</h1>

      {shipments.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-6">Nie masz jeszcze żadnych przesyłek.</p>
          <Link
            to="/create-shipment"
            className="bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700 transition inline-block"
          >
            Nadaj pierwszą przesyłkę
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {shipments.map((shipment) => (
            <div key={shipment.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    {shipment.trackingNumber}
                  </h3>
                  <p className="text-gray-600">
                    {shipment.courierName} - {shipment.serviceName}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Od: {shipment.sender.city} → Do: {shipment.recipient.city}
                  </p>
                  <p className="text-sm text-gray-500">
                    Data utworzenia: {new Date(shipment.createdAt).toLocaleDateString('pl-PL')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary-600">
                    {shipment.finalPrice.toFixed(2)} PLN
                  </p>
                  <div className="mt-4 space-y-2">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm ${
                        shipment.status === 'delivered'
                          ? 'bg-green-100 text-green-800'
                          : shipment.status === 'in_transit'
                          ? 'bg-blue-100 text-blue-800'
                          : shipment.status === 'label_generated'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {shipment.status === 'delivered' && 'Doręczona'}
                      {shipment.status === 'in_transit' && 'W transporcie'}
                      {shipment.status === 'label_generated' && 'Etykieta wygenerowana'}
                      {shipment.status === 'paid' && 'Opłacona'}
                      {shipment.status === 'pending_payment' && 'Oczekuje na płatność'}
                    </span>
                    <div className="space-x-2">
                      {shipment.labelUrl && (
                        <a
                          href={shipment.labelUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition text-sm"
                        >
                          Pobierz etykietę
                        </a>
                      )}
                      <Link
                        to={`/tracking/${shipment.trackingNumber}`}
                        className="inline-block bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition text-sm"
                      >
                        Śledź
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyShipments;
