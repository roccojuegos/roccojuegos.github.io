#!/bin/sh
cd "$(dirname "$0")/sitio" && { (sleep 0.5; xdg-open http://localhost:8125) & python3 -m http.server 8125; }
