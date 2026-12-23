---
title: "Day 22: Restrict Access with Nginx"
description: "Use Nginx allow and deny rules to protect private routes, and reduce version disclosure with a simple safe default."
---

## Restrict a private route by IP address

The Nginx access module can allow or deny a request based on a client IP address or network. A common use is to restrict an internal route such as an admin page:

```nginx
location /admin/ {
    allow 203.0.113.10;
    allow 198.51.100.0/24;
    deny all;

    proxy_pass http://127.0.0.1:3000;
}
```

Replace these documentation-only example addresses with the real, stable addresses or CIDR ranges that should have access. Nginx checks rules in order and applies the first matching rule. Here it allows the listed clients, then denies everyone else. The `allow` and `deny` directives are available in `http`, `server`, and `location` contexts. [Nginx access module](https://nginx.org/en/docs/http/ngx_http_access_module.html)

## Check proxy and VPN behavior

The address Nginx sees may belong to a load balancer, CDN, VPN, or another proxy. Test from the same network path your users will use. If Nginx is behind a trusted proxy, configure real client IP handling only for the proxy's known address ranges before applying IP rules. Never trust a client-supplied forwarded IP header from arbitrary sources.

IP rules are a network gate; they do not replace authentication or authorization in the application. For sensitive admin pages, keep application login and role checks enabled as well.

## Hide the Nginx version

Inside the `http` block, you can turn off the Nginx version in error pages and the `Server` response header:

```nginx
http {
    server_tokens off;

    # Keep the existing server blocks below.
}
```

This reduces version detail sent to clients, but it does not patch or secure Nginx by itself. Keep Nginx and the operating system updated. [Nginx `server_tokens` directive](https://nginx.org/en/docs/http/ngx_http_core_module.html#server_tokens)

## Validate and test

After adding an access rule, test the configuration and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Test the route from an allowed network and from a network that should be blocked. A blocked request should receive `403 Forbidden`. Keep a way to recover server access before applying rules that could block your own admin connection.

## Quick check

In this sequence, what does `deny all;` do after the allowed networks?

<details>
  <summary>Show the answer</summary>

  It rejects clients that did not match an earlier `allow` rule.
</details>

**Next:** Day 23 — Add security headers to Nginx responses.
