#!/usr/bin/env python3
"""Local server for the mirrored portfolio site."""
import http.server
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PORT = int(os.environ.get("PORT", "8766"))


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        path = self.path.split("?", 1)[0].rstrip("/") or "/"
        candidate = ROOT / path.lstrip("/") / "index.html" if path != "/" else ROOT / "index.html"
        if candidate.is_file():
            self.path = str(candidate.relative_to(ROOT))
        else:
            if path.startswith("/assets/"):
                self.path = path
            else:
                self.path = "/index.html"
        return super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


if __name__ == "__main__":
    print(f"Serving {ROOT} on http://127.0.0.1:{PORT}", flush=True)
    http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
