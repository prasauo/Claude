import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Address, Package, ShipmentQuote } from '../types';
import shipmentService from '../services/shipmentService';
import paymentService from '../services/paymentService';

const CreateShipment: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [quotes, setQuotes] = useState<ShipmentQuote[]>([]);
  const [selectedQuote, setSelectedQuote] = useState<ShipmentQuote | null>(null);

  // Form data
  const [sender, setSender] = useState<Partial<Address>>({
    country: 'Polska',
  });
  const [recipient, setRecipient] = useState<Partial<Address>>({
    country: 'Polska',
  });
  const [pkg, setPkg] = useState<Partial<Package>>({});
  const [createAccount, setCreateAccount] = useState(true);
  const [accountEmail, setAccountEmail] = useState('');
  const [accountPassword, setAccountPassword] = useState('');

  const handleGetQuotes = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const quotesData = await shipmentService.getQuotes({
        sender: sender as Address,
        recipient: recipient as Address,
        package: pkg as Package,
      });
      setQuotes(quotesData);
      setStep(2);
    } catch (error: any) {
      alert(error.response?.data?.error?.message || 'Błąd podczas pobierania wyceny');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectQuote = (quote: ShipmentQuote) => {
    setSelectedQuote(quote);
    setStep(3);
  };

  const handleCreateShipment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQuote) return;

    setLoading(true);

    try {
      const shipment = await shipmentService.createShipment({
        sender: sender as Address,
        recipient: recipient as Address,
        package: pkg as Package,
        courierId: selectedQuote.courierId,
        courierName: selectedQuote.courierName,
        serviceName: selectedQuote.serviceName,
        basePrice: selectedQuote.basePrice,
        margin: selectedQuote.margin,
        finalPrice: selectedQuote.finalPrice,
        createAccount,
        email: accountEmail,
        password: accountPassword,
      });

      // Create payment
      const payment = await paymentService.createPayment({
        shipmentId: shipment.id,
        amount: shipment.finalPrice,
        email: recipient.email || accountEmail,
        description: `Opłata za przesyłkę ${shipment.trackingNumber}`,
      });

      // Redirect to payment
      window.location.href = payment.redirectUrl;
    } catch (error: any) {
      alert(error.response?.data?.error?.message || 'Błąd podczas tworzenia przesyłki');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Nadaj przesyłkę</h1>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        <div className={`flex items-center ${step >= 1 ? 'text-primary-600' : 'text-gray-400'}`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-300'}`}>
            1
          </div>
          <span className="ml-2">Dane przesyłki</span>
        </div>
        <div className="w-24 h-1 mx-4 bg-gray-300"></div>
        <div className={`flex items-center ${step >= 2 ? 'text-primary-600' : 'text-gray-400'}`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-300'}`}>
            2
          </div>
          <span className="ml-2">Wybór kuriera</span>
        </div>
        <div className="w-24 h-1 mx-4 bg-gray-300"></div>
        <div className={`flex items-center ${step >= 3 ? 'text-primary-600' : 'text-gray-400'}`}>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-primary-600 text-white' : 'bg-gray-300'}`}>
            3
          </div>
          <span className="ml-2">Podsumowanie</span>
        </div>
      </div>

      {/* Step 1: Shipment Details */}
      {step === 1 && (
        <form onSubmit={handleGetQuotes} className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Sender */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Nadawca</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Imię i nazwisko *"
                  className="w-full px-4 py-2 border rounded-md"
                  value={sender.name || ''}
                  onChange={(e) => setSender({ ...sender, name: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Firma (opcjonalnie)"
                  className="w-full px-4 py-2 border rounded-md"
                  value={sender.company || ''}
                  onChange={(e) => setSender({ ...sender, company: e.target.value })}
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Ulica *"
                    className="col-span-2 px-4 py-2 border rounded-md"
                    value={sender.street || ''}
                    onChange={(e) => setSender({ ...sender, street: e.target.value })}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Nr *"
                    className="px-4 py-2 border rounded-md"
                    value={sender.houseNumber || ''}
                    onChange={(e) => setSender({ ...sender, houseNumber: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Kod pocztowy *"
                    className="px-4 py-2 border rounded-md"
                    value={sender.postalCode || ''}
                    onChange={(e) => setSender({ ...sender, postalCode: e.target.value })}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Miasto *"
                    className="px-4 py-2 border rounded-md"
                    value={sender.city || ''}
                    onChange={(e) => setSender({ ...sender, city: e.target.value })}
                    required
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Telefon *"
                  className="w-full px-4 py-2 border rounded-md"
                  value={sender.phone || ''}
                  onChange={(e) => setSender({ ...sender, phone: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Email *"
                  className="w-full px-4 py-2 border rounded-md"
                  value={sender.email || ''}
                  onChange={(e) => setSender({ ...sender, email: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Recipient */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Odbiorca</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Imię i nazwisko *"
                  className="w-full px-4 py-2 border rounded-md"
                  value={recipient.name || ''}
                  onChange={(e) => setRecipient({ ...recipient, name: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Firma (opcjonalnie)"
                  className="w-full px-4 py-2 border rounded-md"
                  value={recipient.company || ''}
                  onChange={(e) => setRecipient({ ...recipient, company: e.target.value })}
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Ulica *"
                    className="col-span-2 px-4 py-2 border rounded-md"
                    value={recipient.street || ''}
                    onChange={(e) => setRecipient({ ...recipient, street: e.target.value })}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Nr *"
                    className="px-4 py-2 border rounded-md"
                    value={recipient.houseNumber || ''}
                    onChange={(e) => setRecipient({ ...recipient, houseNumber: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Kod pocztowy *"
                    className="px-4 py-2 border rounded-md"
                    value={recipient.postalCode || ''}
                    onChange={(e) => setRecipient({ ...recipient, postalCode: e.target.value })}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Miasto *"
                    className="px-4 py-2 border rounded-md"
                    value={recipient.city || ''}
                    onChange={(e) => setRecipient({ ...recipient, city: e.target.value })}
                    required
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Telefon *"
                  className="w-full px-4 py-2 border rounded-md"
                  value={recipient.phone || ''}
                  onChange={(e) => setRecipient({ ...recipient, phone: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Email *"
                  className="w-full px-4 py-2 border rounded-md"
                  value={recipient.email || ''}
                  onChange={(e) => setRecipient({ ...recipient, email: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          {/* Package Details */}
          <div className="bg-white p-6 rounded-lg shadow-md mt-8">
            <h2 className="text-xl font-bold mb-4">Parametry paczki</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Waga (kg) *</label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full px-4 py-2 border rounded-md"
                  value={pkg.weight || ''}
                  onChange={(e) => setPkg({ ...pkg, weight: parseFloat(e.target.value) })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Długość (cm) *</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border rounded-md"
                  value={pkg.length || ''}
                  onChange={(e) => setPkg({ ...pkg, length: parseFloat(e.target.value) })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Szerokość (cm) *</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border rounded-md"
                  value={pkg.width || ''}
                  onChange={(e) => setPkg({ ...pkg, width: parseFloat(e.target.value) })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Wysokość (cm) *</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border rounded-md"
                  value={pkg.height || ''}
                  onChange={(e) => setPkg({ ...pkg, height: parseFloat(e.target.value) })}
                  required
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">Opis zawartości (opcjonalnie)</label>
              <textarea
                className="w-full px-4 py-2 border rounded-md"
                rows={3}
                value={pkg.description || ''}
                onChange={(e) => setPkg({ ...pkg, description: e.target.value })}
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-primary-600 text-white px-8 py-3 rounded-md hover:bg-primary-700 transition disabled:opacity-50"
            >
              {loading ? 'Ładowanie...' : 'Pobierz wycenę'}
            </button>
          </div>
        </form>
      )}

      {/* Step 2: Select Courier */}
      {step === 2 && (
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Wybierz kuriera</h2>
          <div className="space-y-4">
            {quotes.map((quote) => (
              <div
                key={quote.courierId}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition cursor-pointer border-2 border-transparent hover:border-primary-500"
                onClick={() => handleSelectQuote(quote)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold">{quote.courierName}</h3>
                    <p className="text-gray-600">{quote.serviceName}</p>
                    <p className="text-sm text-gray-500 mt-2">Czas dostawy: {quote.deliveryTime}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 line-through">{quote.basePrice.toFixed(2)} PLN</p>
                    <p className="text-3xl font-bold text-primary-600">{quote.finalPrice.toFixed(2)} PLN</p>
                    <p className="text-xs text-gray-500">Zawiera {(quote.margin / quote.basePrice * 100).toFixed(0)}% marżę</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <button
              onClick={() => setStep(1)}
              className="text-gray-600 hover:text-gray-800 transition"
            >
              ← Powrót
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Summary & Payment */}
      {step === 3 && selectedQuote && (
        <form onSubmit={handleCreateShipment} className="max-w-2xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">Podsumowanie</h2>

            <div className="mb-6">
              <h3 className="font-bold text-lg mb-2">Wybrany kurier:</h3>
              <p>{selectedQuote.courierName} - {selectedQuote.serviceName}</p>
              <p className="text-2xl font-bold text-primary-600 mt-2">{selectedQuote.finalPrice.toFixed(2)} PLN</p>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-bold text-lg mb-4">Chcesz założyć konto?</h3>
              <label className="flex items-center space-x-2 mb-4">
                <input
                  type="checkbox"
                  checked={createAccount}
                  onChange={(e) => setCreateAccount(e.target.checked)}
                  className="w-5 h-5"
                />
                <span>Tak, chcę utworzyć konto przy okazji zamówienia</span>
              </label>

              {createAccount && (
                <div className="space-y-4">
                  <input
                    type="email"
                    placeholder="Email *"
                    className="w-full px-4 py-2 border rounded-md"
                    value={accountEmail}
                    onChange={(e) => setAccountEmail(e.target.value)}
                    required
                  />
                  <input
                    type="password"
                    placeholder="Hasło *"
                    className="w-full px-4 py-2 border rounded-md"
                    value={accountPassword}
                    onChange={(e) => setAccountPassword(e.target.value)}
                    required
                  />
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="text-gray-600 hover:text-gray-800 transition"
            >
              ← Powrót
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-primary-600 text-white px-8 py-3 rounded-md hover:bg-primary-700 transition disabled:opacity-50"
            >
              {loading ? 'Przetwarzanie...' : 'Przejdź do płatności'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default CreateShipment;
