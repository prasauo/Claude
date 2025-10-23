import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import shipmentService from '../services/shipmentService';

const Tracking: React.FC = () => {
  const { trackingNumber: urlTrackingNumber } = useParams<{ trackingNumber?: string }>();
  const [trackingNumber, setTrackingNumber] = useState(urlTrackingNumber || '');
  const [trackingData, setTrackingData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) {
      setError('Wprowadź numer przesyłki');
      return;
    }

    setLoading(true);
    setError('');
    setTrackingData(null);

    try {
      const data = await shipmentService.trackShipment(trackingNumber);
      setTrackingData(data);
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Nie znaleziono przesyłki');
    } finally {
      setLoading(false);
    }
  };

  // Auto-track if tracking number is in URL
  React.useEffect(() => {
    if (urlTrackingNumber) {
      handleTrack({ preventDefault: () => {} } as React.FormEvent);
    }
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Śledź przesyłkę</h1>

      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleTrack} className="mb-8">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Wprowadź numer przesyłki"
              className="flex-1 px-4 py-3 border rounded-md"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-primary-600 text-white px-8 py-3 rounded-md hover:bg-primary-700 transition disabled:opacity-50"
            >
              {loading ? 'Szukanie...' : 'Śledź'}
            </button>
          </div>
        </form>

        {error && (
          <div className="bg-red-100 text-red-800 p-4 rounded-md mb-6">
            {error}
          </div>
        )}

        {trackingData && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">
              Przesyłka: {trackingData.shipment.trackingNumber}
            </h2>

            <div className="mb-6">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500">Kurier</p>
                  <p className="font-medium">
                    {trackingData.shipment.courierName} - {trackingData.shipment.serviceName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="font-medium">
                    {trackingData.tracking.status === 'delivered' && 'Doręczona'}
                    {trackingData.tracking.status === 'in_transit' && 'W transporcie'}
                    {trackingData.tracking.status === 'label_generated' && 'Etykieta wygenerowana'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Od</p>
                  <p className="font-medium">
                    {trackingData.shipment.sender.city}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Do</p>
                  <p className="font-medium">
                    {trackingData.shipment.recipient.city}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-bold text-lg mb-4">Historia przesyłki</h3>
              <div className="space-y-4">
                {trackingData.tracking.events?.map((event: any, index: number) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-primary-600 rounded-full mt-1"></div>
                    <div>
                      <p className="font-medium">{event.status}</p>
                      <p className="text-sm text-gray-500">{event.location}</p>
                      <p className="text-xs text-gray-400">
                        {new Date(event.timestamp).toLocaleString('pl-PL')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {trackingData.shipment.labelUrl && (
              <div className="mt-6 text-center">
                <a
                  href={trackingData.shipment.labelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700 transition inline-block"
                >
                  Pobierz etykietę
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tracking;
