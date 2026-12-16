# QuickSell

Strona dająca użytkownikom tworzyć ogłoszenia z Zdjęciami obiektu, posiadająca wyszukiwarkę dla kupujących i mająca możliwość Rozmowy pomiędzy kupującym i sprzedającym.

## struktura Projektu
```text
QuickSell/
├── .gitignore                
├── README.md                 
├── package.json              
├── client/                   # Frontend (React + Vite)
│   ├── public/               # Zasoby statyczne
│   ├── src/
│   │   ├── components/       # Komponenty wielokrotnego użytku
│   │   ├── pages/            # Widoki / podstrony aplikacji
│   │   ├── services/         # Komunikacja z API (fetch / axios)
│   │   ├── App.jsx           # Główny komponent aplikacji
│   │   └── main.jsx          # Punkt wejścia React
│   ├── index.html            # Szablon HTML
│   ├── package.json          
│   └── vite.config.js       
└── server/                   # Backend (Node.js + Express)
    ├── src/
    │   ├── controllers/      # Logika obsługi żądań
    │   │       └── authcontroller.js # logowania,tworezenia użytkowników
    │   ├── routes/ # Definicje ścieżek (endpointów) API
    │   │       └── authRoutes.js # routs do logowania tworzenia i sprawdzenia użytkownika
    │   ├── middleware/       # Funkcje pośredniczące (autoryzacja, obsługa błędów)
    │   │       └── AuthMiddleware.js # middleware sprwdzający czy użytkowik jest zalogowany
    │   └── index.js          # Punkt wejścia serwera
    ├── .env.example          # Przykładowa konfiguracja zmiennych środowiskowych
    └── package.json          # Zależności backendu
```
## instalacja i uruchumienie projektu lokalnie

1. sklonuj repozytorium
   ```bash
    git clone https://github.com/Slawoj6666/QuickSell.git
    cd QuickSell
   ```
2. zainstaluj wszystkie potrzebne biblioteki
   ```bash
   npm run install:all
   ```
3. **skonfiguruj zmienne środkowe**
 serwer node.js bierze port na którym ma być uruchomiony z pliku.env, skopiuj plik domyślny, lub zrób własny i uzupełnij swoje dane.
   ```bash
   cp server/.env.example server/.env
   ```
4. uruchom aplikacje w trybie deweloperskim
   ```bash
   npm run dev
   ``` 
Po uruchomieniu aplikacja będzie dostępna pod adresami:
* **Frontend:** `http://localhost:5173`
* **Backend API:** `http://localhost:5000/api/health`

## użyte technologie
### wersje zależności
#### client (frontend)
<!-- CLIENT-DEPS:START -->
- **react**: `^19.3.1`
- **react-dom**: `^19.3.1`
<!-- CLIENT-DEPS:END -->
#### server (frontend)
<!-- SERVER-DEPS:START -->
- **bcrypt**: `^6.0.0`
- **concurrently**: `^10.1.0`
- **cors**: `^2.8.6`
- **dotenv**: `^18.0.10`
- **express**: `^5.3.0`
- **express-session**: `^1.19.0`
- **nodemon**: `^3.1.14`
- **pg**: `^8.23.1`
<!-- SERVER-DEPS:END -->
#### shared
<!-- ROOT-DEPS:START -->
- **concurrently**: `^10.1.0`
<!-- ROOT-DEPS:END -->
### frontend
do frontend-u użyty jest React z Vite dla możliwości szybkiego i prostego zobaczenia zmian w codzie frontend-u.
### backend
do Backend-u jest użyte node-js dla, jego dobrej dokumentacji i niskiego progu znajomości, z użycią biblioteką cors,express i dotenv.
### bazy dane
#### PostgreSQL
używana do przechowywania użytkowników, kategori, podstawowych danych ogłoszeń, i ogłoszeń obserowanych. 
#### MongoDB
używana dla bardziej dynamicznych danych takich jak wiadomości czatu i elastycznych atrybutuw ogłoszeń.
używane do przechowywania bardziej dynamicznych danych takich jak wiadomości czatu, elastycznych atrybut ogłoszeń.
## Funkcje aplikacji
połączenie z bazą postgresql 
aktualnie aplikacja ma możliwości stworzenia użytkownika, zalogowanie i sprawdzenia czy użytkowika jest zalogowany za pomocą express-session









# Twórcy
Grupa 4
