---
title: "Day 19: Proxy WebSocket Connections"
description: "Configure Nginx to forward the WebSocket upgrade handshake and keep long-lived connections open."
---

## How WebSocket proxying works

A browser starts a WebSocket connection with an HTTP request that asks to switch protocols. Nginx must forward the `Upgrade` and `Connection` headers to the application. These are hop-by-hop headers, so Nginx does not pass them automatically. When the upstream replies with `101 Switching Protocols`, Nginx can tunnel data between the client and application. [Nginx WebSocket proxying](https://nginx.org/en/docs/http/websocket.html)

## Configure an upgrade-aware connection header

Add a `map` in the `http` context. The value is `upgrade` when the client requests an upgrade, and `close` otherwise:

```nginx
map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      close;
}
```

Then put these directives in the server block that handles your WebSocket route:

```nginx
location /socket/ {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection $connection_upgrade;
    proxy_set_header Host $host;
    proxy_read_timeout 1h;
}
```

The explicit `proxy_http_version 1.1` supports older Nginx releases; the current default changed in Nginx 1.29.7. `proxy_read_timeout` controls how long Nginx waits between reads from the upstream. Choose a value that fits the app's heartbeat behavior. The upstream can also send periodic ping frames to keep an idle connection alive.

## Test the handshake

Check and reload the configuration:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Test with the application or a WebSocket client. A successful handshake returns `101 Switching Protocols`. If it fails, check that the app is listening on the configured address and that the proxy location matches the WebSocket path. A plain `curl -I` request does not perform a complete WebSocket handshake.

## Quick check

Which two request headers must Nginx explicitly forward to the upstream for protocol upgrade?

<details>
  <summary>Show the answer</summary>

  `Upgrade` and `Connection`.
</details>

**Next:** Day 20 — Upstream timeouts and response buffering.
