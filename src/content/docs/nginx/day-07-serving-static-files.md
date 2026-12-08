---
title: "Day 7: Serving Static Files and Setting a Document Root"
description: "Use Nginx's root and index directives to serve HTML, CSS, JavaScript, and image files."
---

## What are static files?

Static files are files Nginx can send directly without asking an application to generate a response. Common examples are HTML pages, CSS stylesheets, JavaScript files, and images. Nginx maps the request URI to a file on disk and returns that file. [Nginx Beginner’s Guide: Serving Static Content](https://nginx.org/en/docs/beginners_guide.html#static)

## Set the document root

The **document root** is the directory where the site's files are stored. In Nginx, the `root` directive sets this directory. For the Day 4 demo site, use:

```nginx
server {
    listen 8080;
    server_name nginx-demo.test;

    root /var/www/nginx-demo;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

With this root, Nginx adds the request URI to `/var/www/nginx-demo` to find the requested file:

| Request URI | File Nginx looks for |
| --- | --- |
| `/` | `/var/www/nginx-demo/index.html` |
| `/styles.css` | `/var/www/nginx-demo/styles.css` |
| `/images/logo.svg` | `/var/www/nginx-demo/images/logo.svg` |

The `index` directive tells Nginx which file to serve when a request is for a directory, such as `/`. `try_files` checks whether the requested file or directory exists and returns `404` if neither does.

## Add a stylesheet and image

The demo site can include a stylesheet and an image just like a normal website:

```html
<link rel="stylesheet" href="/styles.css">
<img src="/images/logo.svg" alt="Demo logo">
```

Create the files under the document root so their paths match the URLs:

```bash
sudo mkdir -p /var/www/nginx-demo/images
sudo tee /var/www/nginx-demo/styles.css >/dev/null <<'EOF'
body {
    font-family: sans-serif;
    max-width: 48rem;
    margin: 3rem auto;
    padding: 0 1rem;
}
EOF
sudo tee /var/www/nginx-demo/images/logo.svg >/dev/null <<'EOF'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40">
  <rect width="120" height="40" rx="8" fill="#009639"/>
  <text x="60" y="27" text-anchor="middle" font-family="sans-serif" font-size="20" fill="white">NGINX</text>
</svg>
EOF
```

Keep the same document root for every file. If a file is saved somewhere else, Nginx won't find it at the URL shown in the table.

## Test the files

Check the HTML page, CSS file, and image. The `Host` header selects the demo server block used in the previous lessons:

```bash
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080/
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080/styles.css
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080/images/logo.svg
```

Each request should return `200 OK`. If one returns `404`, check that the file exists at the matching path under `/var/www/nginx-demo` and that Nginx can read it.

## Quick check

With `root /var/www/nginx-demo;`, where does Nginx look for a request to `/images/logo.svg`?

<details>
  <summary>Show the answer</summary>

  `/var/www/nginx-demo/images/logo.svg`
</details>

**Next:** Day 8 — Location rules and URL matching.
