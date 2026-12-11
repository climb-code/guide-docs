---
title: "Day 9: Access Logs and Error Logs"
description: "Find Nginx access and error logs, understand what they contain, and use them to investigate requests."
---

## Two logs, two purposes

- The **access log** records HTTP requests Nginx processes. A line commonly includes the client address, request, response status, response size, referrer, and user agent.
- The **error log** records operational messages and problems, such as configuration issues, missing files, or trouble connecting to an upstream server.

Nginx controls request logging with `access_log` and its format with `log_format`. Error messages are controlled with `error_log`. [Access log module](https://nginx.org/en/docs/http/ngx_http_log_module.html) · [Nginx core module](https://nginx.org/en/docs/ngx_core_module.html#error_log)

## Common paths on Ubuntu and Debian

Package installations commonly write logs here:

| File | What it contains |
| --- | --- |
| `/var/log/nginx/access.log` | HTTP request entries |
| `/var/log/nginx/error.log` | Nginx warnings and errors |

Paths can differ by operating system or installation method. To see the active logging directives, inspect the loaded configuration:

```bash
sudo nginx -T 2>&1 | grep -E 'access_log|error_log'
```

## Watch the logs while testing

In one terminal, follow the access log:

```bash
sudo tail -f /var/log/nginx/access.log
```

In another terminal, follow the error log:

```bash
sudo tail -f /var/log/nginx/error.log
```

Then send a request to the demo site:

```bash
curl -i -H 'Host: nginx-demo.test' http://127.0.0.1:8080/
```

The access log should show the request and its status code. Press `Ctrl+C` to stop following a log.

## Read an access log entry

A typical combined-format line resembles this:

```text
127.0.0.1 - - [11/Dec/2026:10:30:00 +0000] "GET / HTTP/1.1" 200 615 "-" "curl/8.0"
```

Useful fields include:

- `GET / HTTP/1.1` — method, requested path, and HTTP version.
- `200` — response status. `404` means the requested resource was not found; `502` often points to an upstream or proxy connection problem.
- `615` — response body size in bytes.
- `curl/8.0` — user agent that made the request.

The exact fields depend on the configured `log_format`. Nginx's built-in `combined` format includes common request details.

## Use the right log for the symptom

- A **404** is usually visible in the access log. It means Nginx handled the request but did not find the requested resource (or a configured route returned that status).
- A **502** appears in the access log as a response status; the error log often gives more detail when Nginx could not connect to an upstream application.
- A service startup or configuration error is usually explained in the error log or the system service output.

The `error_log` directive can set a minimum severity, such as `warn` or `error`. Debug logging is more detailed and requires an Nginx build that supports it; it is not needed for ordinary request troubleshooting.

## Quick check

Which log would you check first to confirm that a request reached Nginx and what HTTP status it returned?

<details>
  <summary>Show the answer</summary>

  The access log.
</details>

**Next:** Day 10 — Managing Nginx: start, stop, reload, and test configuration.
