---
title: "Day 21: Troubleshoot 502 and 504 Responses"
description: "Use Nginx logs and direct upstream checks to find common causes of Bad Gateway and Gateway Timeout responses."
---

## What do 502 and 504 mean?

When Nginx is a reverse proxy, these responses often point to a problem communicating with an upstream application:

- **502 Bad Gateway:** Nginx could not get a valid response from the upstream. Common causes include a stopped application, a wrong address or port, a refused connection, or an invalid upstream response.
- **504 Gateway Timeout:** Nginx did not receive the expected upstream response in time. The app may be slow, stuck, or waiting on another service.

The status alone does not identify the root cause. Read the error log entry for the failing request and test the upstream directly.

## Check the Nginx error log

On many Ubuntu or Debian installs, follow the error log while reproducing the request:

```bash
sudo tail -f /var/log/nginx/error.log
```

Paths differ across platforms. Inspect the active `error_log` directive in the loaded configuration if that file does not exist. Search for a message at the same time as the failed request, and note the upstream address and port shown in the log.

## Test the upstream from the Nginx host

First confirm the application is listening:

```bash
sudo ss -ltnp
```

Then make a request to the exact upstream address used by `proxy_pass`:

```bash
curl -i http://127.0.0.1:3000/health
```

Replace the address and path with the values for your application. If this request fails on the Nginx machine, fix the application's process, bind address, port, or local firewall before changing Nginx timeouts.

## Match the symptom to a check

| Log or symptom | First checks |
| --- | --- |
| `connect() failed (111: Connection refused)` | Confirm the app is running and listening on the configured port and address. |
| `no live upstreams` | Check that the upstream group has healthy, reachable servers and correct ports. |
| `upstream timed out` | Check application latency and its dependencies; then review the relevant proxy timeout if the delay is expected. |
| `upstream sent invalid response` | Check that the upstream speaks the protocol configured in `proxy_pass` and returns a valid HTTP response. |

## Confirm Nginx is using the expected configuration

Print the loaded configuration and locate the relevant `proxy_pass` and timeout settings:

```bash
sudo nginx -T 2>&1 | grep -nE 'proxy_pass|proxy_connect_timeout|proxy_send_timeout|proxy_read_timeout'
```

`nginx -T` prints included files as well as the main configuration. Review its output before sharing it because configuration output can expose internal paths or settings. After making a change, run `sudo nginx -t` and reload Nginx.

## Quick check

Which status commonly indicates that Nginx waited too long for an upstream response?

<details>
  <summary>Show the answer</summary>

  `504 Gateway Timeout`.
</details>

**Next:** Day 22 — Secure Nginx with access controls and safe defaults.
