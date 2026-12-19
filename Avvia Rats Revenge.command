#!/bin/zsh
# Avvia il gioco in locale e lo apre nel browser
cd "$(dirname "$0")"
PORT=8642
(sleep 1; open "http://localhost:$PORT") &
python3 -m http.server $PORT
