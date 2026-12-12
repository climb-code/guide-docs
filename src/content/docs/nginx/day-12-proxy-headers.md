---
title: "Day 12: Proxy Settings and Forwarded Headers"
description: "Configure Nginx to pass requests to an application and include useful client and request details in forwarded headers."
---

## What happens in a reverse proxy?

Nginx receives a browser request and passes it to an application server. The application sends a response back through Nginx to the browser. Nginx is the **reverse proxy** in this flow.

```text
Browser → Nginx → Application server
Browser ← Nginx ← Application server
```

## Point Nginx to an application

Suppose an application is listening on `127.0.0.1:3000`. Put a proxy location in the app's `server` block:

```nginx
server {
    listen 8080;
    server_name nginx-demo.test;

    location / {
        proxy_pass http://127.0.0.1:3000;
    }
}
```

`proxy_pass` names the protocol and address of the server that should receive the request. Here, Nginx passes the original request path to the local application. [Nginx proxy module](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass)

## Forward the original request details

By default, Nginx changes some request headers when sending a request to an upstream server. Add `proxy_set_header` directives to pass the original host and information about the client's connection:

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;

    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

- `Host $host` sends the requested host name, such as `nginx-demo.test`.
- `X-Real-IP $remote_addr` sends the client address that connected to Nginx.
- `X-Forwarded-For $proxy_add_x_forwarded_for` appends the connecting client's address to the existing `X-Forwarded-For` value.
- `X-Forwarded-Proto $scheme` tells the app whether the original request reached Nginx over HTTP or HTTPS.

The `proxy_set_header` directive sets or changes a request header sent to the upstream server. [Nginx `proxy_set_header` reference](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_set_header)

## Test and reload

The application must be running on port `3000` for a real proxy request to succeed. After editing the Nginx configuration, test and reload it:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Then send a request through Nginx:

```bash
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080/
```

If the app is stopped or listening on a different port, Nginx will usually return a `502 Bad Gateway`; check the error log and confirm the app's address and port.

## Trust forwarded headers carefully

An app behind Nginx can use forwarded headers to learn about the original request. Configure the app to trust those headers only when the request came through a trusted proxy. A client can send its own `X-Forwarded-For` header, so the app should not treat arbitrary forwarded values as verified client addresses.

## Quick check

Which header tells the app whether the original visitor used HTTP or HTTPS to reach Nginx?

<details>
  <summary>Show the answer</summary>

  `X-Forwarded-Proto`
</details>

**Next:** Day 13 — Load balancing across multiple application servers.
