---
title: "Day 1: What Is Nginx?"
description: "Learn what Nginx does and how it fits between a browser and a website or application."
---

Nginx (pronounced **engine-x**) is software that handles requests sent to a server. It can serve website files directly, pass requests to an application, or distribute requests across multiple application servers. [The official Nginx overview](https://nginx.org/en/) lists web serving, reverse proxying, caching, and load balancing among its capabilities.

## The basic request path

When someone opens a website, their browser sends a request. Nginx can receive it and decide where it should go:

```text
Browser ──request──> Nginx ──> HTML, CSS, images, and other files
                            └─> Application server
```

If an application server handles the request, Nginx can pass the request to it and return its response to the browser. This is called **reverse proxying**. [The Nginx Beginner’s Guide](https://nginx.org/en/docs/beginners_guide.html) walks through serving static content and setting up a proxy server.

## Three common roles

- **Web server:** returns static files such as HTML pages, stylesheets, scripts, and images.
- **Reverse proxy:** forwards requests to an application server and sends the response back to the visitor.
- **Load balancer:** distributes requests among several application servers. Nginx supports methods such as round robin and least connections. [Nginx load balancing](https://nginx.org/en/docs/http/load_balancing.html)

## A simple analogy

Think of Nginx as a front desk. Visitors arrive at one place, and Nginx either gives them the file they asked for or directs their request to the application that can handle it.

## Remember

Nginx sits between visitors and website resources. Depending on its configuration, it can serve content itself or route requests elsewhere.

## Quick check

If Nginx receives a browser request and forwards it to an application running behind it, what role is Nginx playing?

<details>
  <summary>Show the answer</summary>

  It is acting as a **reverse proxy**.
</details>

**Next:** Day 2 — Installing Nginx and checking its status.
