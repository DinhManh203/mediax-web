"""Chạy dự án: python server.py  (Ctrl+C để dừng)"""
import http.server, socketserver, webbrowser, os

import sys
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")  # tránh lỗi font khi in tiếng Việt

PORT = 5500
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")  # luôn tải bản mới khi sửa file
        super().end_headers()

socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    url = f"http://localhost:{PORT}"
    print(f"Đang chạy tại {url}  (Ctrl+C để dừng)")
    webbrowser.open(url)
    httpd.serve_forever()
