# WildaPost Frontend

Frontend aplikacji webowej dla brokera kurierskiego WildaPost.

## Technologie

- React 18
- TypeScript
- Vite
- React Router
- Axios
- Tailwind CSS

## Instalacja

```bash
npm install
```

## Konfiguracja

1. Skopiuj `.env.example` do `.env`:
```bash
cp .env.example .env
```

2. Ustaw URL backendu w `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

## Uruchomienie

### Development
```bash
npm run dev
```

Aplikacja będzie dostępna pod adresem: `http://localhost:5173`

### Build
```bash
npm run build
```

### Preview (po zbudowaniu)
```bash
npm run preview
```

## Struktura projektu

```
frontend/
├── public/              # Pliki statyczne
├── src/
│   ├── components/      # Komponenty React
│   │   ├── auth/        # Komponenty autoryzacji
│   │   ├── common/      # Wspólne komponenty
│   │   ├── layout/      # Layout (Navbar, Footer)
│   │   └── shipment/    # Komponenty przesyłek
│   ├── context/         # Context API (AuthContext)
│   ├── pages/           # Strony aplikacji
│   │   ├── Home.tsx
│   │   ├── CreateShipment.tsx
│   │   ├── MyShipments.tsx
│   │   ├── Tracking.tsx
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   ├── services/        # Serwisy API
│   │   ├── api.ts
│   │   ├── authService.ts
│   │   ├── shipmentService.ts
│   │   └── paymentService.ts
│   ├── types/           # Typy TypeScript
│   ├── App.tsx          # Główny komponent
│   ├── main.tsx         # Entry point
│   └── index.css        # Style globalne (Tailwind)
├── .env.example
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Główne funkcjonalności

### 1. Formularz nadania przesyłki
- Krok 1: Wypełnienie danych nadawcy, odbiorcy i paczki
- Krok 2: Wybór kuriera z listy wycen (z automatyczną marżą 20%)
- Krok 3: Podsumowanie i opcja założenia konta
- Przekierowanie do płatności Przelewy24

### 2. Lista przesyłek użytkownika
- Wyświetlanie wszystkich przesyłek
- Statusy przesyłek
- Pobieranie etykiet
- Link do trackingu

### 3. Śledzenie przesyłek
- Wyszukiwanie po numerze
- Historia przesyłki
- Aktualne statusy

### 4. Autoryzacja
- Rejestracja użytkownika
- Logowanie
- JWT token w localStorage
- Protected routes

## API Integration

Aplikacja komunikuje się z backendem przez Axios. Wszystkie requesty przechodzą przez interceptory:

- Automatyczne dodawanie JWT tokenu do headera Authorization
- Obsługa błędów 401 (przekierowanie do logowania)
- Centralna konfiguracja API URL

## Styling

Używamy Tailwind CSS z konfiguracją:
- Primary color: Blue (#2563eb)
- Responsive design
- Utility-first approach

## Development Tips

### Dodawanie nowej strony
1. Stwórz komponent w `src/pages/`
2. Dodaj route w `src/App.tsx`
3. Dodaj link w nawigacji (`src/components/layout/Navbar.tsx`)

### Dodawanie nowego API endpoint
1. Dodaj metodę w odpowiednim serwisie (`src/services/`)
2. Zdefiniuj typy w `src/types/index.ts`
3. Użyj w komponencie

## Building for Production

```bash
npm run build
```

Zbudowana aplikacja będzie w folderze `dist/`.

Możesz ją zdeployować na:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Nginx

Pamiętaj o ustawieniu zmiennej środowiskowej `VITE_API_URL` na URL produkcyjnego API.
