---
title: "Day 23: Add Security Headers"
description: "Set common browser security headers in Nginx and roll out strict transport and content policies carefully."
---

## Add response headers in Nginx

The `add_header` directive can add response fields at the `http`, `server`, or `location` level. Place these headers in the HTTPS `server` block for your site:

```nginx
server {
    listen 443 ssl;
    server_name example.com;

    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header X-Frame-Options "SAMEORIGIN" always;

    # Keep the rest of the HTTPS site configuration here.
}
```

- `X-Content-Type-Options: nosniff` asks browsers to respect the declared content type.
- `Referrer-Policy` controls how much referrer information the browser sends with outgoing requests.
- `X-Frame-Options: SAMEORIGIN` allows the site to be framed by pages from the same origin. Use `DENY` if the site should never be framed.

`always` adds the header regardless of response status. Check inheritance when adding headers in a nested `location`: under the standard rules, headers from the parent level are inherited only when the child has no `add_header` directives of its own. [Nginx headers module](https://nginx.org/en/docs/http/ngx_http_headers_module.html)

## Enable HSTS only after HTTPS is ready

On the HTTPS server block, you can tell browsers to use HTTPS for later visits:

```nginx
add_header Strict-Transport-Security "max-age=31536000" always;
```

First confirm HTTPS works for every hostname that will receive this policy. Browsers remember HSTS and will refuse HTTP for the advertised period. Add `includeSubDomains` only after every affected subdomain supports HTTPS; a broken subdomain can become unreachable for HSTS-aware browsers.

## Roll out Content Security Policy carefully

A Content Security Policy can limit which sources a page is allowed to load. Its rules depend on the application's scripts, styles, images, APIs, and embedded content, so a generic policy may break a real site. Start with a policy designed for your app and test it in report-only mode:

```nginx
add_header Content-Security-Policy-Report-Only "default-src 'self'; object-src 'none'; base-uri 'self'" always;
```

Review the browser developer console and any reporting endpoint you configured, then allow only the sources the application needs. Move to the enforcing `Content-Security-Policy` header after testing; report-only policies do not block content.

## Validate and inspect the response

Check the configuration and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
curl -I https://example.com
```

Confirm the expected headers appear on the response. If a nested location defines its own `add_header` directives, verify that it still sends the policies you intended.

## Quick check

What does `always` change in an `add_header` directive?

<details>
  <summary>Show the answer</summary>

  It adds the header regardless of the response status code.
</details>

**Next:** Day 24 — Protect a route with HTTP Basic Authentication.
