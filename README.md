# Greenrock Village – Tatort Theater (Vollständiges Web-Projekt mit SVG-Assets)

## Projektstruktur
- `index.html` – Hauptanwendung (direkt im Browser startbar)
- `css/styles.css` – Theater-Design, Mahagoni-Logiktafel und Kärtchen-Styling
- `js/assets.js` – Grafik-Registry mit allen 25 liebevollen Kärtchen-Illustrationen
- `js/gameData.js` – Stammdaten der 5 Kategorien (25 Plättchen)
- `js/solver.js` – Logik-Solver & Generator für alle 100 eindeutig lösbaren Fallkarten (Grün, Blau, Rot)
- `js/sound.js` – Web-Audio-Klangsynthese für Spielsteine und Erfolge
- `js/app.js` – UI-Steuerung, Drag & Drop, Touch-Auswahl & Spalten-Validator
- `assets/` – 25 eigenständige SVG-Vektorgrafiken für jedes einzelne Kärtchen:
  - `assets/rooms/` (`room_yellow.svg`, `room_blue.svg`, `room_white.svg`, `room_red.svg`, `room_green.svg`)
  - `assets/actors/` (`actor_mary.svg`, `actor_joan.svg`, `actor_marlon.svg`, `actor_john.svg`, `actor_claire.svg`)
  - `assets/staff/` (`staff_lisa.svg`, `staff_tom.svg`, `staff_sarah.svg`, `staff_david.svg`, `staff_michelle.svg`)
  - `assets/weapons/` (`weapon_rope.svg`, `weapon_scissors.svg`, `weapon_dagger.svg`, `weapon_poison.svg`, `weapon_candlestick.svg`)
  - `assets/times/` (`time_18.svg`, `time_21.svg`, `time_00.svg`, `time_03.svg`, `time_09.svg`)
