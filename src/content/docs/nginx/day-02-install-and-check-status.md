---
title: "Day 2: Install Nginx and Check Its Status"
description: "Install Nginx on a Linux system, start the service, and confirm it is responding."
---

## Before you begin

Installation commands depend on your operating system. The examples below cover Ubuntu/Debian and Fedora/RHEL Linux. For other systems, use the [official Nginx installation guide](https://nginx.org/en/docs/install.html) and choose the instructions for your platform.

## Install Nginx

### Ubuntu or Debian

```bash
sudo apt update
sudo apt install nginx
```

### Fedora or RHEL

```bash
sudo dnf install nginx
```

The official Nginx project also provides packages for several Linux distributions. Package availability and repository setup can vary by distribution. See [Nginx Linux packages](https://nginx.org/en/linux_packages.html) for those options.

## Start Nginx and check its status

On a Linux system that uses `systemd`, start Nginx and set it to start automatically after a reboot:

```bash
sudo systemctl enable --now nginx
```

Check whether it is running:

```bash
systemctl status nginx --no-pager
```

Look for `active (running)` in the output. If your Linux system does not use `systemd`, use its service manager to start and inspect Nginx.

## Check the version and make a request

```bash
nginx -v
curl -I http://localhost
```

The first command prints the installed Nginx version. The second sends a request to the local web server. You should see an HTTP response such as `HTTP/1.1 200 OK`. You can also open `http://localhost` in a browser on that machine.

## If it does not work

- If the command is missing, confirm the install completed and try `nginx -v` again.
- If the service is not running, inspect `systemctl status nginx` and the error message it reports.
- If Nginx is running but the browser cannot connect, check whether another service is using port 80 or whether a firewall is blocking access.

## Quick check

Which command shows whether the Nginx service is running on a `systemd` Linux system?

<details>
  <summary>Show the answer</summary>

  `systemctl status nginx --no-pager`
</details>

**Next:** Day 3 — Nginx files, folders, and configuration structure.
