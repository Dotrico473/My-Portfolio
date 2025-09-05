require("dotenv").config();
const express = require("express");
const path = require("path");
const livereload = require("livereload");
const connectLivereload = require("connect-livereload");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình email (sử dụng Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "dotrico473@gmail.com", // Email của bạn
    pass: process.env.EMAIL_PASS || "dlmwbbqyblivlpzl", // Thay bằng App Password của bạn (không có khoảng trắng)
  },
});

// Hàm gửi email thông báo
async function sendNotificationEmail(contactData) {
  const mailOptions = {
    from: process.env.EMAIL_USER || "dotrico473@gmail.com",
    to: process.env.EMAIL_USER || "dotrico473@gmail.com", // Gửi cho chính bạn
    subject: `🔔 Liên hệ mới từ ${contactData.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
          📧 Thông báo liên hệ mới
        </h2>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #007bff; margin-top: 0;">Thông tin người liên hệ:</h3>
          <p><strong>👤 Tên:</strong> ${contactData.name}</p>
          <p><strong>📧 Email:</strong> ${contactData.email}</p>
          <p><strong>📅 Thời gian:</strong> ${new Date().toLocaleString(
            "vi-VN"
          )}</p>
        </div>
        
        <div style="background: #fff; padding: 20px; border: 1px solid #dee2e6; border-radius: 8px;">
          <h3 style="color: #333; margin-top: 0;">💬 Nội dung tin nhắn:</h3>
          <p style="line-height: 1.6; white-space: pre-wrap;">${
            contactData.message
          }</p>
        </div>
        
        <div style="text-align: center; margin-top: 30px; padding: 20px; background: #e9ecef; border-radius: 8px;">
          <p style="margin: 0; color: #6c757d;">
            <strong>🚀 Từ website portfolio của bạn</strong><br>
            <small>Hãy phản hồi sớm để tạo ấn tượng tốt với khách hàng!</small>
          </p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("✅ Email thông báo đã được gửi thành công");
    return true;
  } catch (error) {
    console.error("❌ Lỗi gửi email:", error);
    return false;
  }
}

// LiveReload - chèn script auto reload vào HTML khi ở dev
if (process.env.NODE_ENV !== "production") {
  const lrserver = livereload.createServer({
    exts: ["html", "css", "js"],
    delay: 100,
  });
  lrserver.watch(path.join(__dirname, "public"));
  app.use(connectLivereload());
}

// Middleware để phục vụ file tĩnh
app.use(express.static("public"));
app.use(express.json());

// Route chính
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API endpoint để lấy thông tin profile
app.get("/api/profile", (req, res) => {
  const profile = {
    name: "Đỗ Trí Cơ",
    title: "Cử nhân Công nghệ thông tin",
    email: "dotrico473@gmail.com",
    phone: "+84 899 938 099",
    location: "Cần Thơ, Việt Nam",
    about:
      "Sinh viên vừa tốt nghiệp ngành Kỹ thuật Phần mềm tại Đại học FPT Cần Thơ, có kiến thức nền tảng về phát triển phần mềm và tư duy logic. Yêu thích học hỏi và đặc biệt đam mê tiếng Nhật, mong muốn tìm kiếm cơ hội công việc liên quan đến tiếng Nhật để vừa áp dụng kiến thức chuyên môn, vừa trau dồi và nâng cao kỹ năng ngôn ngữ. Sẵn sàng học hỏi, thích ứng nhanh và đóng góp tích cực cho môi trường làm việc quốc tế.",
    skills: ["JavaScript", "Node.js", "React", "MongoDB", "Git"],
    social: {
      github: "https://github.com/Dotrico473",
      linkedin: "https://www.linkedin.com/in/tri-co-do-668350381/",
      facebook: "https://www.facebook.com/otrico.525124/",
    },
  };
  res.json(profile);
});

// API endpoint để lấy lịch sử
app.get("/api/history", (req, res) => {
  const history = {
    education: [
      {
        year: "2021-2025",
        degree: "Cử nhân Công nghệ Thông tin",
        school: "Đại học FPT Cần Thơ",
        description:
          "Chuyên ngành Kỹ thuật phần mềm. Học bổng 70% trong suốt quá trình học.",
        images: [
          "src/images/capstone_day.jpg",
          "src/images/scholarship_70.jpg",
        ],
      },
      {
        year: "2018-2021",
        degree: "Tốt nghiệp THPT",
        school: "THPT Trung An",
        description:
          "Học sinh nhất khối 12. Đạt được điểm trung bình lớn hơn 9.0 trong suốt 3 năm học.",
        images: ["src/images/frico_bangkhen.jpg", "src/images/tapTheTHPT.jpg"],
      },
    ],
    experience: [
      {
        year: "2023-2025",
        position: "Sinh viên ngành Kỹ thuật Phần mềm (Frontend Development)",
        company: "Đại học FPT Cần Thơ",
        description:
          "Phát triển ứng dụng web sử dụng React, Node.js và MongoDB. Có kỹ năng làm việc nhóm, sử dụng Git/GitHub để quản lý mã nguồn.",
        images: [
          "src/images/anh_quan_su.jpg",
          "src/images/anh_chup_lop_tieng_nhat.jpg",
        ],
      },
      {
        year: "02/2024 – 06/2024",
        position: "Host–Chatty Club (CLB Tiếng Anh) tại 4Cs Cafe",
        company: "4Cs Cafe",
        description:
          "Điều phối buổi sinh hoạt, dẫn dắt thảo luận và tạo môi trường giao tiếp tiếng Anh thân thiện. Thiết kế trò chơi và các bài học đa dạng hàng tuần để tăng sự hứng thú và hiệu quả.",
        images: [
          "src/images/host_chatty.jpg",
          "src/images/host_chatty_activity.jpg",
        ],
      },
      {
        year: "05/2023 & 10/2024",
        position: "Thành viên bộ phận ER & Logistic – Cantho Crescendo",
        company: "Cantho Crescendo",
        description:
          "Đảm nhận công tác hậu cần, hỗ trợ quan hệ đối ngoại và tiếp đón khách mời. Phối hợp với nhiều bộ phận trong khâu tổ chức và xử lý tình huống thực tế tại sự kiện.",
        images: [
          "src/images/canthocrescendo_all_team.jpg",
          "src/images/canthocrescendo_er_team.jpg",
        ],
      },
    ],
    projects: [
      {
        year: "09/2024 - 05/2025",
        name: "Dự án thiệp nảy mầm GreenMorri",
        description:
          "GreenMorri không chỉ là một tấm thiệp – đó là một hành trình đặc biệt, một chương đầy ý nghĩa trong cuốn sách về sự tái sinh và phát triển bền vững.",
        links: [
          {
            name: "Fanpage",
            url: "https://www.facebook.com/profile.php?id=61566949991543",
          },
          { name: "Website", url: "https://demo.greenmorri.com" },
        ],
        images: [
          "src/images/greenmorri_01.jpg",
          "src/images/greenmorri_02.jpg",
        ],
      },
      {
        year: "05/2025 - 09/2025",
        name: "WordieBee - Website học tập ngôn ngữ",
        description:
          "Dự án giúp hỗ trợ người học ngôn ngữ một cách hiệu quả. Chú trọng vào ôn tập từ vựng và tăng tính tương tác để rèn luyện kỹ năng. Dự án được sử dụng trong báo cáo tốt nghiệp.",
        links: [
          {
            name: "Intro clip",
            url: "https://www.youtube.com/watch?v=dHH2xrUzuwc",
          },
          {
            name: "Source Code",
            url: "https://github.com/minhngoc8a5cva/WDP301",
          },
        ],
        images: ["src/images/bee_homepage.png", "src/images/capstone_day.jpg"],
      },
    ],
  };
  res.json(history);
});

// Middleware để parse JSON
app.use(express.json());

// Endpoint xử lý form liên hệ
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validate dữ liệu
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng điền đầy đủ thông tin!",
      });
    }

    // Gửi email thông báo
    const emailSent = await sendNotificationEmail({ name, email, message });

    if (emailSent) {
      res.json({
        success: true,
        message: `Cảm ơn bạn ${name}! Tôi sẽ liên hệ lại sớm nhất có thể.`,
      });
    } else {
      res.json({
        success: true,
        message: `Cảm ơn bạn ${name}! Tin nhắn đã được gửi thành công.`,
      });
    }
  } catch (error) {
    console.error("Lỗi xử lý form liên hệ:", error);
    res.status(500).json({
      success: false,
      message: "Có lỗi xảy ra, vui lòng thử lại sau!",
    });
  }
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
  console.log(`Nhấn Ctrl+C để dừng server`);
});
