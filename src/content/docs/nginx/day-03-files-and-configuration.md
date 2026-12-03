---
title: "Day 3: Nginx Files and Configuration Structure"
description: "Find Nginx's main configuration file and understand directives, contexts, and included configuration files."
---

## Where is Nginx configured?

Nginx reads its settings from a main configuration file named `nginx.conf`. Its location depends on how Nginx was installed. Common locations include:

- `/etc/nginx/nginx.conf` on many Linux package installations.
- `/usr/local/nginx/conf/nginx.conf` for a typical source installation.
- `/usr/local/etc/nginx/nginx.conf` on some systems.

To find the active path on your machine, run:

```bash
nginx -t
```

The output reports the configuration file Nginx tested. It also checks the configuration syntax and whether referenced files can be opened. [Nginx command-line options](https://nginx.org/en/docs/switches.html)

## Common folders on Ubuntu and Debian

Package layouts vary, but a common Ubuntu/Debian layout includes:

| Path | Typical purpose |
| --- | --- |
| `/etc/nginx/nginx.conf` | Main configuration file |
| `/etc/nginx/conf.d/` | Extra configuration files, commonly ending in `.conf` |
| `/etc/nginx/sites-available/` | Site configurations stored on disk |
| `/etc/nginx/sites-enabled/` | Site configurations enabled for use, often linked from `sites-available` |
| `/var/log/nginx/` | Access and error logs |

These paths are distribution conventions, not universal Nginx paths. Read the `include` lines in the main configuration to see which extra files are actually loaded.

## Directives and contexts

Nginx configuration is made from **directives**. A simple directive ends with a semicolon. A **context** is a block surrounded by braces that can contain other directives. The `events`, `http`, `server`, and `location` blocks are common contexts. [Official guide to the configuration file structure](https://nginx.org/en/docs/beginners_guide.html#conf_structure)

```nginx
worker_processes auto; # A simple directive

events {
    worker_connections 1024;
}

http {
    server {
        listen 80;

        location / {
            root /var/www/html;
        }
    }
}
```

This shows the nesting: `events` and `http` are at the top level; `server` is inside `http`; and `location` is inside `server`. A `#` starts a comment.

## Include files

The `include` directive loads directives from another file or from files matched by a pattern. This lets a main config stay smaller while site settings live in separate files. For example:

```nginx
include /etc/nginx/conf.d/*.conf;
```

An included file is parsed as part of the location where the `include` directive appears. Check the actual include paths in your `nginx.conf`; don't assume every folder is loaded.

## Safe inspection commands

```bash
nginx -t
nginx -T
```

`nginx -t` checks the configuration. `nginx -T` also prints the full configuration Nginx loads, including included files. The output may contain internal paths or settings, so review it before sharing.

## Quick check

What is the difference between a directive and a context?

<details>
  <summary>Show the answer</summary>

  A directive is a setting such as `worker_processes auto;`. A context is a brace-delimited block such as `http { ... }` that contains other directives or contexts.
</details>

**Next:** Day 4 — The `server` block and serving a basic website.
