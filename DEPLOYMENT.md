# 部署指南 - 投机计算器

## 🚀 快速部署

### 方式1: 本地浏览器打开 (最简单)

**适用场景:** 个人使用、测试

```bash
# 直接双击打开
index.html

# 或使用命令行
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### 方式2: 本地Web服务器

**适用场景:** 更真实的使用体验

#### Python 3
```bash
cd /workspace
python3 -m http.server 8080

# 访问
http://localhost:8080
```

#### Node.js (http-server)
```bash
npm install -g http-server
cd /workspace
http-server -p 8080

# 访问
http://localhost:8080
```

#### PHP
```bash
cd /workspace
php -S localhost:8080

# 访问
http://localhost:8080
```

### 方式3: 部署到云服务器

**适用场景:** 公网访问、团队使用

#### 3.1 部署到 Nginx

```nginx
# /etc/nginx/sites-available/calculator

server {
    listen 80;
    server_name your-domain.com;
    
    root /var/www/calculator;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
    
    # 启用 gzip 压缩
    gzip on;
    gzip_types text/css application/javascript application/json;
    
    # 缓存静态资源
    location ~* \.(css|js|jpg|jpeg|png|gif|ico|svg)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

**部署步骤:**
```bash
# 1. 上传文件到服务器
scp -r /workspace/* user@server:/var/www/calculator/

# 2. 设置权限
sudo chown -R www-data:www-data /var/www/calculator
sudo chmod -R 755 /var/www/calculator

# 3. 启用站点
sudo ln -s /etc/nginx/sites-available/calculator /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 3.2 部署到 Apache

```apache
# /etc/apache2/sites-available/calculator.conf

<VirtualHost *:80>
    ServerName your-domain.com
    DocumentRoot /var/www/calculator
    
    <Directory /var/www/calculator>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
    
    # 启用压缩
    <IfModule mod_deflate.c>
        AddOutputFilterByType DEFLATE text/html text/css application/javascript
    </IfModule>
    
    # 缓存设置
    <IfModule mod_expires.c>
        ExpiresActive On
        ExpiresByType text/css "access plus 1 month"
        ExpiresByType application/javascript "access plus 1 month"
    </IfModule>
</VirtualHost>
```

**部署步骤:**
```bash
# 1. 上传文件
scp -r /workspace/* user@server:/var/www/calculator/

# 2. 设置权限
sudo chown -R www-data:www-data /var/www/calculator

# 3. 启用站点
sudo a2ensite calculator
sudo systemctl reload apache2
```

### 方式4: 部署到静态托管平台

#### 4.1 GitHub Pages

```bash
# 1. 创建 GitHub 仓库
# 2. 推送代码
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/calculator.git
git push -u origin main

# 3. 在 GitHub 仓库设置中启用 Pages
# Settings -> Pages -> Source: main branch -> Save

# 访问
https://username.github.io/calculator/
```

#### 4.2 Vercel

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 部署
cd /workspace
vercel

# 按提示操作即可
```

#### 4.3 Netlify

```bash
# 方式A: 通过 CLI
npm install -g netlify-cli
cd /workspace
netlify deploy

# 方式B: 通过网页
# 1. 访问 https://app.netlify.com/
# 2. 拖拽 /workspace 文件夹到网页
# 3. 自动部署完成
```

#### 4.4 Cloudflare Pages

```bash
# 1. 登录 Cloudflare Dashboard
# 2. Pages -> Create a project
# 3. 上传文件夹
# 4. 部署完成
```

## 🔧 配置优化

### 启用 HTTPS

#### 使用 Let's Encrypt (免费)

```bash
# 安装 Certbot
sudo apt-get install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d your-domain.com

# 自动续期
sudo certbot renew --dry-run
```

### 性能优化

#### 启用 Gzip 压缩

```nginx
# Nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/css application/javascript application/json;
```

#### 启用缓存

```nginx
# Nginx
location ~* \.(css|js)$ {
    expires 1M;
    add_header Cache-Control "public, immutable";
}
```

### CDN 加速

#### 使用 Cloudflare

```
1. 注册 Cloudflare 账号
2. 添加网站
3. 修改 DNS 服务器
4. 启用 CDN 和缓存
```

## 📱 移动端访问

### 生成 PWA (渐进式Web应用)

创建 `manifest.json`:
```json
{
  "name": "投机计算器",
  "short_name": "Calculator",
  "description": "北辰团队专注量化.风险管理",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0f1629",
  "theme_color": "#3b82f6",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

在 `index.html` 中引入:
```html
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#3b82f6">
<meta name="apple-mobile-web-app-capable" content="yes">
```

### 生成桌面图标

用户在浏览器中点击"添加到主屏幕"即可。

## 🔒 安全建议

### 1. 启用 HTTPS
```
强制使用 HTTPS 保护用户数据
```

### 2. 设置安全头
```nginx
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
add_header X-XSS-Protection "1; mode=block";
```

### 3. 限制访问
```nginx
# 如果需要限制IP访问
allow 192.168.1.0/24;
deny all;
```

## 📊 监控和分析

### Google Analytics

在 `index.html` 中添加:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 简单的访问统计

可以使用:
- Cloudflare Analytics (免费)
- Vercel Analytics
- Plausible Analytics (隐私友好)

## 🔄 更新和维护

### 版本控制

```bash
# 使用 Git 管理版本
git tag v1.0.0
git push origin v1.0.0

# 发布新版本
git tag v1.1.0
git push origin v1.1.0
```

### 自动部署

使用 GitHub Actions:
```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Server
        run: |
          # 部署脚本
```

## 🌍 域名配置

### 购买域名
推荐平台:
- Namecheap
- GoDaddy
- 阿里云
- 腾讯云

### DNS 配置
```
A记录: @ -> 服务器IP
A记录: www -> 服务器IP
```

### 等待生效
通常需要 0-48 小时

## 💡 部署建议

### 个人使用
- 推荐: 本地浏览器直接打开
- 或: GitHub Pages (免费托管)

### 小团队使用
- 推荐: Vercel / Netlify (免费)
- 或: 简单的 VPS + Nginx

### 商业使用
- 推荐: 专业服务器 + CDN
- 启用 HTTPS
- 配置监控和备份

## ❓ 常见问题

### Q1: 部署后样式错误？
A: 检查文件路径是否正确，确保相对路径引用。

### Q2: 无法访问？
A: 检查防火墙设置，确保端口开放。

### Q3: 移动端显示异常？
A: 确认 viewport meta 标签存在。

### Q4: 数据丢失？
A: LocalStorage 数据存储在浏览器本地，清除浏览器数据会丢失。

## 📞 技术支持

如遇到部署问题，可以:

1. 查看浏览器控制台错误信息
2. 检查服务器日志
3. 确认文件权限设置
4. 验证配置文件语法

## ✅ 部署检查清单

- [ ] 文件上传完整
- [ ] 权限设置正确
- [ ] Web服务器配置正确
- [ ] 可以正常访问
- [ ] 移动端适配正常
- [ ] HTTPS 已启用
- [ ] 性能优化已配置
- [ ] 监控已设置

---

**部署成功！** 🎉

现在您的投机计算器已经可以在线使用了！

**北辰团队** 祝您使用愉快！
