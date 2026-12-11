# Ambux

Ambux prépare le planning du lendemain pour une société d'ambulances et de VSL. Le régulateur importe la demande, un solveur sous contraintes propose les tournées, puis il ajuste le résultat sur un Gantt et une carte, gère les imprévus, et exporte vers CSV, Excel, PDF ou le format Lomaco.

L'outil vient en complément du logiciel de régulation déjà en place. Il ne le remplace pas. Tout s'exécute dans le navigateur. Aucun serveur métier. Les données restent dans ce navigateur. Ce n'est pas un dispositif médical.

Version actuelle : **0.9.0-beta.1**. La bêta est gratuite. Des offres payantes sont envisagées, elles ne sont pas en vigueur.

[Ouvrir la démo](https://6af5b8c057807b754abb876a--ambux-demo.netlify.app/) · la démo charge un exemple fictif autour de Rouen, avec un dépôt au Petit-Quevilly. Date de mission de l'exemple : vendredi 16 octobre 2026.

## English summary

Ambux is a next-day (J+1) planning tool for French ambulance and VSL (seated medical transport) companies. It is built for the dispatcher (_régulateur_), and is meant to sit alongside existing regulation software such as Lomaco rather than replace it.

You import tomorrow's demand, a constraint solver builds the runs, then you adjust them on a Gantt chart and a map, absorb last-minute changes, and export to CSV, Excel, PDF, or Lomaco. All data stays in the browser (`localStorage`). There is no application backend. This is not a medical device. The public demo uses fictional patients, crews, and a made-up company around Rouen.

Stack: Vite, React 19, TypeScript, Tailwind CSS v4, Leaflet, OSRM / Photon / OpenStreetMap, SheetJS, Playwright (137 unit tests, 150 end-to-end tests, CI on every pull request).

The product was designed and directed by Nicolas Chassy, a field ambulance driver, using Grok Bot assistants that drive Cursor / Grok Build coding agents. The running app does not call the Grok or xAI API. The solver is deterministic TypeScript in the browser.

Try the [latest Netlify demo](https://6af5b8c057807b754abb876a--ambux-demo.netlify.app/).

## Le problème

Le planning du lendemain d'une société de transport sanitaire mélange des contraintes difficiles à tenir à la main : typologie du véhicule, amplitude, pause repas, tolérance horaire, aller-retour de séance, DEA en ambulance, et les kilomètres à vide entre deux courses. Beaucoup de régulateurs préparent encore cette journée dans le logiciel métier, ou à côté, sans un solveur qui pose un premier planning honnête.

Ambux vise ce geste précis : arriver le soir avec un planning de demain déjà posé, que le régulateur peut encore corriger.

## Pour qui

L'utilisateur visé est le **régulateur** d'une société d'ambulances et de VSL. L'app s'adresse d'abord à une utilisation sur ordinateur, avec une interface aussi utilisable au téléphone (glisser-déposer, saisie clavier, accueil responsive).

## Captures

<p align="center">
  <img src="docs/screenshots/accueil-desktop.jpg" alt="Page d'accueil Ambux, slogan Demain est déjà posé, boutons Générer demain et Voir l'exemple" width="900" />
</p>

<p align="center">
  <img src="docs/screenshots/accueil-telephone.jpg" alt="Accueil Ambux sur téléphone" width="280" />
</p>

![Planning Gantt de la journée type, six équipages, mode sombre](docs/screenshots/planning-gantt-desktop.jpg)

![Carte des tournées sur Rouen, traces colorées par équipage](docs/screenshots/carte-desktop.jpg)

L'exemple affiché est entièrement fictif. Le bandeau du planning le rappelle : « Exemple fictif. Aucune donnée patient réelle. »

## Fonctionnalités

- **Génération en un clic.** L'accueil lance une journée type mesurée (3 ambulances, 3 VSL, 66 courses) ou un planning à partir de la société configurée dans ce navigateur.
- **Import.** Fichiers `.xlsx`, `.xls` ou `.csv` : courses, patients, personnel, véhicules. Les colonnes se reconnaissent. Un profil « Lomaco (à confirmer) » se corrige et s'enregistre. Un assistant guide l'import en mode entreprise. Rien n'est écrit avant Fusionner, qui s'annule en un geste.
- **Solveur sous contraintes.** Ce qui ne tient pas va dans **À contrôler**.
- **Gantt.** Chaque course se lit en trois temps : trajet à vide, prise en charge, trajet en charge et dépose. Un tap ouvre le détail. Un appui long arme le glisser. Un créneau refusé s'affiche avec la raison. Cherchez un patient, filtrez un équipage, zoomez. Échap annule le glisser.
- **Carte.** Tournées sur fond OpenStreetMap, position simulée sur l'itinéraire, fiche avec nom, motif, prise en charge et dépose.
- **Imprévus.** Absence, panne, appel tardif, course épinglée, régénération qui ne bouleverse pas toute la journée. Annuler et rétablir (aussi Ctrl+Z).
- **Export.** CSV point-virgule UTF-8, Excel, impression A4 (une page par équipage). L'en-tête porte le nom de la société, ou « Exemple fictif », la date et le dépôt. Des feuilles permettent de réimporter dans Lomaco (CSV, Excel avec feuille En-tête, PDF IMPRESSION_STD). Rien n'est envoyé vers Lomaco.
- **Persistance locale.** Le brouillon est enregistré dans ce navigateur (plusieurs versions). Une copie complète s'exporte en fichier `.ambux.json`.
- **Mode privé du routage.** Aucun envoi d'adresse vers un service externe. Les kilomètres sont alors estimés dans le navigateur.
- **Journée aléatoire.** Une adresse `?seed=…&missions=…&intensite=…` ouvre une journée rejouable, utile pour tester le solveur.

## Contraintes du solveur

Le solveur (`src/game/optimizer.ts`) construit un planning, puis l'améliore par recherche locale, dans le navigateur. Les règles par défaut sont dans `src/game/types.ts` :

- Journée de 6:00 à 20:00, créneaux calés sur 5 minutes.
- Amplitude maximale de 11 heures, avec des prises de poste décalées.
- Pause repas de 30 minutes, entre 11:00 et 14:30. Une course ne se pose pas sur la pause.
- Tolérance de 20 minutes autour de l'heure de rendez-vous.
- Un patient allongé ne va pas en VSL. Un fauteuil ou un assis peut aller en ambulance ou en VSL.
- DEA obligatoire sur une ambulance.
- Temps de prise en charge (10 min en ambulance, 5 min en VSL) et de dépose (8 min).
- Une attente de séance saisie par le régulateur (par exemple kiné 45 min, dialyse 4 h, consultation 30 min) crée le transport retour. Sur le Gantt, ce retour est une course à part.
- L'aller est prioritaire pour arriver au rendez-vous. Le retour peut attendre. Un long retard de retour ne se justifie pas par quelques kilomètres gagnés.
- Une course épinglée par le régulateur ne bouge pas toute seule.
- 15 courses ambulance et 25 VSL décrivent une journée chargée, pas un plafond. Le solveur ne refuse pas une course pour dépassement de charge.

La synthèse compare le planning affiché à un planning initial naïf (ordre des rendez-vous, premier équipage compatible).

## Confidentialité et limites

- **Pas un dispositif médical.** Ambux aide à préparer un planning. Il ne pose aucun diagnostic et ne conduit aucune prise en charge.
- **Données fictives dans le dépôt et la démo.** Noms, équipages, téléphones générés et adresses d'exemple. Le régulateur de démo s'appelle Noam Keller.
- **Tout reste dans le navigateur.** Brouillons dans `localStorage`. Pas de compte Ambux, pas d'envoi du planning vers un serveur du projet.
- **Routage.** Sans le mode privé, le géocodage passe par Photon (`photon.komoot.io`) et les itinéraires par OSRM (`router.project-osrm.org`, miroir `routing.openstreetmap.de`). Un avertissement est demandé une fois avant le premier envoi. Une clé OpenRouteService facultative peut être saisie dans ce navigateur (`ambux.ors`) : elle n'est utilisée que si le mode privé est éteint, l'avertissement accepté, et si OSRM ne répond pas. La clé `ambux.routing = estimate` force les kilomètres estimés, tout en laissant le géocodage possible.
- **Avis.** Le formulaire d'avis n'envoie ni nom de patient, ni adresse, ni planning détaillé. Seuls partent la version, l'écran, le mode et des compteurs. L'adresse de destination est l'adresse de contact commune `CONTACT_EMAIL` (`src/config/contact.ts`), encore un exemple réservé (`contact@ambux.example`) tant que la boîte dédiée n'existe pas.
- **Mentions légales.** Les pages Mentions légales (avec les conditions d'utilisation) et Confidentialité sont rédigées pour une édition à titre non professionnel : l'éditeur reste anonyme (LCEN, art. 6 III-2) et le contact est `CONTACT_EMAIL`. Elles sont à relire avant une bêta publique.

Clés locales, jamais envoyées vers un compte Ambux :

- `ambux.routing` et `ambux.routing.private.v1` : estimation et mode privé.
- `ambux.ors` : clé OpenRouteService facultative.
- `ambux.tiles` : modèle d'URL de tuiles `https` avec `{z}`, `{x}` et `{y}`. Sinon, tuiles OpenStreetMap publiques, avec repli. L'attribution OpenStreetMap reste affichée.
- `ambux.routing.notice.v1` : mémorisation de l'avertissement d'envoi, révocable dans Réglages.
- `ambux.consent.v1` : consentement avant d'importer un fichier réel en mode entreprise.

## Pile technique

- Vite, React 19, TypeScript
- Tailwind CSS v4
- Leaflet et React Leaflet, tuiles OpenStreetMap
- Photon (géocodage), OSRM (itinéraires), OpenRouteService en secours facultatif
- SheetJS (`xlsx`) pour l'Excel
- Playwright pour les tests de bout en bout
- oxlint, ESLint, Prettier

L'app n'est pas une PWA : pas de service worker, pas de manifeste d'installation.

## Architecture

C'est une application monopage, sans backend.

- `src/main.tsx`, `src/App.tsx` : entrée, accueil, navigation.
- `src/game/` : domaine. `types.ts` pour les règles, `reducer.ts` comme seul magasin d'état (les vues passent par `dispatch`), `optimizer.ts` et `generate.ts` pour le planning, `schedule.ts` pour les créneaux, `imprevus.ts` pour les imprévus, `lomaco.ts` pour l'import et l'export par fichier.
- `src/components/planning/` : Gantt, carte, file d'attente.
- `src/io/` : parseurs, mapping des colonnes, modèles et exporteurs.
- `src/data/world.ts` : monde de démo fictif autour de Rouen.
- `src/lib/routing.ts` : géocodage et itinéraires, ou estimation locale.
- `src/feedback/`, `src/legal/` : avis et pages légales.
- `scripts/*.test.ts` : tests unitaires du solveur et des imports. `e2e/` : parcours Playwright (Chrome et WebKit, 390×844 et 1440×900).

Le détail pour les agents et les contributeurs est dans [AGENTS.md](AGENTS.md) et [CONTRIBUTING.md](CONTRIBUTING.md). Le journal des versions est dans [CHANGELOG.md](CHANGELOG.md).

## Lancer le projet

Il faut Node.js 22 (c'est la version de la CI) et npm.

```bash
git clone https://github.com/frenchorizon/Ambux.git
cd Ambux
npm ci
npm run dev
```

Ouvrir [http://localhost:5280](http://localhost:5280). Le port est fixé à 5280.

```bash
npm run check      # TypeScript, oxlint, ESLint, Prettier
npm run test:unit  # 137 tests des règles, imports, avis, persistance
npm test           # unitaires, puis 150 tests Playwright
npm run build      # compilation de production
```

`npm run sim` lance un contrôle de simulation à part, hors CI.

## État du projet et feuille de route

`main` est en **0.9.0-beta.1**. La compilation, les 137 tests unitaires, les 150 tests de bout en bout et la CI GitHub passent.

Avant une vraie bêta publique, il reste à :

- créer l'adresse dédiée Ambux et la reporter dans `CONTACT_EMAIL` (`src/config/contact.ts`), qui alimente les pages légales et le formulaire d'avis ;
- faire relire les mentions légales et la politique de confidentialité ;
- ajouter un repli SPA (`_redirects`) pour que les liens directs ne renvoient pas une erreur 404 ;
- faire pointer l'alias Netlify principal vers cette version (seul le [lien de démo ci-dessus](https://6af5b8c057807b754abb876a--ambux-demo.netlify.app/) est à jour).

Ensuite : corrections d'interface déjà identifiées, remplacement à terme de la bibliothèque `xlsx` (elle n'est plus vraiment maintenue), puis les évolutions que demanderont les régulateurs.

Aucune licence n'est encore déposée sur le dépôt. Le code est public pour lecture et discussion. L'usage commercial n'est pas accordé tant qu'une licence n'a pas été choisie.

## Fabriqué avec Grok

Ambux a été conçu et dirigé par Nicolas Chassy, ambulancier de terrain, qui n'est pas développeur de métier. Le code a été écrit par des agents de codage Cursor (Grok Build / Cursor Agent), pilotés depuis ses Grok Bots : **Micode** pour l'ingénierie logicielle, **Tekiyo** pour la direction artistique (accueil et habillage).

L'historique git le montre. La plupart des commits sont signés `Cursor Agent`, avec Nicolas en co-auteur. La consolidation récente de `main` est signée `Micode (bot de Nicolas Chassy)`. Les commits d'habillage citent Tekiyo. Le mode de travail à plusieurs agents, la CI obligatoire avant fusion, et l'interdiction des données réelles sont décrits dans `AGENTS.md`, `.cursor/rules/` et `CONTRIBUTING.md`.

L'application n'appelle ni l'API Grok ni l'API xAI à l'exécution. Aucun modèle de langage n'intervient quand un régulateur utilise Ambux. Le solveur et toute la logique métier s'exécutent en TypeScript dans le navigateur.
