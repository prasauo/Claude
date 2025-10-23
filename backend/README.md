# WildaPost Backend API

Backend API dla platformy brokera kurierskiego WildaPost.

## Technologie

- Node.js + Express
- TypeScript
- PostgreSQL
- JWT Authentication
- Polkurier API Integration
- Przelewy24 Payment Gateway
- Nodemailer (Email notifications)

## Instalacja

```bash
npm install
```

## Konfiguracja

1. Skopiuj `.env.example` do `.env`:
```bash
cp .env.example .env
```

2. Uzupełnij zmienne środowiskowe w pliku `.env`:
   - Konfiguracja bazy danych PostgreSQL
   - JWT_SECRET
   - Polkurier API Token
   - Przelewy24 credentials
   - SMTP credentials

3. Utwórz bazę danych PostgreSQL:
```bash
psql -U postgres -f src/config/init.sql
```

## Uruchomienie

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Rejestracja użytkownika
- `POST /api/auth/login` - Logowanie
- `GET /api/auth/profile` - Profil użytkownika (wymaga auth)

### Shipments
- `POST /api/shipments/quotes` - Pobierz wyceny od kurierów
- `POST /api/shipments/create` - Utwórz przesyłkę
- `GET /api/shipments/my-shipments` - Lista przesyłek użytkownika (wymaga auth)
- `GET /api/shipments/track/:trackingNumber` - Śledź przesyłkę

### Payments
- `POST /api/payments/create` - Utwórz płatność
- `POST /api/payments/callback` - Webhook z Przelewy24
- `GET /api/payments/:paymentId/status` - Status płatności

### Users
- `PUT /api/users/profile` - Aktualizuj profil (wymaga auth)
- `GET /api/users/stats` - Statystyki użytkownika (wymaga auth)

## Struktura projektu

```
backend/
├── src/
│   ├── config/        # Konfiguracja (database, init.sql)
│   ├── controllers/   # Kontrolery API
│   ├── middleware/    # Middleware (auth, error handling)
│   ├── models/        # Modele danych (w przyszłości)
│   ├── routes/        # Definicje tras API
│   ├── services/      # Logika biznesowa (Polkurier, Payment, Email)
│   ├── types/         # Typy TypeScript
│   └── server.ts      # Główny plik serwera
├── .env.example       # Przykładowa konfiguracja
├── package.json
└── tsconfig.json
```

## Integracje

### Polkurier API
Obecnie używane są mockowane dane. Po otrzymaniu klucza API należy:
1. Dodać `POLKURIER_API_TOKEN` do `.env`
2. Odkomentować prawdziwe wywołania API w `src/services/polkurier.service.ts`

### Przelewy24
Obecnie w trybie sandbox. Aby użyć produkcyjnego API:
1. Ustaw `P24_SANDBOX=false` w `.env`
2. Dodaj prawdziwe credentiale P24

### Email (SMTP)
Obecnie logi emaili są wyświetlane w konsoli. Aby wysyłać prawdziwe emaile:
1. Skonfiguruj SMTP w `.env`
2. Odkomentuj wywołania `sendMail` w `src/services/email.service.ts`

## Marża

Domyślna marża to 20% i jest konfigurowana przez zmienną `MARGIN_PERCENTAGE` w `.env`.
