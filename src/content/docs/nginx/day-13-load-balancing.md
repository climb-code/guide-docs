---
title: "Day 13: Load Balancing Across Multiple Servers"
description: "Use an Nginx upstream group to distribute requests across multiple application instances."
---

## Why use a load balancer?

When the same application runs in more than one place, Nginx can distribute requests among those instances. This can help share traffic and keep an application available if a backend server stops responding. A load balancer does not copy application data between servers; the instances still need compatible app versions and shared or coordinated data where required.

## Define an upstream group

An `upstream` block names the group of application servers. Define it inside the `http` context, alongside your `server` blocks:

```nginx
http {
    upstream app_servers {
        server 127.0.0.1:3001;
        server 127.0.0.1:3002;
    }

    server {
        listen 8080;
        server_name nginx-demo.test;

        location / {
            proxy_pass http://app_servers;
        }
    }
}
```

If your `nginx.conf` already has an `http { ... }` block, place the `upstream` and `server` blocks inside it; do not add a second `http` block. The app instances must be running and listening on the configured ports.

When no method is specified, Nginx uses **round robin**: requests are distributed across the group in turn. [Nginx HTTP load balancing](https://nginx.org/en/docs/http/load_balancing.html)

## Choose a load-balancing method

For many basic setups, the default round-robin method is enough. Nginx also supports other methods:

### Least connections

Use `least_conn` when requests take different amounts of time and you want new requests sent to the backend with fewer active connections:

```nginx
upstream app_servers {
    least_conn;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
}
```

### IP hash

Use `ip_hash` when requests from the same client IP should tend to go to the same backend:

```nginx
upstream app_servers {
    ip_hash;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
}
```

These are alternative strategies. Choose one strategy for the group; session state should ideally be stored in a shared session store rather than relying only on a client repeatedly reaching one instance.

## Apply and observe the configuration

Check the config and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

If both sample applications return a different marker in their response, send several requests through Nginx to see traffic reach both instances:

```bash
curl -H 'Host: nginx-demo.test' http://127.0.0.1:8080/
```

Repeat the command. A particular request is not guaranteed to alternate backends under every setup, especially if connections are reused or another strategy is configured. Check the access logs on the app instances to see which one handled each request.

## Quick check

Which method sends the next request to the backend with the fewest active connections?

<details>
  <summary>Show the answer</summary>

  `least_conn`
</details>

**Next:** Day 14 — HTTPS and TLS certificates.
