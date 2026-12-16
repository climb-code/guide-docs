---
title: "Day 11: Reverse Proxy Basics"
description: "Send requests from Nginx to a backend application with proxy_pass and understand the request path."
---

## What is a reverse proxy?

A reverse proxy accepts requests from visitors and forwards them to an application server. The application can listen on a private address while Nginx handles the public connection and sends the response back to the visitor.

```text
Browser → Nginx → Application on 127.0.0.1:3000
Browser ← Nginx ← Application
```

## Configure a proxy location

Suppose a web application is already running on the same machine and listening on `127.0.0.1:3000`. Put a `proxy_pass` directive inside a location in the site's `server` block:

```nginx
server {
    listen 8080;
    server_name nginx-demo.test;

    location / {
        proxy_pass http://127.0.0.1:3000;
    }
}
```

With no URI after the upstream address, Nginx passes the request URI through to the application. For example, a request for `/products?id=42` is sent to the upstream with that path and query string. When a URI is included in `proxy_pass`, Nginx has different URI replacement behavior; see the [official `proxy_pass` reference](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass).

The application must be listening at the address and port in `proxy_pass`. Binding a local-only application to `127.0.0.1` means other machines cannot connect to it directly, while Nginx on the same machine can. If the app runs in another container or host, use an address reachable from the Nginx process.

## Test the proxy

Check the configuration and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Send a request to the Nginx listener, including the host name expected by the server block:

```bash
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080/products?id=42
```

If Nginx returns `502 Bad Gateway`, check whether the application is running, whether it is listening on the configured address and port, and whether Nginx can connect to it. The Nginx error log usually includes more detail.

## Quick check

Which directive tells Nginx the address of the application server?

<details>
  <summary>Show the answer</summary>

  `proxy_pass`
</details>

**Next:** Day 12 — Proxy settings and forwarded headers.
