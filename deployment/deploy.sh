#!/bin/bash
# Deploy script untuk ai-landing-page ke VPS
# Usage: ./deployment/deploy.sh [VPS_IP] [SSH_USER]
# Example: ./deployment/deploy.sh 123.45.67.89 ubuntu

set -e

VPS_IP=${1:-"YOUR_VPS_IP"}
SSH_USER=${2:-"ubuntu"}
APP_NAME="ai-landing-page"
APP_DIR="/var/www/$APP_NAME"
REPO_URL="https://github.com/${GITHUB_USERNAME:-yourusername}/$APP_NAME.git"

echo "🚀 Deploying $APP_NAME ke $VPS_IP..."

# Setup VPS (jalankan sekali)
setup_vps() {
    echo "📦 Setup VPS (Node.js, PM2, Nginx)..."
    ssh $SSH_USER@$VPS_IP << 'SETUP'
        # Update sistem
        sudo apt-get update -y && sudo apt-get upgrade -y
        
        # Install Node.js via NVM
        curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
        source ~/.bashrc
        nvm install 20
        nvm use 20
        nvm alias default 20
        
        # Install PM2 & global tools
        npm install -g pm2 
        
        # Install Nginx
        sudo apt-get install -y nginx certbot python3-certbot-nginx
        
        # Install Git
        sudo apt-get install -y git
        
        # Setup firewall
        sudo ufw allow OpenSSH
        sudo ufw allow 'Nginx Full'
        sudo ufw --force enable
        
        echo "✅ VPS setup complete!"
SETUP
}

# Deploy aplikasi
deploy_app() {
    echo "📤 Deploying app..."
    ssh $SSH_USER@$VPS_IP << DEPLOY
        # Clone atau pull repo
        if [ -d "$APP_DIR" ]; then
            cd $APP_DIR
            git pull origin main
        else
            sudo mkdir -p $APP_DIR
            sudo chown $USER:$USER $APP_DIR
            git clone $REPO_URL $APP_DIR
            cd $APP_DIR
        fi
        
        # Install dependencies
        npm ci --only=production
        
        # Generate Prisma client
        # No database
        
        # Build
        npm run build
        
        # Create log directory
        sudo mkdir -p /var/log/$APP_NAME
        sudo chown $USER:$USER /var/log/$APP_NAME
        
        # Start/reload dengan PM2
        if pm2 list | grep -q "$APP_NAME"; then
            pm2 reload ecosystem.config.js --env production
        else
            pm2 start ecosystem.config.js --env production
            pm2 startup
            pm2 save
        fi
        
        echo "✅ App deployed!"
DEPLOY
}

# Setup Nginx
setup_nginx() {
    echo "🌐 Setup Nginx..."
    scp deployment/nginx/$APP_NAME.conf $SSH_USER@$VPS_IP:/tmp/
    ssh $SSH_USER@$VPS_IP << 'NGINX'
        sudo cp /tmp/$APP_NAME.conf /etc/nginx/sites-available/$APP_NAME
        sudo ln -sf /etc/nginx/sites-available/$APP_NAME /etc/nginx/sites-enabled/
        sudo nginx -t && sudo systemctl reload nginx
        echo "✅ Nginx configured!"
NGINX
}

# Setup SSL
setup_ssl() {
    echo "🔒 Setup SSL dengan Let's Encrypt..."
    read -p "Masukkan domain (contoh: example.com): " DOMAIN
    ssh $SSH_USER@$VPS_IP "sudo certbot --nginx -d $DOMAIN -d www.$DOMAIN --non-interactive --agree-tos -m admin@$DOMAIN"
    echo "✅ SSL configured!"
}

# Main menu
case "$3" in
    "setup")  setup_vps ;;
    "nginx")  setup_nginx ;;
    "ssl")    setup_ssl ;;
    "app")    deploy_app ;;
    *)
        echo "Usage: $0 [VPS_IP] [SSH_USER] [setup|nginx|ssl|app]"
        echo ""
        echo "Steps:"
        echo "  1. $0 $VPS_IP $SSH_USER setup   → Install Node.js, PM2, Nginx"
        echo "  2. $0 $VPS_IP $SSH_USER app      → Deploy aplikasi"
        echo "  3. $0 $VPS_IP $SSH_USER nginx    → Config Nginx"
        echo "  4. $0 $VPS_IP $SSH_USER ssl      → Setup SSL"
        ;;
esac
