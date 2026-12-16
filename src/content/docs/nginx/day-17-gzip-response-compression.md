---
title: "Day 17: Response Compression with gzip"
description: "Enable gzip compression for text-based responses, check the response headers, and understand when compression needs extra care."
---

## Why compress responses?

Nginx can compress eligible responses before sending them to a client that says it supports gzip. Smaller text responses can reduce the amount of data transferred. Compression uses CPU, so very high compression levels may cost more processing time for a modest size improvement.

## Enable gzip compression

Add these directives inside the `http` block in `nginx.conf`. They can also be placed in a `server` or `location` block when you want a narrower scope:

```nginx
http {
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_comp_level 4;
    gzip_types
        text/plain
        text/css
        application/javascript
        application/json
        application/xml
        image/svg+xml;

    # Keep the existing server blocks below.
}
```

Nginx always includes `text/html` when gzip is enabled; `gzip_types` adds other MIME types. `gzip_vary on` adds `Vary: Accept-Encoding`, which helps shared caches keep compressed and uncompressed variants separate. `gzip_min_length` uses the response's `Content-Length` header, and `gzip_comp_level` accepts values from 1 to 9. A moderate level is a reasonable starting point. See the [official gzip module reference](https://nginx.org/en/docs/http/ngx_http_gzip_module.html).

## Test a compressed response

After editing the configuration, validate it and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Ask for gzip and inspect the response headers:

```bash
curl -sS -D - -o /dev/null -H 'Accept-Encoding: gzip' https://example.com/app.js
```

For an eligible response, look for `Content-Encoding: gzip` and `Vary: Accept-Encoding`. The request must go to a URL that returns a compressible response larger than the configured minimum. If the header is missing, check the response's `Content-Type`, body length, and whether a proxy or application header affects compression.

## Compression and HTTPS

Compression over TLS can contribute to BREACH-style attacks when a response mixes secrets with content an attacker can influence. Avoid compressing sensitive dynamic responses in that situation; serve private responses with appropriate cache controls and review the application's threat model. See Nginx's [gzip module security note](https://nginx.org/en/docs/http/ngx_http_gzip_module.html).

## Optional: serve precompressed files

For static assets, `gzip_static` can serve a matching `.gz` file that was compressed during the build or deployment. The module is not enabled in every Nginx build, so check the installed package before relying on it. [Nginx gzip static module](https://nginx.org/en/docs/http/ngx_http_gzip_static_module.html)

```nginx
location /assets/ {
    gzip_static on;
}
```

Keep the original files alongside the `.gz` files when using `gzip_static on`, so clients that do not request gzip can still receive the original content.

## Quick check

Which response header tells a shared cache that the content can vary based on the client's `Accept-Encoding` request header?

<details>
  <summary>Show the answer</summary>

  `Vary: Accept-Encoding`
</details>

**Next:** Day 18 — Rate limiting requests.
