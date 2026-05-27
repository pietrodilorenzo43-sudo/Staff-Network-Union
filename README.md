# STAFF NETWORK UNION — GUIDA INSTALLAZIONE

## Struttura file (carica TUTTI su Netlify)
```
index.html
sw.js
icon.svg
manifest.webmanifest
netlify.toml
package.json
netlify/
  functions/
    store.js        ← NUOVO: questo era il file mancante!
```

## Come installare su Netlify (gratis)

1. Vai su https://netlify.com → crea account gratuito
2. Clicca "Add new site" → "Deploy manually"
3. Trascina TUTTA la cartella snu/ nella pagina
4. Aspetta il deploy (30-60 secondi)
5. Apri il link generato (es. https://xxxxx.netlify.app)

## Come usare l'app

### Sul telefono del Controller:
- Apri il link → clicca "Sono il Controller"
- Da qui assegni compiti e invii promemoria

### Sul telefono di ogni membro:
- Apri lo stesso link → seleziona il tuo nome → "Sono questo membro"
- Premi "🔔 Attiva notifiche" → "Consenti"
- Fatto! Riceverai notifiche quando ti viene assegnato un compito

## Nota sulle notifiche
- **Android + Chrome**: funziona perfettamente
- **iPhone**: richiede Safari iOS 16.4+ e l'app installata sulla schermata Home
  - Su Safari: apri il link → menu "Condividi" → "Aggiungi a schermata Home"
  - Poi apri l'app dalla schermata Home e attiva le notifiche
- Il volume notifiche deve essere attivo (non silenzioso / non disturbare)

## Cosa c'era di sbagliato nella versione precedente
- Mancava completamente il file `netlify/functions/store.js` (il backend!)
- Senza quel file, nessun compito veniva salvato e nessuna notifica inviata
