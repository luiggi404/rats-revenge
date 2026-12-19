# Rats Revenge 🐀

Survival-crafting in 3D, in terza persona. Sei **R-17**, un ratto da laboratorio reso geniale dal siero sperimentale VX-9.
Sopravvivi in un laboratorio gigante, fabbrica strumenti, libera gli altri ratti con il siero e scappa con il tuo sciame.

**Capitolo 1: Il Laboratorio**

Gioca online: https://luiggi404.github.io/rats-revenge/ (sul telefono: Condividi → Aggiungi alla schermata Home)

- **Sopravvivenza**: salute, fame, sete, stamina. Briciole dal cestino, formaggio dalle trappole (falle scattare prima!), acqua dalla perdita del lavandino
- **Crafting**: grimaldello, siero diluito, bende, lancia di graffetta, lancia di vetro, armatura di chitina, nido, leva
- **Giorno e notte**: di giorno pattuglia il Dott. Halden (se ti vede ti insegue e ti pesta: nasconditi sotto i mobili); di notte escono il robot aspirapolvere e gli scarafaggi mutanti
- **Sciame**: ogni ratto liberato ti segue, combatte e raccoglie risorse (tasto Q), e sblocca nuove ricette
- **Nido**: ci dormi fino al mattino, salvi e rinasci lì. Salvataggio automatico ogni 30 secondi
- Funziona su computer (tastiera e mouse) e su telefono/tablet in orizzontale (joystick sotto il pollice, telecamera che segue, grafica adattiva); installabile come app e giocabile offline

## Avvio
Il gioco usa moduli JavaScript, quindi va servito via HTTP (non con doppio clic sul file):

```sh
cd rats-revenge && python3 -m http.server 8000
# poi apri http://localhost:8000
```

## Comandi
| Tasto | Azione |
|---|---|
| WASD · Shift · Spazio | muoviti · corri · salta |
| Mouse (clic per bloccarlo) · rotella | guarda · zoom |
| Clic / F | attacca |
| E (tieni premuto per rosicchiare e aprire) | interagisci |
| Tab / C | zaino e fabbricazione |
| 1 · 2 · 3 | mangia · bevi · benda |
| Q | sciame: segui / raccogli |

## Licenze
- Motore 3D: [three.js](https://threejs.org) r170 (MIT), incluso in `lib/`
- Tutti i modelli, le texture e i suoni sono generati via codice
