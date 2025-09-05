# 🚀 Hướng dẫn Deploy Website lên Vercel (MIỄN PHÍ)

## 📋 **Bước 1: Chuẩn bị GitHub Repository**

### 1.1. Tạo repository trên GitHub
1. Vào [github.com](https://github.com) và đăng nhập
2. Click **"New repository"**
3. Đặt tên: `my-profile-website`
4. Chọn **Public** (miễn phí)
5. **KHÔNG** tích "Add README" (vì đã có code)
6. Click **"Create repository"**

### 1.2. Upload code lên GitHub
```bash
# Trong thư mục dự án
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/my-profile-website.git
git push -u origin main
```

**Thay `YOUR_USERNAME` bằng tên GitHub của bạn!**

## 🎯 **Bước 2: Deploy lên Vercel**

### 2.1. Đăng ký Vercel
1. Vào [vercel.com](https://vercel.com)
2. Click **"Sign up"**
3. Chọn **"Continue with GitHub"**
4. Authorize Vercel truy cập GitHub

### 2.2. Import Project
1. Click **"New Project"**
2. Chọn repository `my-profile-website`
3. Click **"Import"**

### 2.3. Cấu hình Environment Variables
Trong Vercel Dashboard:
1. Vào **Settings** → **Environment Variables**
2. Thêm các biến:
   ```
   EMAIL_USER = dotrico473@gmail.com
   EMAIL_PASS = your-app-password
   NODE_ENV = production
   ```

### 2.4. Deploy
1. Click **"Deploy"**
2. Chờ 2-3 phút
3. Website sẽ có URL: `https://my-profile-website-xxx.vercel.app`

## 🌐 **Bước 3: Cấu hình Custom Domain (MIỄN PHÍ)**

### 3.1. Mua domain miễn phí
**Các nhà cung cấp domain miễn phí:**
- **Freenom** (.tk, .ml, .ga, .cf) - [freenom.com](https://freenom.com)
- **Dot TK** (.tk) - [dot.tk](https://dot.tk)
- **InfinityFree** (.tk) - [infinityfree.net](https://infinityfree.net)

### 3.2. Cấu hình DNS
1. Vào Vercel Dashboard → **Domains**
2. Thêm domain: `yourname.tk`
3. Vercel sẽ cung cấp **Nameservers**:
   ```
   ns1.vercel-dns.com
   ns2.vercel-dns.com
   ```
4. Cập nhật Nameservers trong domain provider

### 3.3. SSL Certificate
- Vercel tự động cấp **SSL miễn phí**
- Website sẽ có **HTTPS** tự động

## 📧 **Bước 4: Cấu hình Email (Quan trọng)**

### 4.1. Tạo Gmail App Password
1. Vào Gmail → **Settings** → **Security**
2. Bật **2-Step Verification**
3. Tạo **App Password**:
   - Google Account → Security
   - App passwords → Mail
   - Tên: "Portfolio Website"
   - Copy **16 ký tự**

### 4.2. Cập nhật Vercel Environment
```
EMAIL_USER = dotrico473@gmail.com
EMAIL_PASS = your-16-character-app-password
```

## 🎉 **Kết quả cuối cùng:**

✅ **Website live**: `https://yourname.tk`  
✅ **HTTPS**: Tự động  
✅ **Email thông báo**: Hoạt động  
✅ **Responsive**: Mobile-friendly  
✅ **Multi-language**: 3 ngôn ngữ  
✅ **Miễn phí**: 100%  

## 🔧 **Troubleshooting**

### Lỗi "Email not sent"
- Kiểm tra App Password có đúng 16 ký tự
- Đảm bảo 2-Step Verification đã bật

### Domain không hoạt động
- Chờ 24-48h để DNS propagate
- Kiểm tra Nameservers đã cập nhật

### Website không load
- Kiểm tra Environment Variables
- Xem logs trong Vercel Dashboard

## 📱 **Test Website**

1. **Desktop**: Mở `https://yourname.tk`
2. **Mobile**: Test responsive design
3. **Form**: Gửi thử form liên hệ
4. **Email**: Kiểm tra email thông báo

**Chúc mừng! Website portfolio của bạn đã online! 🎊**
