from http.server import SimpleHTTPRequestHandler, HTTPServer
import json
from pathlib import Path
 
FILE = Path("tasks.json")
 
class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/api/tasks":
            data = FILE.read_bytes() if FILE.exists() else b"[]"
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(data)
        else:
            super().do_GET()
 
    def do_POST(self):
        if self.path != "/api/tasks":
            self.send_error(404)
            return
        length = int(self.headers["Content-Length"])
        tasks = json.loads(self.rfile.read(length))
        FILE.write_text(json.dumps(tasks, indent=4))
        self.send_response(200)
        self.end_headers()
 
HTTPServer(("127.0.0.1", 8000), Handler).serve_forever()
