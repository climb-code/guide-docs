---
title: "Day 15: Redirect HTTP to HTTPS"
description: "Redirect visitors from an HTTP server block to the matching HTTPS URL while preserving the requested path and query string."
---

## Why redirect HTTP to HTTPS?

After HTTPS is configured and working for a domain, an HTTP redirect sends visitors to the secure version of the same page. Keep the HTTPS server block and a valid certificate in place before enabling this redirect.

## Add an HTTP redirect server block

Listen on port `80` for the domain and return a permanent redirect to the same host, URI, and query string over HTTPS:

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    return 301 https://$host$request_uri;
}
```

- `301` tells clients that the redirect is permanent. Browsers and intermediaries may cache it, so use a temporary redirect such as `302` while you are still checking a new setup.
- `$host` uses the request host, falling back to a configured server name if needed.
- `$request_uri` preserves the path and query string, such as `/products?id=42`.

This block handles HTTP only. Keep the separate HTTPS `server` block listening on port `443` with its certificate and application or static-site configuration. See the [Nginx return directive](https://nginx.org/en/docs/http/ngx_http_rewrite_module.html#return).

## Test the redirect

After adding the block, validate the full configuration and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Inspect the response headers without following the redirect:

```bash
curl -I 'http://example.com/products?id=42'
```

The response should have a `301` status and a `Location` header pointing to `https://example.com/products?id=42`. Test with your actual domain, and confirm HTTPS works directly as well.

## Common issues

- **Redirect loop:** check that a proxy or CDN in front of Nginx is not repeatedly sending HTTP requests to the origin while the origin redirects them. Configure the trusted proxy's HTTPS handling correctly.
- **Wrong host in the redirect:** use an explicit canonical domain in the redirect if the server accepts untrusted or unexpected host names. For example, `return 301 https://example.com$request_uri;`.
- **HTTPS certificate warning:** a redirect cannot fix a missing, expired, or domain-mismatched certificate. Repair the HTTPS configuration first.

## Quick check

Which variable keeps the original path and query string in the redirect?

<details>
  <summary>Show the answer</summary>

  `$request_uri`
</details>

**Next:** Day 16 — Reverse proxy caching.
