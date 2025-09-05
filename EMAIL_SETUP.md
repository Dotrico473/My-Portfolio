# 📧 Hướng dẫn cấu hình Email thông báo

## 🚀 Cài đặt Gmail App Password

### Bước 1: Bật 2-Factor Authentication

1. Đăng nhập vào Gmail
2. Vào **Settings** → **Security**
3. Bật **2-Step Verification**

### Bước 2: Tạo App Password

1. Vào **Google Account** → **Security**
2. Tìm **App passwords** (có thể cần đăng nhập lại)
3. Chọn **Mail** và **Other (Custom name)**
4. Nhập tên: "Portfolio Website"
5. Copy **App Password** được tạo (16 ký tự)

### Bước 3: Tạo file .env

Tạo file `.env` trong thư mục gốc với nội dung:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-character-app-password
NODE_ENV=development
PORT=3000
```

**⚠️ Lưu ý quan trọng:**

- Thay `your-email@gmail.com` bằng email thật của bạn
- Thay `your-16-character-app-password` bằng App Password đã tạo
- **KHÔNG** commit file `.env` lên Git (đã có trong .gitignore)

## 🧪 Test Email

1. Khởi động server: `node server.js`
2. Mở website: `http://localhost:3000`
3. Điền form liên hệ và gửi
4. Kiểm tra email của bạn để xem thông báo

## 📱 Email thông báo sẽ bao gồm:

- ✅ Tên người liên hệ
- ✅ Email người liên hệ
- ✅ Thời gian gửi
- ✅ Nội dung tin nhắn
- ✅ Giao diện đẹp, dễ đọc

## 🔧 Troubleshooting

### Lỗi "Invalid login"

- Kiểm tra App Password có đúng 16 ký tự
- Đảm bảo đã bật 2-Factor Authentication
- Thử tạo App Password mới

### Lỗi "Less secure app access"

- Gmail không còn hỗ trợ "Less secure apps"
- **Phải** sử dụng App Password

### Email không đến

- Kiểm tra Spam/Junk folder
- Kiểm tra console log để xem lỗi
- Đảm bảo server đang chạy

## 🎉 Hoàn thành!

Sau khi cấu hình xong, mỗi khi có người liên hệ qua website, bạn sẽ nhận được email thông báo ngay lập tức!
