---
title: "Day 20: Proxy Timeouts and Response Buffering"
description: "Tune upstream connection, send, and read timeouts, and choose when to stream responses instead of buffering them."
---

## Know which timeout you are changing

Nginx has separate timeouts for different parts of a proxied request. Add them inside the relevant `location` or `server` block:

```nginx
location /api/reports/ {
    proxy_pass http://127.0.0.1:3000;

    proxy_connect_timeout 5s;
    proxy_send_timeout 30s;
    proxy_read_timeout 90s;
}
```

- `proxy_connect_timeout` limits the time to establish a connection to the upstream. Nginx notes that this timeout usually cannot exceed 75 seconds.
- `proxy_send_timeout` limits the idle time between writes while Nginx sends the request to the upstream.
- `proxy_read_timeout` limits the idle time between reads from the upstream. It is not a maximum duration for the entire response; a response that keeps sending data can take longer.

These are inactivity timeouts between operations, not a single end-to-end timer. Raising them can accommodate slow work, but it also keeps connections open longer. Investigate why the upstream is slow before increasing values broadly. [Nginx proxy module timeouts](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)

## Understand response buffering

With `proxy_buffering on` (the default), Nginx reads the upstream response into memory buffers and may use temporary files before sending data to the client. This can let the upstream finish sooner even when the client reads slowly.

For a streaming endpoint such as server-sent events, buffering can delay updates. Turn it off only for that route:

```nginx
location /events/ {
    proxy_pass http://127.0.0.1:3000;
    proxy_buffering off;
    proxy_read_timeout 1h;
}
```

With buffering disabled, Nginx passes data to the client as it arrives and reads less far ahead from the upstream. Keep the route-specific timeout aligned with the stream's heartbeat interval. The upstream can also control buffering with `X-Accel-Buffering` unless that header is ignored in the Nginx configuration.

## Test and observe

Validate and reload Nginx after editing:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Use the endpoint and client behavior that normally trigger the issue. Check the error log for messages such as upstream timeouts and compare Nginx timings with application logs. A timeout setting cannot fix an upstream process that is stopped or unreachable.

## Quick check

Does `proxy_read_timeout` set a maximum time for the whole response?

<details>
  <summary>Show the answer</summary>

  No. It sets the allowed idle time between successive reads from the upstream.
</details>

**Next:** Day 21 — Troubleshoot 502 and 504 responses.
