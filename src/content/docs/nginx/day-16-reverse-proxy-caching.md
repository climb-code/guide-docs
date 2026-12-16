---
title: "Day 16: Reverse Proxy Caching"
description: "Configure a basic Nginx proxy cache, understand cache keys and bypass rules, and check whether a response came from cache."
---

## What does a proxy cache do?

When Nginx proxies a request to an application, it can store eligible responses and reuse them for later requests. This can reduce repeated work for the application and make responses faster. Caching is appropriate only when the response can safely be reused for another request; personalized pages and account data usually should not be shared through a public cache.

## Define a cache zone

Create a cache directory that the Nginx worker processes can write to. On common Ubuntu and Debian package installs, the `www-data` account is used; check your installation's worker user and adjust ownership as needed.

```bash
sudo install -d -o www-data -g www-data /var/cache/nginx/app
```

In the `http` context of `nginx.conf`, define a shared memory zone and on-disk cache path. Add this alongside the existing `server` blocks, not inside one:

```nginx
proxy_cache_path /var/cache/nginx/app
    levels=1:2
    keys_zone=app_cache:10m
    max_size=1g
    inactive=60m
    use_temp_path=off;
```

`keys_zone` names the cache and reserves shared memory for cache keys and metadata. `max_size` limits the cache disk space, and `inactive` removes entries that have not been accessed for the specified time. The cache directory must be writable by the Nginx worker processes. See the [Nginx proxy cache directives](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_cache_path).

## Enable caching for suitable responses

Add caching to a reverse-proxy location only after confirming the application sends suitable cache headers and the response is safe to reuse:

```nginx
location /public/ {
    proxy_pass http://app_servers;
    proxy_cache app_cache;
    proxy_cache_methods GET HEAD;
    proxy_cache_valid 200 10m;
    proxy_cache_valid 404 1m;
    add_header X-Cache-Status $upstream_cache_status always;
}
```

This example caches successful `200` responses for ten minutes and `404` responses for one minute. Nginx also observes upstream cache-control headers, such as `Cache-Control: no-cache` and `Set-Cookie`; do not add directives to ignore those headers unless you have carefully designed and reviewed the consequences. The status header is useful for learning and debugging; remove it or restrict it if you do not want to expose cache behavior publicly.

The cache key must distinguish responses that differ. By default, Nginx uses the request scheme, request method, and request URI. If the upstream varies content by host or another request attribute, configure a suitable key. Do not cache authenticated or user-specific content in a shared cache unless you have explicit, tested rules to prevent one user receiving another user's response.

## Bypass cache for requests that should be fresh

For example, define a bypass for requests carrying an authorization header or a session cookie, then use the same variable for bypassing the cache and preventing storage:

```nginx
map "$http_authorization:$http_cookie" $skip_app_cache {
    default 1;
    ":"     0;
}
```

Place this `map` in the `http` context. Then add these directives to the relevant proxy location:

```nginx
proxy_cache_bypass $skip_app_cache;
proxy_no_cache     $skip_app_cache;
```

The `map` above skips caching whenever either an `Authorization` header or any cookie is present. This conservative example can also skip benign cookies; refine it only when you know which cookies affect the response. Nginx's [proxy cache guide](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_cache_bypass) explains bypass and no-cache behavior.

## Validate and observe

Check the configuration, reload, and request a cacheable public URL twice:

```bash
sudo nginx -t
sudo systemctl reload nginx
curl -I https://example.com/public/catalog
curl -I https://example.com/public/catalog
```

With `X-Cache-Status` enabled, responses may show `MISS` on the first request and `HIT` on a later request. `BYPASS`, `EXPIRED`, or `REVALIDATED` can also appear depending on headers and cache state. A `HIT` means Nginx served a stored response; verify that the response is still correct and never contains another user's private data.

## Quick check

Which directive names the shared cache zone inside a proxy location?

<details>
  <summary>Show the answer</summary>

  `proxy_cache`
</details>

**Next:** Day 17 — Response compression with gzip.
