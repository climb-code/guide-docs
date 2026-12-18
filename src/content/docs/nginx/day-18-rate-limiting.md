---
title: "Day 18: Rate Limiting Requests"
description: "Use Nginx's limit_req module to control request rates, allow small bursts, and return a clear response when clients exceed the limit."
---

## What does rate limiting do?

Rate limiting controls how quickly Nginx processes requests for a chosen key, often a client IP address. It can help protect an endpoint from accidental request spikes and some abusive traffic. It does not replace application-level limits, authentication, or capacity planning.

The Nginx `limit_req` module uses a leaky-bucket method. Requests over the configured average can be delayed; requests beyond the burst allowance are rejected. [Nginx request limiting](https://nginx.org/en/docs/http/ngx_http_limit_req_module.html)

## Define a limit zone

Add a shared memory zone inside the `http` block in `nginx.conf`:

```nginx
http {
    limit_req_zone $binary_remote_addr zone=api_per_ip:10m rate=5r/s;

    # Keep the existing server blocks below.
}
```

This tracks request state by client address and allows an average of five requests per second for each key. `$binary_remote_addr` uses a compact representation of IPv4 or IPv6 addresses. The zone belongs in `http`; it cannot be declared inside a `server` or `location` block.

## Apply the limit to an endpoint

Inside the relevant server block, apply the zone to an API location:

```nginx
location /api/ {
    limit_req zone=api_per_ip burst=10 nodelay;
    limit_req_status 429;

    proxy_pass http://127.0.0.1:3000;
}
```

`burst=10` allows a short burst above the average rate. `nodelay` lets requests within that burst proceed immediately; without it, excess requests are delayed instead. Requests beyond the burst are rejected. `limit_req_status 429` returns “Too Many Requests” for rejected requests.

## Test and observe

Validate and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Send repeated requests to an endpoint that uses the limit and inspect the HTTP status:

```bash
for i in $(seq 1 20); do
  curl -sS -o /dev/null -w '%{http_code}\n' https://example.com/api/status
done
```

Depending on the configured rate, burst, and timing, some requests should receive `429`. Check the error log for rate-limit messages. In a real application, choose a rate that suits normal traffic and provide clients with a useful retry policy.

## Account for proxies

When Nginx sits behind a load balancer or CDN, `$binary_remote_addr` may be the address of that proxy for every request. Configure Nginx to accept real-client IP headers only from known, trusted proxy ranges before using the restored client address as a rate-limit key. Trusting arbitrary forwarded IP headers lets clients choose their own key and bypass per-IP limits. [Nginx real IP module](https://nginx.org/en/docs/http/ngx_http_realip_module.html)

## Quick check

Which directive creates the shared rate-limit zone, and in which configuration context does it belong?

<details>
  <summary>Show the answer</summary>

  `limit_req_zone`, inside the `http` context.
</details>

**Next:** Day 19 — Proxy WebSocket connections.
