# Changelog - Sala de Fitness
Acest fișier conține istoricul modificărilor și funcționalităților implementate în proiect.

## Commit - "Initial Frontend commit"
### Am adaugat
- Implementarea interfeței grafice a aplicației Sala de Fitness.
- Crearea și stilizarea paginilor folosind HTML și CSS.
- Implementarea designului responsive pentru dispozitive desktop, tabletă și mobil.
- Dezvoltarea scripturilor JavaScript pentru funcționalitățile interactive.
- Implementarea interacțiunilor dinamice în interfața utilizatorului.
- Organizarea și structurarea fișierelor CSS și JavaScript.
- Crearea componentelor și elementelor reutilizabile ale interfeței.

## Commit - "Backend v1"
### Am adaugat
#### Arhitectura
- Implementarea arhitecturii pe trei straturi: PostgreSQL, Backend și Frontend.
- Configurarea bazei de date PostgreSQL în cloud, utilizând Neon.
- Crearea structurii bazei de date, formată din 10 tabele: membru, antrenor, specializari, tip_abonament, abonament, clasa_grup, program_clase, inscrieri_clasa, check_in_acces și sedinta_personala.

#### Backend
- Implementarea serverului folosind Node.js și Express.
- Configurarea conexiunii la baza de date PostgreSQL prin librăria pg.
- Utilizarea unui Pool pentru gestionarea conexiunilor la baza de date.
- Configurarea variabilelor de mediu prin .env, exclus din repository folosind .gitignore.
- Organizarea serverului prin separarea responsabilităților în fișiere dedicate.
- Implementarea sistemului de rutare în directorul routes/.
- Crearea rutelor pentru membri, tipuri de abonamente, antrenori, clase și verificarea stării serverului.
- Implementarea middleware-ului centralizat pentru gestionarea erorilor.
- Configurarea Express pentru servirea fișierelor frontend prin express.static.
- Configurarea aplicației pentru rulare locală pe portul 3001.

#### Frontend - Integrare Baza de Date
- Conectarea frontend-ului la API-ul REST folosind JavaScript fetch().
- Generarea dinamică a cardurilor pentru tipurile de abonamente pe baza datelor din baza de date.
- Preluarea din baza de date a serviciilor și a programului acestora în pagina Servicii.
- Integrarea datelor din baza de date în cele 6 pagini de detaliu ale serviciilor: Bodybuilding, Fitness, Crossfit, Aerobic, Pilates și Boxing.
- Implementarea secțiunii „Orar & Antrenori” folosind date preluate din API.
- Reutilizarea aceluiași endpoint API pentru afișarea programului și a antrenorilor în paginile de detaliu.

#### Securitate
- Utilizarea interogărilor SQL parametrizate pentru reducerea riscului de SQL Injection.
- Protejarea informațiilor de conectare la baza de date prin utilizarea variabilelor de mediu.
- Centralizarea gestionării erorilor și evitarea expunerii detaliilor interne către client.
- Utilizarea textContent pentru afișarea datelor provenite din baza de date, reducând riscul de Cross-Site Scripting (XSS).
