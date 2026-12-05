---
title: "Day 5: Domains, DNS, and server_name"
description: "See how DNS points a domain to a server and how Nginx uses server_name to choose a site."
---

## Domain name, DNS, and Nginx

These are related, but they do different jobs:

- A **domain name** is the readable name a visitor enters, such as `example.com`.
- **DNS** helps a client find the IP address associated with that name. An `A` record maps a name to an IPv4 address; an `AAAA` record maps it to an IPv6 address. [RFC 1034 introduces the Domain Name System](https://www.rfc-editor.org/rfc/rfc1034).
- Nginx's **`server_name`** directive tells a server block which host names it should handle. It does not create DNS records or point a domain to your machine. [Nginx server names](https://nginx.org/en/docs/http/server_names.html)

## What happens when someone visits a domain?

```text
Browser looks up the domain with DNS
        ↓
DNS returns an IP address
        ↓
Browser connects to that IP and sends the requested host name
        ↓
Nginx matches the request to a listening server block and server_name
```

Nginx first considers the address and port it is listening on, then uses the request's host name to select a matching `server` block. If no name matches, Nginx uses the default server for that address and port. [How Nginx processes a request](https://nginx.org/en/docs/http/request_processing.html)

## Set a server name

Update the Day 4 demo server block so it recognizes a domain name:

```nginx
server {
    listen 8080;
    server_name nginx-demo.test www.nginx-demo.test;

    root /var/www/nginx-demo;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

`server_name` can list more than one name. Here, both the bare name and the `www` name match the same site.

## Try the name locally

You can test Nginx's host-name matching without changing DNS or editing your hosts file. Send the host name in the HTTP request:

```bash
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080
```

If the Day 4 files and config are still in place, the response should include the page content and an HTTP status such as `200 OK`. This tests Nginx's `server_name` selection; it does **not** test public DNS.

## Point a real domain to a server

For a public website, configure DNS at the provider that hosts your domain. Usually, an `A` record points the name to the server's public IPv4 address; an `AAAA` record can point it to a public IPv6 address. Then configure the same domain in Nginx's `server_name`. DNS changes can take time to appear everywhere because resolvers cache answers.

## Quick check

Does adding a name to `server_name` make that domain resolve to the server's IP?

<details>
  <summary>Show the answer</summary>

  No. DNS must point the domain to the server. `server_name` only helps Nginx choose which site configuration handles the request.
</details>

**Next:** Day 6 — How Nginx chooses a server block.
