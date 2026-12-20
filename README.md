# Rats Revenge 🐀

Survival-crafting visto dall'alto (top-down), con grafica illustrata. Sei **R-17**, un ratto da laboratorio reso geniale dal siero sperimentale VX-9.
Sopravvivi in un laboratorio gigante, fabbrica strumenti, libera gli altri ratti con il siero e scappa con il tuo sciame.

**Capitolo 1: Il Laboratorio**

Gioca online: https://luiggi404.github.io/rats-revenge/ (sul telefono: Condividi → Aggiungi alla schermata Home)

- **Sopravvivenza**: salute, fame, sete, stamina. Briciole dal cestino, formaggio dalle trappole (falle scattare prima!), acqua dalla perdita del lavandino
- **Crafting**: grimaldello, siero diluito, bende, lancia di graffetta, lancia di vetro, armatura di chitina, nido, leva
- **Giorno e notte**: di giorno pattuglia il Dott. Halden: il suo sguardo è un cono di luce sul pavimento, se ti ci trova ti insegue e ti pesta (nasconditi sotto bancone, scrivania, scaffale o carrello, oppure schiva con lo scatto); di notte escono il robot aspirapolvere e gli scarafaggi mutanti
- **Sciame**: ogni ratto liberato ti segue, combatte e raccoglie risorse (tasto Q), e sblocca nuove ricette
- **Nido**: ci dormi fino al mattino, salvi e rinasci lì. Salvataggio automatico ogni 30 secondi
- Funziona su computer (tastiera e mouse) e su telefono/tablet in orizzontale (joystick sotto il pollice, tasto scatto, grafica adattiva); freccia e minimappa indicano l'obiettivo; installabile come app e giocabile offline

## Avvio
È un unico file `index.html` senza dipendenze. Per provarlo in locale con l'installazione come app:

```sh
cd rats-revenge && python3 -m http.server 8000
# poi apri http://localhost:8000
```

## Comandi
| Tasto | Azione |
|---|---|
| WASD / frecce · Shift · Spazio | muoviti · corri · scatto |
| Clic (verso il mouse) / F | attacca |
| E (tieni premuto per rosicchiare e aprire) | interagisci |
| Tab / C | zaino e fabbricazione |
| 1 · 2 · 3 | mangia · bevi · benda |
| Q | sciame: segui / raccogli |

## Licenze
- Nessuna libreria esterna: grafica disegnata in Canvas 2D e SVG, suoni generati via codice
