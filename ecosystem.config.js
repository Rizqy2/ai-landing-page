// PM2 Ecosystem Config — ai-landing-page
// Jalankan: pm2 start ecosystem.config.js --env production
// Save: pm2 save
// Startup: pm2 startup

module.exports = {
  apps: [
    {
      name: 'ai-landing-page',
      script: 'node_modules/.bin/next',
      args: 'start',
      cwd: '/var/www/ai-landing-page',
      
      // Cluster mode — gunakan SEMUA CPU cores
      exec_mode: 'cluster',
      instances: 'max',    // atau angka: 2, 4, 8
      
      // Auto restart
      watch: false,        // jangan watch di production
      max_memory_restart: '512M',
      restart_delay: 3000,
      max_restarts: 10,
      min_uptime: '10s',
      
      // Logs
      out_file: '/var/log/ai-landing-page/out.log',
      error_file: '/var/log/ai-landing-page/error.log',
      merge_logs: true,
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      
      // Environment
      env: {
        NODE_ENV: 'development',
        PORT: 3000,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
        
        
        
        NEXT_PUBLIC_SITE_URL: 'https://yourdomain.com',
      },
    },
  ],
}
