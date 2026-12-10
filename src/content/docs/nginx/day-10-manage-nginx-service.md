---
title: "Day 10: Start, Stop, Reload, and Test Nginx"
description: "Use systemd and Nginx command-line signals to manage the service and safely apply configuration changes."
---

## Two ways to manage Nginx

On most Ubuntu/Debian servers, Nginx runs as a `systemd` service. Use `systemctl` for service management:

```bash
sudo systemctl start nginx
sudo systemctl status nginx --no-pager
sudo systemctl stop nginx
sudo systemctl restart nginx
```

- `start` starts a stopped service.
- `status` shows whether it is running and recent service messages.
- `stop` stops the service.
- `restart` stops and starts it again.

Some systems use a different service manager; use the commands for your platform if `systemctl` is unavailable.

## Test the configuration before reloading

When you change an Nginx config, validate it before asking the running server to use it:

```bash
sudo nginx -t
```

If the syntax and referenced files are valid, Nginx reports that the test is successful. If the test fails, read the reported file and line number, fix the problem, and run `nginx -t` again. The `-t` option checks configuration syntax and tries to open files referenced by the configuration. [Nginx command-line options](https://nginx.org/en/docs/switches.html)

## Reload without a full restart

After a successful test, reload the service:

```bash
sudo systemctl reload nginx
```

Or send Nginx its reload signal directly:

```bash
sudo nginx -s reload
```

Nginx checks the new configuration before applying it. On a successful reload, it starts workers with the new configuration and lets old workers finish active requests before they exit. If the new configuration cannot be applied, Nginx keeps running with the old configuration. [Nginx Beginner’s Guide](https://nginx.org/en/docs/beginners_guide.html)

## Stop signals: fast or graceful

The `nginx -s` command supports different signals:

| Command | Effect |
| --- | --- |
| `sudo nginx -s stop` | Fast shutdown |
| `sudo nginx -s quit` | Graceful shutdown: finish active requests before exiting |
| `sudo nginx -s reload` | Apply a new configuration gracefully |
| `sudo nginx -s reopen` | Reopen log files |

When Nginx is managed by `systemd`, prefer `systemctl stop nginx` or `systemctl reload nginx` so the service manager stays in sync with the process.

## A safe everyday workflow

```bash
# 1. Edit an Nginx configuration file
sudo nginx -t

# 2. Apply it only after the test passes
sudo systemctl reload nginx

# 3. Check the service
sudo systemctl status nginx --no-pager
```

If a reload fails, check the error message and the error log. A syntax test before reload helps catch common mistakes without disrupting the running configuration.

## Quick check

Which command should you run before reloading after a configuration change?

<details>
  <summary>Show the answer</summary>

  `sudo nginx -t`
</details>

**Next:** Day 11 — Reverse proxy basics.
