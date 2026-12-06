---
title: "Day 6: How Nginx Chooses a Server Block"
description: "Understand how Nginx uses the listen address, port, Host header, and default_server to select a server block."
---

## Why can one Nginx server host multiple sites?

Several `server` blocks can listen on the same IP address and port. Nginx first narrows the choices to blocks listening on the destination address and port. For an HTTP request, it then compares the request's `Host` header with the `server_name` values in those blocks. [Official request processing guide](https://nginx.org/en/docs/http/request_processing.html)

```text
Request arrives at 127.0.0.1:8080
        ↓
Nginx finds server blocks listening on that address and port
        ↓
Nginx compares the request's Host header with server_name values
        ↓
Matching server block handles the request
```

## A matching server block

Suppose these two server blocks are in the configuration. They both listen on port `8080`, but have different names:

```nginx
server {
    listen 8080;
    server_name nginx-demo.test www.nginx-demo.test;

    root /var/www/nginx-demo;
    index index.html;
}

server {
    listen 8080 default_server;
    server_name "";

    return 200 "Fallback server\n";
}
```

The first block serves the demo site when the request host is `nginx-demo.test` or `www.nginx-demo.test`. The second block is explicitly the default for requests to port `8080` that do not match another configured name. The default server belongs to an address and port pair, not to a particular domain name. [Nginx request processing](https://nginx.org/en/docs/http/request_processing.html)

If you don't set `default_server`, Nginx uses the first server block configured for that address and port as the default. Explicitly setting it makes the fallback easier to identify.

## Test host-name selection locally

You can set the `Host` header with `curl`; this does not require public DNS:

```bash
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080/
```

This request matches the site block and returns the page from `/var/www/nginx-demo`.

Try an unknown host:

```bash
curl -i -H 'Host: unknown.test' http://127.0.0.1:8080/
```

This request has no matching `server_name`, so it gets the fallback response.

After changing a configuration file, test it and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

## A few things to remember

- The request must reach the right IP address and port before Nginx can choose among their server blocks.
- `server_name` is compared with the HTTP `Host` header.
- If no name matches, the default server for that address and port handles the request.
- With HTTPS, the TLS handshake includes a server-name hint called SNI before the HTTP request arrives; we’ll cover that with HTTPS later.

## Quick check

Two server blocks listen on port `8080`. A request's `Host` header matches neither block. Which block handles it?

<details>
  <summary>Show the answer</summary>

  The default server for that address and port. It is the block marked `default_server`, or the first one configured for that address and port when none is marked.
</details>

**Next:** Day 7 — Serving static files and setting a document root.
