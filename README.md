# MyProfile - Trang Web Portfolio Cá Nhân

Một trang web portfolio hiện đại được xây dựng bằng Node.js và Express, hiển thị profile cá nhân và lịch sử công việc/học vấn.

## 🚀 Tính năng

- **Giao diện hiện đại**: Thiết kế responsive với CSS Grid và Flexbox
- **Navigation mượt mà**: Smooth scrolling và active state cho menu
- **Hiển thị thông tin**: Profile cá nhân, kỹ năng, kinh nghiệm làm việc
- **Timeline**: Hiển thị lịch sử học vấn và kinh nghiệm theo thời gian
- **Dự án**: Showcase các dự án đã thực hiện
- **Form liên hệ**: Cho phép khách truy cập gửi tin nhắn
- **Responsive**: Tối ưu cho mọi thiết bị
- **Animation**: Hiệu ứng fade-in và hover effects

## 🛠️ Công nghệ sử dụng

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Styling**: CSS Grid, Flexbox, CSS Variables
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)

## 📁 Cấu trúc dự án

```
MyProfile/
├── public/
│   ├── index.html          # Trang chính
│   ├── styles.css          # CSS styles
│   └── script.js           # JavaScript logic
├── server.js               # Node.js server
├── package.json            # Dependencies
└── README.md               # Hướng dẫn
```

## 🚀 Cách chạy dự án

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Chạy server

```bash
# Chạy production
npm start

# Chạy development với nodemon
npm run dev
```

### 3. Truy cập website

Mở trình duyệt và truy cập: `http://localhost:3000`

## ⚙️ Cấu hình

### Thay đổi thông tin cá nhân

Chỉnh sửa file `server.js` để thay đổi:

- **Profile**: Thay đổi thông tin trong API endpoint `/api/profile`
- **History**: Thay đổi thông tin trong API endpoint `/api/history`

### Thay đổi giao diện

- **Màu sắc**: Chỉnh sửa CSS variables trong `styles.css`
- **Layout**: Thay đổi CSS Grid và Flexbox properties
- **Fonts**: Cập nhật Google Fonts trong `index.html`

## 📱 Responsive Design

Website được thiết kế responsive với các breakpoints:

- **Desktop**: > 768px
- **Tablet**: 768px - 480px  
- **Mobile**: < 480px

## 🎨 Tùy chỉnh

### Thay đổi màu sắc chủ đạo

```css
:root {
    --primary-color: #3b82f6;    /* Màu chính */
    --secondary-color: #fbbf24;  /* Màu phụ */
    --text-color: #1f2937;       /* Màu chữ */
    --bg-color: #f8fafc;         /* Màu nền */
}
```

### Thêm section mới

1. Thêm HTML trong `index.html`
2. Thêm CSS styles trong `styles.css`
3. Thêm JavaScript logic trong `script.js`

## 🔧 API Endpoints

- `GET /` - Trang chính
- `GET /api/profile` - Thông tin profile
- `GET /api/history` - Lịch sử học vấn và kinh nghiệm

## 📝 Ghi chú

- Dữ liệu hiện tại là dữ liệu mẫu, bạn cần thay thế bằng thông tin thực tế
- Form liên hệ hiện tại chỉ hiển thị alert, cần tích hợp backend để xử lý thực tế
- Có thể thêm database (MongoDB, PostgreSQL) để lưu trữ dữ liệu động

## 🚀 Deployment

### Heroku

```bash
# Tạo Procfile
echo "web: node server.js" > Procfile

# Deploy
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

### Vercel

```bash
# Cài đặt Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 🤝 Đóng góp

Nếu bạn muốn đóng góp vào dự án:

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

## 📞 Liên hệ

Nếu có câu hỏi hoặc góp ý, vui lòng tạo issue trên GitHub.

---

**Lưu ý**: Đây là dự án mẫu, hãy tùy chỉnh theo nhu cầu cá nhân của bạn!

