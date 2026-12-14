---
title: "Day 14: HTTPS and TLS Certificates"
description: "Configure an Nginx HTTPS server with a certificate and private key, and understand what each file does."
---

## HTTP and HTTPS

HTTPS protects the connection between a browser and a website using TLS. During the TLS handshake, the server presents a certificate so the browser can check that it is connecting to the domain named in the certificate. The connection is encrypted after the handshake succeeds.

## Certificate and private key

- The **certificate** is sent to visitors. It identifies the site's domain and is usually issued by a certificate authority trusted by browsers.
- The **private key** proves the server controls the certificate. Keep it on the server with restricted access; never publish it or put it in a public repository.

The certificate must cover the domain in `server_name`, be valid, and include the certificate chain provided by its issuer. File names and paths depend on how the certificate was issued.

## Configure an HTTPS server block

After you have a certificate and its matching private key, configure Nginx to listen for HTTPS on port `443`:

```nginx
server {
    listen 443 ssl;
    server_name example.com www.example.com;

    ssl_certificate     /etc/ssl/certs/example.com.fullchain.pem;
    ssl_certificate_key /etc/ssl/private/example.com.key;

    ssl_protocols TLSv1.2 TLSv1.3;

    root /var/www/example;
    index index.html;
}
```

- `listen 443 ssl` enables TLS for this listener.
- `ssl_certificate` points to the certificate file. For many issuers this should be the full chain file.
- `ssl_certificate_key` points to the matching private key.
- `server_name` should match the domain names covered by the certificate.

These directives are part of Nginx's HTTPS configuration. [Official HTTPS server guide](https://nginx.org/en/docs/http/configuring_https_servers.html)

## Test and reload Nginx

Check that Nginx can read the certificate and key and that the configuration syntax is valid:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Then test the HTTPS endpoint:

```bash
curl -I https://example.com
```

Use your own domain in place of `example.com`. The domain's DNS must point to this server, the certificate must be valid for it, and network access to port `443` must be allowed.

## Common certificate errors

- **Name mismatch:** the URL's domain isn't listed in the certificate.
- **Expired or untrusted certificate:** renew or replace the certificate with one trusted by clients.
- **Nginx cannot load the key:** verify the configured path and make sure the Nginx master process can read the key without making it publicly readable.
- **Incomplete chain:** use the certificate file and chain provided by the issuer in the required order.

For multiple HTTPS server blocks on one IP address, Nginx can use TLS Server Name Indication (SNI) to select the certificate during the handshake. [Nginx HTTPS and SNI](https://nginx.org/en/docs/http/configuring_https_servers.html#name_based_https_servers)

## Quick check

Which file must remain secret: the certificate or the private key?

<details>
  <summary>Show the answer</summary>

  The private key.
</details>

**Next:** Day 15 — HTTP to HTTPS redirects.
