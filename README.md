# Engineering Toolkit

Convertitore di unità ingegneristiche, analisi dimensionale e calcolatori rapidi.  
PWA ottimizzata per iPhone — installabile come app dalla home screen.

## Funzionalità

- **Convertitore** — 13 categorie (lunghezza, area, volume, massa, forza, pressione, densità, temperatura, energia, potenza, velocità, coppia, angolo)
- **Analisi Dimensionale** — identifica automaticamente la grandezza risultante da operazioni tra unità
- **Calcolatori Rapidi** — aree, volumi, densità (con input L×W×H), laminato composito, stress/strain, momenti d'inerzia
- **Materiali** — confronto rapido con rigidezza e resistenza specifica

## Deploy su GitHub Pages

### Setup (una volta)

1. Crea un repo su GitHub chiamato `eng-toolkit`
2. In `vite.config.js`, verifica che `base` corrisponda al nome del repo
3. Su GitHub → Settings → Pages → Source: **GitHub Actions**

### Push e deploy automatico

```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/TUO-USERNAME/eng-toolkit.git
git push -u origin main
```

Il workflow GitHub Actions builda e deploya automaticamente.  
Il sito sarà su: `https://TUO-USERNAME.github.io/eng-toolkit/`

### Installare come PWA su iPhone

1. Apri il link in Safari
2. Tap su **Condividi** (icona quadrato con freccia)  
3. Tap su **Aggiungi alla schermata Home**
4. L'app funziona anche offline

### Sviluppo locale

```bash
npm install
npm run dev
```

## Icone

Apri `public/generate-icons.html` nel browser, click destro sulle canvas → Salva immagine come `icon-192.png` e `icon-512.png` nella cartella `public/`.

In alternativa, usa qualsiasi icona 192×192 e 512×512 PNG.
