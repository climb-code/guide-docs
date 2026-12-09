---
title: "Day 8: Location Rules and URL Matching"
description: "Learn how Nginx matches request paths to location blocks, from exact paths to prefix and regular-expression rules."
---

## What does a `location` block do?

Inside a `server` block, `location` blocks let Nginx handle different request paths in different ways. For example, a site can have one rule for its home page, another for images, and a fallback rule for other files.

## Common location types

| Form | Match style | Example |
| --- | --- | --- |
| `location = /health` | Exact URI match | Only `/health` |
| `location /images/` | Prefix match | Paths starting with `/images/` |
| `location ^~ /images/` | Preferred prefix | Longest matching prefix; skip regex checks |
| `location ~ \.css$` | Case-sensitive regex | Paths ending in `.css` |
| `location ~* \.(css\|js)$` | Case-insensitive regex | Paths ending in `.css` or `.js`, in any case |

Nginx checks exact matches first. Otherwise it remembers the longest matching prefix. It then checks regular-expression locations in the order they appear; the first matching regex wins. If none matches, it uses the remembered prefix. A longest prefix marked `^~` skips the regex checks. [Official `location` directive reference](https://nginx.org/en/docs/http/ngx_http_core_module.html#location)

## Example for the demo site

Place these locations inside the Day 4/Day 6 demo site's `server` block, where `root` is set to `/var/www/nginx-demo`:

```nginx
location = /health {
    return 200 "OK\n";
}

location ^~ /images/ {
    try_files $uri =404;
}

location ~* \.(css|js|svg|png|jpe?g)$ {
    try_files $uri =404;
}

location / {
    try_files $uri $uri/ =404;
}
```

Here is how these example requests are handled:

| Request path | Matching rule |
| --- | --- |
| `/health` | Exact match, `location = /health` |
| `/images/logo.svg` | Prefix match `^~ /images/`; regex checks are skipped |
| `/styles.css` | Case-insensitive file-extension regex |
| `/unknown` | General prefix `location /`; returns `404` if the file is missing |

Because `root` is set on the `server` block, these locations use `/var/www/nginx-demo` to find files unless another `root` is set.

## Test the rules

After editing the configuration, check its syntax and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Send requests to the demo server using its host name:

```bash
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080/health
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080/styles.css
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080/unknown
```

The health path should return `200 OK`, the stylesheet should return `200 OK` if it exists, and the missing path should return `404 Not Found`.

## Quick check

For `/images/logo.svg`, what does the `^~` modifier do in the example?

<details>
  <summary>Show the answer</summary>

  It makes the matching longest prefix win without checking the regular-expression locations afterward.
</details>

**Next:** Day 9 — Logs: access logs and error logs.
