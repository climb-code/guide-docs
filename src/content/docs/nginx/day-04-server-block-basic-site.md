---
title: "Day 4: Server Blocks and Your First Website"
description: "Create an Nginx server block that serves a simple HTML page from a local folder."
---

## What is a server block?

A `server` block defines how Nginx handles requests for a particular website. It usually specifies which address or port to listen on, which host name to match, and where the site's files live. A `server` block belongs inside the `http` context. [Nginx Beginner’s Guide](https://nginx.org/en/docs/beginners_guide.html)

## Create a small website

These steps use Ubuntu or Debian package paths and port `8080`, so they can run beside the default site that commonly uses port `80`.

Create a folder and a basic HTML page:

```bash
sudo mkdir -p /var/www/nginx-demo
sudo tee /var/www/nginx-demo/index.html >/dev/null <<'EOF'
<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>My Nginx site</title></head>
  <body><h1>Hello from Nginx!</h1></body>
</html>
EOF
```

## Add a server block

Create a configuration file in the `conf.d` folder:

```bash
sudo tee /etc/nginx/conf.d/nginx-demo.conf >/dev/null <<'EOF'
server {
    listen 8080;
    server_name localhost;

    root /var/www/nginx-demo;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
EOF
```

In this example:

- `listen 8080` tells Nginx to accept requests on port `8080`.
- `server_name localhost` matches requests for the local machine.
- `root` sets the directory where site files are stored. Nginx appends the request URI to this path when finding a file.
- `index index.html` names the file to serve for a directory request such as `/`.
- `try_files` checks for a matching file or directory and returns `404` if neither exists.

The `conf.d` directory is commonly included by Ubuntu/Debian's main Nginx configuration. If your installation uses a different layout, put the server block in a file that your `nginx.conf` includes.

## Check, reload, and open the site

Test the configuration before applying it, then reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Open `http://localhost:8080` in a browser on the server, or check it from a terminal:

```bash
curl http://localhost:8080
```

You should see the HTML for “Hello from Nginx!” in the terminal, and the browser should display the heading.

## Quick check

Which directive tells Nginx the folder that contains this site's files?

<details>
  <summary>Show the answer</summary>

  `root`
</details>

**Next:** Day 5 — Domains, DNS, and the `server_name` setting.
