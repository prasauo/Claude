# WildaPost - Platforma Brokera Kurierskiego

Kompletna aplikacja webowa dla brokera kurierskiego, umożliwiająca porównywanie cen wysyłki i zarządzanie przesyłkami.

## 📋 Spis treści

- [Przegląd projektu](#przegląd-projektu)
- [Technologie](#technologie)
- [Funkcjonalności](#funkcjonalności)
- [Architektura](#architektura)
- [Instalacja i uruchomienie](#instalacja-i-uruchomienie)
- [Konfiguracja](#konfiguracja)
- [Struktura projektu](#struktura-projektu)
- [API Documentation](#api-documentation)
- [Integracje](#integracje)
- [Deployment](#deployment)

---

## 🎯 Przegląd projektu

WildaPost to platforma brokerska dla firm kurierskich, która pozwala klientom B2C:

- Porównywać ceny wysyłki od wielu kurierów (DPD, InPost, UPS, DHL, GLS)
- Nadawać przesyłki z automatyczną marżą 20%
- Śledzić statusy przesyłek w czasie rzeczywistym
- Pobierać etykiety kurierskie
- Zarządzać historią wysyłek

### Główne zalety
- **Oszczędność czasu** - jedno miejsce do wszystkich kurierów
- **Najlepsze ceny** - automatyczne porównywanie ofert
- **Wygoda** - zarządzanie wszystkimi przesyłkami w jednym panelu
- **Bezpieczeństwo** - płatności przez Przelewy24

---

## 🚀 Technologie

### Backend
- **Runtime**: Node.js v22
- **Framework**: Express.js
- **Język**: TypeScript
- **Baza danych**: PostgreSQL
- **Autoryzacja**: JWT (JSON Web Tokens)
- **ORM/Query**: pg (node-postgres)

### Frontend
- **Framework**: React 18
- **Język**: TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **State Management**: React Context API

### Integracje
- **API kurierskie**: Polkurier API
- **Płatności**: Przelewy24
- **Email**: Nodemailer (SMTP)

---

## ✨ Funkcjonalności

### 1. Formularz nadania przesyłki (3-krokowy)

**Krok 1: Dane przesyłki**
- Formularz nadawcy (imię, adres, telefon, email)
- Formularz odbiorcy (imię, adres, telefon, email)
- Parametry paczki (waga, wymiary, opis)

**Krok 2: Wybór kuriera**
- Wyświetlanie ofert od wielu kurierów
- Porównanie cen bazowych i finalnych (z marżą 20%)
- Informacje o czasie dostawy
- Wizualne porównanie ofert

**Krok 3: Podsumowanie i płatność**
- Podsumowanie wybranej oferty
- Opcja założenia konta przy okazji (checkbox domyślnie zaznaczony)
- Możliwość zamówienia bez konta (ale z danymi kontaktowymi)
- Przekierowanie do płatności Przelewy24

### 2. System autoryzacji

- **Rejestracja**: Email, hasło, dane osobowe, opcjonalnie firma
- **Logowanie**: Email i hasło z JWT tokenem
- **Zarządzanie sesją**: Token w localStorage
- **Protected routes**: Automatyczne przekierowanie do logowania

### 3. Panel użytkownika

- **Lista przesyłek**: Wszystkie przesyłki użytkownika
- **Statusy**: Wizualne oznaczenia statusów (draft, pending_payment, paid, in_transit, delivered)
- **Etykiety**: Możliwość pobrania etykiet kurierskich
- **Szczegóły**: Pełne informacje o każdej przesyłce

### 4. Tracking przesyłek

- Wyszukiwanie po numerze przesyłki
- Historia zdarzeń przesyłki
- Aktualne lokalizacje i statusy
- Dostęp publiczny (nie wymaga logowania)

### 5. Płatności

- Integracja z Przelewy24
- Obsługa sandbox i production
- Webhook dla potwierdzenia płatności
- Automatyczne generowanie etykiety po płatności

### 6. Powiadomienia email

- Potwierdzenie rejestracji
- Potwierdzenie utworzenia przesyłki
- Potwierdzenie płatności z linkiem do etykiety
- Link do śledzenia przesyłki

---

## 🏗️ Architektura

```
┌─────────────┐         ┌─────────────┐         ┌──────────────┐
│   Frontend  │────────▶│   Backend   │────────▶│  PostgreSQL  │
│ React + Vite│  HTTP   │   Express   │   SQL   │   Database   │
└─────────────┘         └─────────────┘         └──────────────┘
                               │
                ┌──────────────┼──────────────┐
                │              │              │
                ▼              ▼              ▼
         ┌───────────┐  ┌──────────┐  ┌──────────┐
         │ Polkurier │  │Przelewy24│  │   SMTP   │
         │    API    │  │   API    │  │  Server  │
         └───────────┘  └──────────┘  └──────────┘
```

### Flow nadania przesyłki

```
1. Użytkownik wypełnia formularz
   ↓
2. Frontend wysyła request o wycenę (POST /api/shipments/quotes)
   ↓
3. Backend wywołuje API Polkurier
   ↓
4. Backend dodaje 20% marży do każdej oferty
   ↓
5. Frontend wyświetla porównanie ofert
   ↓
6. Użytkownik wybiera kurier i potwierdza
   ↓
7. Backend tworzy rekord przesyłki (POST /api/shipments/create)
   ↓
8. Backend tworzy sesję płatności P24 (POST /api/payments/create)
   ↓
9. Redirect do Przelewy24
   ↓
10. Po płatności webhook do backendu
    ↓
11. Backend wywołuje API Polkurier - tworzy przesyłkę i pobiera etykietę
    ↓
12. Backend wysyła email z potwierdzeniem i etykietą
    ↓
13. Użytkownik otrzymuje email i może śledzić przesyłkę
```

---

## 📦 Instalacja i uruchomienie

### Wymagania

- Node.js >= 18
- PostgreSQL >= 13
- npm lub yarn

### Instalacja

#### 1. Klonowanie repozytorium

```bash
git clone <repository-url>
cd Claude
```

#### 2. Instalacja zależności

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

#### 3. Konfiguracja bazy danych

```bash
# Uruchom PostgreSQL
# Utwórz bazę danych
psql -U postgres -f backend/src/config/init.sql
```

#### 4. Konfiguracja zmiennych środowiskowych

**Backend (`backend/.env`):**
```bash
cp backend/.env.example backend/.env
# Edytuj backend/.env i uzupełnij wszystkie wymagane wartości
```

**Frontend (`frontend/.env`):**
```bash
cp frontend/.env.example frontend/.env
# Edytuj frontend/.env
```

#### 5. Uruchomienie aplikacji

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Serwer uruchomi się na http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Aplikacja uruchomi się na http://localhost:5173
```

---

## ⚙️ Konfiguracja

### Backend Environment Variables

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=wildapost
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRES_IN=7d

# Polkurier API
POLKURIER_API_URL=https://api.polkurier.pl
POLKURIER_API_TOKEN=your_polkurier_api_token_here

# Przelewy24
P24_MERCHANT_ID=your_merchant_id
P24_POS_ID=your_pos_id
P24_API_KEY=your_api_key
P24_CRC=your_crc_key
P24_SANDBOX=true

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password

# App Config
FRONTEND_URL=http://localhost:5173
MARGIN_PERCENTAGE=20
```

### Frontend Environment Variables

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📁 Struktura projektu

```
Claude/
├── backend/                      # Backend API (Node.js + Express)
│   ├── src/
│   │   ├── config/              # Konfiguracja (database, init.sql)
│   │   │   ├── database.ts
│   │   │   └── init.sql
│   │   ├── controllers/         # Kontrolery API
│   │   │   ├── auth.controller.ts
│   │   │   ├── shipment.controller.ts
│   │   │   ├── payment.controller.ts
│   │   │   └── user.controller.ts
│   │   ├── middleware/          # Middleware
│   │   │   ├── auth.middleware.ts
│   │   │   └── errorHandler.ts
│   │   ├── routes/              # Definicje tras API
│   │   │   ├── auth.routes.ts
│   │   │   ├── shipment.routes.ts
│   │   │   ├── payment.routes.ts
│   │   │   └── user.routes.ts
│   │   ├── services/            # Logika biznesowa
│   │   │   ├── polkurier.service.ts
│   │   │   ├── payment.service.ts
│   │   │   └── email.service.ts
│   │   ├── types/               # Typy TypeScript
│   │   │   └── index.ts
│   │   └── server.ts            # Entry point
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
│
├── frontend/                     # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/          # Komponenty React
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── Layout.tsx
│   │   │   ├── auth/
│   │   │   ├── common/
│   │   │   └── shipment/
│   │   ├── context/             # React Context
│   │   │   └── AuthContext.tsx
│   │   ├── pages/               # Strony aplikacji
│   │   │   ├── Home.tsx
│   │   │   ├── CreateShipment.tsx
│   │   │   ├── MyShipments.tsx
│   │   │   ├── Tracking.tsx
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   ├── services/            # API Services
│   │   │   ├── api.ts
│   │   │   ├── authService.ts
│   │   │   ├── shipmentService.ts
│   │   │   └── paymentService.ts
│   │   ├── types/               # Typy TypeScript
│   │   │   └── index.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── README.md
│
└── README.md                     # Ten plik
```

---

## 🔌 API Documentation

### Authentication Endpoints

#### POST /api/auth/register
Rejestracja nowego użytkownika

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "firstName": "Jan",
  "lastName": "Kowalski",
  "phone": "+48123456789",
  "company": "Firma Sp. z o.o." // opcjonalne
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "user@example.com",
      "firstName": "Jan",
      "lastName": "Kowalski",
      "phone": "+48123456789",
      "company": "Firma Sp. z o.o."
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### POST /api/auth/login
Logowanie użytkownika

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:** Identyczna jak przy rejestracji

#### GET /api/auth/profile
Pobierz profil użytkownika (wymaga autoryzacji)

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "Jan",
    "lastName": "Kowalski",
    "phone": "+48123456789",
    "company": "Firma Sp. z o.o.",
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
}
```

### Shipment Endpoints

#### POST /api/shipments/quotes
Pobierz wyceny przesyłki od kurierów

**Request:**
```json
{
  "sender": {
    "name": "Jan Kowalski",
    "street": "Główna",
    "houseNumber": "10",
    "postalCode": "00-001",
    "city": "Warszawa",
    "country": "Polska",
    "phone": "+48123456789",
    "email": "jan@example.com"
  },
  "recipient": {
    "name": "Anna Nowak",
    "street": "Polna",
    "houseNumber": "5",
    "postalCode": "30-001",
    "city": "Kraków",
    "country": "Polska",
    "phone": "+48987654321",
    "email": "anna@example.com"
  },
  "package": {
    "weight": 2.5,
    "length": 30,
    "width": 20,
    "height": 15,
    "description": "Dokumenty"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "courierId": "dpd",
      "courierName": "DPD",
      "serviceName": "DPD Classic",
      "basePrice": 15.99,
      "margin": 3.20,
      "finalPrice": 19.19,
      "deliveryTime": "1-2 dni robocze"
    },
    {
      "courierId": "inpost",
      "courierName": "InPost",
      "serviceName": "InPost Kurier",
      "basePrice": 13.99,
      "margin": 2.80,
      "finalPrice": 16.79,
      "deliveryTime": "1-2 dni robocze"
    }
  ]
}
```

#### POST /api/shipments/create
Utwórz nową przesyłkę

**Request:**
```json
{
  "sender": { /* ... */ },
  "recipient": { /* ... */ },
  "package": { /* ... */ },
  "courierId": "dpd",
  "courierName": "DPD",
  "serviceName": "DPD Classic",
  "basePrice": 15.99,
  "margin": 3.20,
  "finalPrice": 19.19,
  "createAccount": true, // opcjonalne
  "email": "user@example.com", // jeśli createAccount = true
  "password": "password123" // jeśli createAccount = true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "trackingNumber": "WP000000000001",
    "courierId": "dpd",
    "courierName": "DPD",
    "serviceName": "DPD Classic",
    "sender": { /* ... */ },
    "recipient": { /* ... */ },
    "package": { /* ... */ },
    "basePrice": 15.99,
    "margin": 3.20,
    "finalPrice": 19.19,
    "status": "pending_payment",
    "paymentStatus": "pending",
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
}
```

#### GET /api/shipments/my-shipments
Pobierz przesyłki użytkownika (wymaga autoryzacji)

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "trackingNumber": "WP000000000001",
      "courierId": "dpd",
      "courierName": "DPD",
      "serviceName": "DPD Classic",
      "finalPrice": 19.19,
      "status": "in_transit",
      "paymentStatus": "completed",
      "labelUrl": "https://...",
      "createdAt": "2024-01-01T12:00:00.000Z"
    }
  ]
}
```

#### GET /api/shipments/track/:trackingNumber
Śledź przesyłkę

**Response:**
```json
{
  "success": true,
  "data": {
    "shipment": { /* ... */ },
    "tracking": {
      "trackingNumber": "WP000000000001",
      "status": "in_transit",
      "events": [
        {
          "timestamp": "2024-01-01T14:00:00.000Z",
          "status": "Przesyłka w transporcie",
          "location": "Warszawa"
        }
      ]
    }
  }
}
```

### Payment Endpoints

#### POST /api/payments/create
Utwórz płatność dla przesyłki

**Request:**
```json
{
  "shipmentId": 1,
  "amount": 19.19,
  "email": "user@example.com",
  "description": "Opłata za przesyłkę WP000000000001"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "paymentId": "P24_1704110400000",
    "redirectUrl": "https://sandbox.przelewy24.pl/trnRequest/...",
    "status": "pending"
  }
}
```

#### POST /api/payments/callback
Webhook dla Przelewy24 (wywoływany automatycznie)

---

## 🔗 Integracje

### Polkurier API

**Status**: Mockowane dane (gotowe do integracji)

**Jak podłączyć prawdziwe API:**

1. Zdobądź token API z panelu Polkurier: https://www.polkurier.pl
2. Dodaj token do `backend/.env`:
   ```
   POLKURIER_API_TOKEN=your_real_token_here
   ```
3. Odkomentuj prawdziwe wywołania API w `backend/src/services/polkurier.service.ts`

**Dokumentacja:**
- https://github.com/Polkurier/polkurier-sdk
- https://www.polkurier.pl/integracje

### Przelewy24

**Status**: Tryb sandbox

**Jak przejść na produkcję:**

1. Załóż konto merchant w Przelewy24
2. Otrzymaj credentiale (Merchant ID, POS ID, API Key, CRC)
3. Zaktualizuj `backend/.env`:
   ```
   P24_SANDBOX=false
   P24_MERCHANT_ID=your_merchant_id
   P24_POS_ID=your_pos_id
   P24_API_KEY=your_api_key
   P24_CRC=your_crc_key
   ```
4. Odkomentuj prawdziwe wywołania API w `backend/src/services/payment.service.ts`

**Dokumentacja:** https://docs.przelewy24.pl/

### Email (SMTP)

**Status**: Console logging (gotowe do integracji)

**Jak podłączyć prawdziwy SMTP:**

1. Skonfiguruj SMTP server (Gmail, SendGrid, Mailgun, itp.)
2. Zaktualizuj `backend/.env`:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASSWORD=your_app_password
   ```
3. Odkomentuj `sendMail` w `backend/src/services/email.service.ts`

**Gmail App Password:** https://support.google.com/accounts/answer/185833

---

## 🚢 Deployment

### Backend Deployment (przykład Heroku)

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create wildapost-api

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set POLKURIER_API_TOKEN=your_token
# ... (wszystkie zmienne z .env)

# Deploy
git subtree push --prefix backend heroku main

# Run database init
heroku pg:psql < backend/src/config/init.sql
```

### Frontend Deployment (przykład Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel

# Set environment variable in Vercel dashboard
# VITE_API_URL=https://wildapost-api.herokuapp.com/api
```

### Alternatywne opcje:

**Backend:**
- AWS EC2 + RDS
- DigitalOcean Droplet
- Railway
- Render

**Frontend:**
- Netlify
- AWS S3 + CloudFront
- GitHub Pages (tylko dla statycznych)

---

## 🔐 Bezpieczeństwo

### Implementowane środki bezpieczeństwa:

1. **JWT Authentication** - Tokeny z expiracją
2. **Password Hashing** - bcrypt z salt
3. **CORS** - Skonfigurowane dozwolone originy
4. **Input Validation** - Walidacja wszystkich inputów
5. **SQL Injection Protection** - Parametryzowane zapytania
6. **HTTPS** - Wymagane w produkcji
7. **Environment Variables** - Wrażliwe dane w .env

### Zalecenia przed produkcją:

- [ ] Zmień wszystkie `JWT_SECRET` i klucze API
- [ ] Włącz HTTPS
- [ ] Skonfiguruj rate limiting
- [ ] Dodaj helmet.js dla dodatkowych headerów bezpieczeństwa
- [ ] Włącz 2FA dla kont administratorów
- [ ] Regularnie aktualizuj zależności
- [ ] Monitoruj logi i błędy (Sentry, LogRocket)

---

## 📊 Database Schema

```sql
-- Users
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  company VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Shipments
CREATE TABLE shipments (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  tracking_number VARCHAR(50) UNIQUE,
  courier_id VARCHAR(50) NOT NULL,
  courier_name VARCHAR(100) NOT NULL,
  service_name VARCHAR(100) NOT NULL,
  sender JSONB NOT NULL,
  recipient JSONB NOT NULL,
  package JSONB NOT NULL,
  base_price DECIMAL(10, 2) NOT NULL,
  margin DECIMAL(10, 2) NOT NULL,
  final_price DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'draft',
  payment_status VARCHAR(50) DEFAULT 'pending',
  label_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payments
CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  shipment_id INTEGER REFERENCES shipments(id),
  payment_id VARCHAR(100) UNIQUE NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'PLN',
  status VARCHAR(50) DEFAULT 'pending',
  payment_method VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🧪 Testing

### Uruchomienie testów manualnych:

1. **Backend Health Check:**
   ```bash
   curl http://localhost:5000/api/health
   ```

2. **Rejestracja użytkownika:**
   ```bash
   curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email":"test@test.com","password":"test123","firstName":"Jan","lastName":"Kowalski","phone":"+48123456789"}'
   ```

3. **Pobieranie wyceny:**
   ```bash
   curl -X POST http://localhost:5000/api/shipments/quotes \
     -H "Content-Type: application/json" \
     -d @sample-quote-request.json
   ```

### Testy automatyczne (TODO):

- [ ] Unit testy dla serwisów
- [ ] Integration testy dla API endpoints
- [ ] E2E testy dla krytycznych flow (Cypress)

---

## 📝 Changelog

### v1.0.0 (2024-10-23)

**Zaimplementowane funkcjonalności:**
- ✅ Formularz nadania przesyłki (3 kroki)
- ✅ System autoryzacji (rejestracja, logowanie, JWT)
- ✅ Panel użytkownika z listą przesyłek
- ✅ Tracking przesyłek
- ✅ Integracja z Polkurier API (mockowane)
- ✅ Integracja z Przelewy24 (sandbox)
- ✅ System powiadomień email (console logging)
- ✅ Automatyczna marża 20%
- ✅ Opcja założenia konta przy zamówieniu
- ✅ Responsive design (Tailwind CSS)

**TODO w przyszłych wersjach:**
- [ ] Panel administracyjny
- [ ] Statystyki i raporty
- [ ] Faktury VAT
- [ ] Integracja z więcej kurierami
- [ ] Powiadomienia push
- [ ] Mobile app (React Native)

---

## 🤝 Contributing

Projekt stworzony dla WildaPost.

### Jak dodać nową funkcjonalność:

1. Stwórz branch: `git checkout -b feature/nazwa-funkcjonalnosci`
2. Commituj zmiany: `git commit -m 'Add some feature'`
3. Push: `git push origin feature/nazwa-funkcjonalnosci`
4. Stwórz Pull Request

---

## 📞 Kontakt

**WildaPost**
- Website: https://wildapost.pl
- Email: kontakt@wildapost.pl
- Tel: +48 123 456 789

---

## 📄 Licencja

Copyright © 2024 WildaPost. All rights reserved.

---

**Powered by:**
- Node.js + Express
- React + Vite
- PostgreSQL
- Polkurier API
- Przelewy24
