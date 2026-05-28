#!/bin/bash
set -e

PROJECT="molda"
VPS_IP="31.97.169.38"
VPS_USER="root"
DOMAIN="molda.luisgosampaio.com"

BASE_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )/.." && pwd )"
FRONTEND_DIR="${BASE_DIR}/frontend"
BACKEND_DIR="${BASE_DIR}/backend"

VERSION=$(date +%Y%m%d-%H%M%S)

echo "Deploying MOLDA ${VERSION}..."
echo "Base: ${BASE_DIR}"

# ====================
# BUILD FRONTEND
# ====================
echo "Building frontend..."
cd "${FRONTEND_DIR}"
npm install
npm run build

# ====================
# BUILD BACKEND
# ====================
echo "Building Docker image (linux/amd64)..."
cd "${BACKEND_DIR}"
docker build --platform linux/amd64 -t molda-api:${VERSION} -t molda-api:latest .

# ====================
# SAVE DOCKER IMAGE
# ====================
echo "Saving Docker image..."
cd "${BASE_DIR}"
docker save molda-api:${VERSION} molda-api:latest | gzip > molda-api-${VERSION}.tar.gz

FILE_SIZE=$(du -h molda-api-${VERSION}.tar.gz | cut -f1)
echo "Image size: ${FILE_SIZE}"

# ====================
# UPLOAD TO VPS
# ====================
echo "Uploading to VPS..."

ssh ${VPS_USER}@${VPS_IP} "mkdir -p ~/projects/${PROJECT} /var/www/${PROJECT}"

# Frontend static files
scp -r "${FRONTEND_DIR}/dist/"* ${VPS_USER}@${VPS_IP}:/var/www/${PROJECT}/

# Backend image + compose file
scp molda-api-${VERSION}.tar.gz ${VPS_USER}@${VPS_IP}:~/projects/${PROJECT}/
scp "${BASE_DIR}/docker-compose.prod.yml" ${VPS_USER}@${VPS_IP}:~/projects/${PROJECT}/

# Nginx config
scp "${BASE_DIR}/nginx/${DOMAIN}.conf" ${VPS_USER}@${VPS_IP}:/etc/nginx/sites-available/${DOMAIN}

# ====================
# DEPLOY ON VPS
# ====================
echo "Deploying on VPS..."
ssh ${VPS_USER}@${VPS_IP} bash << ENDSSH
set -e
cd ~/projects/${PROJECT}

echo "Loading Docker image ${VERSION}..."
docker load < molda-api-${VERSION}.tar.gz

echo "Stopping old containers..."
docker compose -f docker-compose.prod.yml down 2>/dev/null || true

echo "Starting containers..."
docker compose -f docker-compose.prod.yml up -d

echo "Waiting for API to start..."
sleep 5

echo "Container status:"
docker compose -f docker-compose.prod.yml ps

echo "API logs (last 20 lines):"
docker compose -f docker-compose.prod.yml logs --tail 20 api

echo "Cleaning up image tarball..."
rm molda-api-${VERSION}.tar.gz

# Keep only the 3 latest tagged versions
docker images molda-api --format "{{.Tag}}" | grep -v latest | tail -n +4 | xargs -I {} docker rmi molda-api:{} 2>/dev/null || true
docker image prune -f

# Enable Nginx site (idempotent)
ln -sf /etc/nginx/sites-available/${DOMAIN} /etc/nginx/sites-enabled/${DOMAIN}
nginx -t && systemctl reload nginx

echo "${VERSION} deployed successfully!"
ENDSSH

# Local cleanup
rm molda-api-${VERSION}.tar.gz

echo ""
echo "Deploy completo!"
echo "http://${DOMAIN}"
echo "Versao: ${VERSION}"
echo ""
echo "=== IMPORTANTE: SSL ==="
echo "Se eh o primeiro deploy, rode na VPS:"
echo "  certbot --nginx -d ${DOMAIN}"
