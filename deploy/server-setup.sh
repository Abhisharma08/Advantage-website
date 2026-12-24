#!/usr/bin/env bash
# One-time preparation of a fresh Ubuntu 22.04/24.04 or Debian 12 VPS. Run as root (or with sudo).
# Installs Docker, opens only SSH/HTTP/HTTPS, enables automatic security updates, and adds swap
# when the server has less than 8 GB of memory (the site's build can use up to 8 GB).
set -euo pipefail
[ "$(id -u)" -eq 0 ] || { echo "Run as root (sudo bash deploy/server-setup.sh)"; exit 1; }
export DEBIAN_FRONTEND=noninteractive

apt-get update -y
apt-get install -y ca-certificates curl git ufw unattended-upgrades

if ! command -v docker >/dev/null; then
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker

# Firewall: SSH, HTTP, HTTPS (HTTP/3 over UDP 443). Docker-published ports are only 80/443;
# PostgreSQL is bound to 127.0.0.1 and is never reachable from outside.
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 443/udp
ufw --force enable

dpkg-reconfigure -f noninteractive unattended-upgrades

mem_kb=$(awk '/MemTotal/ {print $2}' /proc/meminfo)
if [ "$mem_kb" -lt 8000000 ] && ! swapon --show | grep -q /swapfile; then
  fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
  grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
  echo "Added 4 GB swap"
fi

echo "Server ready: $(docker --version)"
