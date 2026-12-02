#!/usr/bin/env python3
"""Threaded HTTP preview server for PrevisWorld flagship website
with full HTTP Byte-Range (206 Partial Content) support for smooth <video> scrubbing.
"""
from __future__ import annotations

import argparse
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import mimetypes
import os
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
DEFAULT_SITE_DIR = HERE.resolve()

mimetypes.add_type("video/mp4", ".mp4")
mimetypes.add_type("video/webm", ".webm")
mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("image/svg+xml", ".svg")

RANGE_RE = re.compile(r"bytes=(\d*)-(\d*)")


class RangeRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, directory: str | None = None, **kwargs):
        super().__init__(*args, directory=directory, **kwargs)

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", getattr(self, "_cache_control", "no-store"))
        self._cache_control = "no-store"
        super().end_headers()

    def send_file_headers(self, content_type, length, last_modified, etag):
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(length))
        self.send_header("Last-Modified", last_modified)
        if content_type.startswith("video/"):
            self._cache_control = "public, max-age=300"
            self.send_header("ETag", etag)
        self.end_headers()

    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            return super().send_head()
        ctype = self.guess_type(path)
        try:
            f = open(path, "rb")
        except OSError:
            self.send_error(HTTPStatus.NOT_FOUND, "File not found")
            return None

        try:
            fs = os.fstat(f.fileno())
            size = fs.st_size
            last_modified = self.date_time_string(fs.st_mtime)
            etag = f'"{fs.st_mtime_ns:x}-{size:x}"'
            range_hdr = self.headers.get("Range")
            if_range = self.headers.get("If-Range")
            if range_hdr and (not if_range or if_range in (etag, last_modified)):
                m = RANGE_RE.match(range_hdr.strip())
                if m:
                    start_s, end_s = m.groups()
                    start = int(start_s) if start_s else 0
                    end = int(end_s) if end_s else size - 1
                    end = min(end, size - 1)
                    if start > end or start >= size:
                        self.send_error(HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
                        f.close()
                        return None
                    length = end - start + 1
                    self.send_response(HTTPStatus.PARTIAL_CONTENT)
                    self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
                    self.send_file_headers(ctype, length, last_modified, etag)
                    f.seek(start)
                    self._range_remaining = length
                    return f
            self._range_remaining = None
            self.send_response(HTTPStatus.OK)
            self.send_file_headers(ctype, size, last_modified, etag)
            return f
        except Exception:
            f.close()
            raise

    def copyfile(self, source, outputfile):
        remaining = getattr(self, "_range_remaining", None)
        bufsize = 64 * 1024
        try:
            if remaining is None:
                super().copyfile(source, outputfile)
            else:
                while remaining > 0:
                    chunk = source.read(min(bufsize, remaining))
                    if not chunk:
                        break
                    outputfile.write(chunk)
                    remaining -= len(chunk)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def log_message(self, fmt, *args):
        if os.environ.get("P2V_QUIET") == "1":
            return
        super().log_message(fmt, *args)


def main():
    parser = argparse.ArgumentParser(description="Serve PrevisWorld website")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8899, help="Bind port (default: 8899)")
    parser.add_argument("--dir", default=str(DEFAULT_SITE_DIR), help="Site root directory")
    args = parser.parse_args()

    site_dir = Path(args.dir).resolve()
    assert (site_dir / "index.html").is_file(), f"index.html not found in {site_dir}"

    handler = lambda *h_args, **h_kwargs: RangeRequestHandler(*h_args, directory=str(site_dir), **h_kwargs)
    httpd = ThreadingHTTPServer((args.host, args.port), handler)
    print(f"Serving PrevisWorld from {site_dir} at http://{args.host}:{args.port}/", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
