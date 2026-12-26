---
title: "Day 24: Protect a Route with Basic Authentication"
description: "Add an HTTP Basic Authentication prompt to a private Nginx route and store password hashes outside the public site root."
---

## When can Basic Authentication help?

Nginx can require a username and password before serving a route. This can add a simple access gate to a staging site, preview, or internal tool. It does not replace application login, permissions, or a secure password-management system.

Basic Authentication encodes credentials for the HTTP request; it does not encrypt them. Use it only over HTTPS so credentials are protected in transit. [Nginx Basic Authentication module](https://nginx.org/en/docs/http/ngx_http_auth_basic_module.html)

## Create a password file

On Ubuntu or Debian, install `htpasswd` if it is not already available:

```bash
sudo apt update
sudo apt install apache2-utils
```

Create a password file outside the website's public document root. The command prompts for the password so it does not need to appear in shell history:

```bash
sudo htpasswd -c /etc/nginx/.htpasswd previewuser
```

The `-c` option creates the file. Do not use `-c` when adding another user to an existing file, because it creates a new file and replaces the old contents. Restrict file permissions so only the Nginx master process or an authorized group can read it, according to your system's service configuration.

## Require credentials for one route

Add these directives to the HTTPS site's server block:

```nginx
location /preview/ {
    auth_basic "Private preview";
    auth_basic_user_file /etc/nginx/.htpasswd;
}
```

Nginx returns `401 Unauthorized` and asks the client for credentials. After successful validation, it can serve the request normally. For other paths, authentication remains unchanged because the directives are scoped to `/preview/`.

## Validate and test

Test the configuration and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Check that an unauthenticated request is challenged:

```bash
curl -i https://example.com/preview/
```

Then test with the username; curl will prompt for the password:

```bash
curl -i -u previewuser https://example.com/preview/
```

The first request should receive `401`. The second should receive the response for the protected route if the credentials are valid. Do not put a real password directly in the command line.

## Quick check

Why must Basic Authentication be used over HTTPS?

<details>
  <summary>Show the answer</summary>

  Basic Authentication encodes credentials but does not encrypt them; HTTPS protects them in transit.
</details>

**Next:** Day 25 — Limit request body size for uploads.
