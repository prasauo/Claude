import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import CreateShipment from './pages/CreateShipment';
import MyShipments from './pages/MyShipments';
import Tracking from './pages/Tracking';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create-shipment" element={<CreateShipment />} />
            <Route path="/my-shipments" element={<MyShipments />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/tracking/:trackingNumber" element={<Tracking />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
}

export default App;
