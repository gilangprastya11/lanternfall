#!/usr/bin/env python3
"""Counts how many people have played any of the games.

GET /players   tells the number        POST /players   adds one person
The games send a POST when somebody plays for the first time in that browser (played.js).
Only the number is kept in a file. Addresses stay in memory, for a day at most, to stop one place from adding hundreds.
"""
import json
import os
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

FILE = Path(os.environ.get("STATE_DIRECTORY", ".")) / "players.txt"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 3002
PER_DAY = 30  # new players from one address, enough for a school class

lock = threading.Lock()
count = int(FILE.read_text()) if FILE.exists() else 0
seen, day = {}, 0


def add(address):
    """One more person, unless this address already added too many today."""
    global count, day
    with lock:
        today = int(time.time() // 86400)
        if today != day:
            seen.clear()
            day = today
        if seen.get(address, 0) >= PER_DAY:
            return False
        seen[address] = seen.get(address, 0) + 1
        count += 1
        new = FILE.with_suffix(".new")
        new.write_text(str(count))
        new.replace(FILE)  # never half a file
        return True


class Players(BaseHTTPRequestHandler):
    timeout = 10

    def answer(self, status):
        body = json.dumps({"players": count}).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        self.answer(200 if self.path == "/players" else 404)

    def do_POST(self):
        origin = urlsplit(self.headers.get("Origin", "")).netloc
        if self.path != "/players" or not origin or origin != self.headers.get("Host"):
            return self.answer(403)  # only our own pages count
        address = self.headers.get("CF-Connecting-IP") or self.headers.get("X-Forwarded-For") or self.client_address[0]
        self.answer(200 if add(address) else 429)

    def log_message(self, *_):
        pass


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", PORT), Players).serve_forever()
