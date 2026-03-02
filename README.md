# Anketa: Nejlepší herní platforma

Jednoduchá webová aplikace pro hlasování, navržená pro nasazení na platformě [Render](https://render.com/). Aplikace umožňuje uživatelům hlasovat pro oblíbenou herní platformu, prohlížet si průběžné výsledky a administrátorům resetovat stav pomocí tajného tokenu.

## 1. Wireframe (Návrh uživatelského rozhraní)

Aplikace používá jednostránkový design (Single Page Application). Zobrazení se plynule přepíná mezi formulářem a výsledky.

**Obrazovka: Hlasování**
+---------------------------------------------------+
|  Jaká je nejlepší herní platforma?                |
|                                                   |
|  (o) PC (Master Race)                             |
|  ( ) PlayStation                                  |
|  ( ) Xbox                                         |
|  ( ) Nintendo Switch                              |
|                                                   |
|  [ Odeslat hlas ]   [ Jen ukázat výsledky ]       |
+---------------------------------------------------+

**Obrazovka: Výsledky a Administrace**
+---------------------------------------------------+
|  Aktuální výsledky:                               |
|  - PC: 15 hlasů                                   |
|  - PlayStation: 8 hlasů                           |
|  - Xbox: 4 hlasy                                  |
|  - Nintendo Switch: 6 hlasů                       |
|                                                   |
|  [ Zpět k hlasování ]                             |
|                                                   |
|  -- Administrace --                               |
|  Token: [__________] [ Resetovat hlasy ]          |
+---------------------------------------------------+

## 2. Deployment diagram (Architektura nasazení)

Aplikace je nasazena na platformě Render jako Web Service. Data se ukládají do souboru `data.json` na serveru. 

*(Poznámka k Renderu: Free tier na Renderu má pomíjivý souborový systém (ephemeral disk). Při restartu serveru (např. po nečinnosti) se soubor `data.json` vrátí do původního stavu. Pro trvalé produkční řešení by se použila databáze, ale pro splnění zadání na úrovni souboru to stačí).*

```mermaid
graph TD
    Client[Webový prohlížeč] -- "HTTP/REST" --> Internet((Internet))
    Internet --> Render[Render.com\nNode.js Express App]
    
    subgraph Serverové prostředí
        App[server.js\nLogika aplikace]
        EnvVars[Environment Variables\n(ADMIN_TOKEN)]
        Storage[(data.json\nSoubor s hlasy)]
        
        App -- Čte/Zapisuje --> Storage
        App -- Ověřuje --> EnvVars
    end
```

```
├── server.js              # Hlavní backendový kód (Node.js + Express)
├── package.json           # Konfigurace projektu a závislosti
├── data.json              # Trvalé úložiště pro stavy hlasování
├── README.md              # Dokumentace
└── public/                # Statické soubory pro frontend
    ├── index.html         # Hlavní struktura stránky
    ├── style.css          # Vizuální styly
    └── app.js             # Klientská logika (fetch požadavky, DOM manipulace)
```
