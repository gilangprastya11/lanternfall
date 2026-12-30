#!/usr/bin/env bash
# Run on the server: gets the newest games from GitHub and puts them online.
#   bash /opt/games/lanternfall/hub/update.sh          the page with all games, and Lanternfall
#   bash /opt/games/lanternfall/hub/update.sh tennis   Tennis Yuk (matches that are being played stop)
#   bash /opt/games/lanternfall/hub/update.sh officesim   Corner Office
#   bash /opt/games/lanternfall/hub/update.sh racecar   Apex Five (races that are being driven stop)
# If a step fails, the old version stays online.
set -euo pipefail

GAMES=/opt/games
SITE=/etc/caddy/sites/games.caddy
COUNTER=/etc/systemd/system/brainmelter-players.service

# the number of players: starts again only when its code changed
counter() {
  if ! cmp -s hub/players.service "$COUNTER"; then
    cp hub/players.service "$COUNTER"
    systemctl daemon-reload
    systemctl enable -q brainmelter-players
  fi
  local code
  code=$(sha256sum hub/players.py hub/players.service | sha256sum)
  if [ "$code" != "$(cat /run/brainmelter-players.code 2> /dev/null)" ]; then
    systemctl restart brainmelter-players
    echo "$code" > /run/brainmelter-players.code
  fi
}

pages() {
  cd "$GAMES/lanternfall"
  git pull --ff-only
  counter
  if ! cmp -s hub/games.caddy "$SITE"; then
    [ -f "$SITE" ] && cp "$SITE" /tmp/games.caddy.old
    cp hub/games.caddy "$SITE"
    if ! caddy validate --config /etc/caddy/Caddyfile > /tmp/caddy-check.txt 2>&1; then
      if [ -f /tmp/games.caddy.old ]; then cp /tmp/games.caddy.old "$SITE"; else rm "$SITE"; fi
      tail -3 /tmp/caddy-check.txt
      echo "The new web server settings are wrong. Nothing was changed."
      return 1
    fi
    systemctl reload caddy
  fi
  echo "Done. The page and Lanternfall are online."
}

start_tennis() {
  docker rm -f tennis > /dev/null 2>&1 || true
  docker run -d --name tennis --restart unless-stopped -p 127.0.0.1:3001:3000 -e TRUST_PROXY=1 \
    --log-opt max-size=10m --log-opt max-file=3 "$1" > /dev/null
  for _ in $(seq 20); do
    curl -fs localhost:3001/healthz > /dev/null && return 0
    sleep 0.5
  done
  return 1
}
tennis() {
  cd "$GAMES/tennis"
  git pull --ff-only
  docker build -t tennis:new .
  docker tag tennis:latest tennis:before
  if ! start_tennis tennis:new; then
    start_tennis tennis:before
    echo "The new tennis did not start. The old one is online again."
    return 1
  fi
  docker tag tennis:new tennis:latest
  echo "Done. Tennis is online."
}

start_racecar() {
  docker rm -f racecar > /dev/null 2>&1 || true
  docker run -d --name racecar --restart unless-stopped -p 127.0.0.1:3003:3000 -e TRUST_PROXY=1 \
    -e PUBLIC_URL=https://game.brainmelter.org/racecar/ --log-opt max-size=10m --log-opt max-file=3 "$1" > /dev/null
  for _ in $(seq 20); do
    curl -fs localhost:3003/healthz > /dev/null && return 0
    sleep 0.5
  done
  return 1
}
racecar() {
  if [ -d "$GAMES/racecar/.git" ]; then
    git -C "$GAMES/racecar" pull --ff-only
  else
    git clone --depth 1 https://github.com/gilangprastya11/racecar.git "$GAMES/racecar"
  fi
  docker build -t racecar:new "$GAMES/racecar"
  docker tag racecar:latest racecar:before 2> /dev/null || true # the first time there is no old one
  if ! start_racecar racecar:new; then
    docker logs --tail 5 racecar || true
    if docker image inspect racecar:before > /dev/null 2>&1; then
      start_racecar racecar:before
      echo "The new Apex Five did not start. The old one is online again."
    else
      docker rm -f racecar > /dev/null
      echo "Apex Five did not start."
    fi
    return 1
  fi
  docker tag racecar:new racecar:latest
  echo "Done. Apex Five is online."
}

# Corner Office has no build step: the files in its repo are the game.
officesim() {
  if [ -d "$GAMES/officesim/.git" ]; then
    git -C "$GAMES/officesim" pull --ff-only
  else
    git clone --depth 1 https://github.com/gilangprastya11/office-sim.git "$GAMES/officesim"
  fi
  echo "Done. Corner Office is online."
}

# read completely before it runs, because git pull may change this file
main() {
  case "${1:-pages}" in
    pages) pages ;;
    tennis) tennis ;;
    officesim) officesim ;;
    racecar) racecar ;;
    *) echo "Unknown: $1" && return 1 ;;
  esac
}
main "$@"
exit
