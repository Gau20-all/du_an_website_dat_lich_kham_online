/* Thiết lập định dạng chung */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
    scroll-behavior: smooth;
}

body {
    background-color: #f8f9fa;
    color: #333;
}

/* Thanh Menu (Navbar) */
.navbar {
    background-color: #007bff;
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 8%;
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.navbar .logo {
    font-size: 22px;
    font-weight: bold;
}

.navbar .menu a {
    color: #e0e0e0;
    text-decoration: none;
    margin-left: 25px;
    font-weight: bold;
}

.navbar .menu a:hover, .navbar .menu a.active {
    color: white;
}

/* Banner Giới Thiệu (Hero Section) */
.hero {
    background-color: #0056b3;
    color: white;
    padding: 80px 8%;
}

.hero h1 {
    font-size: 38px;
    margin-bottom: 15px;
}

.hero p {
    font-size: 16px;
    margin-bottom: 25px;
    color: #f1f1f1;
}

.btn-hero {
    display: inline-block;
    padding: 12px 25px;
    background-color: #28a745;
    color: white;
    text-decoration: none;
    font-weight: bold;
    border-radius: 5px;
}

/* Định dạng các Khối lớn (Sections) */
.section {
    padding: 60px 8%;
}

.section-title {
    text-align: center;
    font-size: 28px;
    color: #007bff;
    margin-bottom: 35px;
}

/* Hệ thống chia lưới dạng ô (Grid) cho cả nhóm dùng chung */
.grid-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 25px;
}

/* Card Chuyên khoa (Trang chủ) & Card Bác sĩ (Trang bạn A) */
.card-khoa, .card-bs {
    background-color: white;
    padding: 25px;
    border-radius: 8px;
    text-align: center;
    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}

.icon-khoa, .avatar-bs {
    font-size: 40px;
    margin-bottom: 15px;
}

.sub-bs {
    color: #007bff;
    font-weight: bold;
    margin-bottom: 10px;
}

.exp-bs {
    font-size: 13px;
    color: #666;
}

/* Khối bao quanh Form đặt lịch */
.container {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 60px 20px;
    background-color: #f1f5f9;
}

.form-box {
    background-color: white;
    padding: 35px;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    width: 100%;
    max-width: 480px;
}

.form-box h2 {
    color: #007bff;
    margin-bottom: 20px;
    text-align: center;
}

.input-group {
    margin-bottom: 15px;
}

.input-group label {
    display: block;
    margin-bottom: 6px;
    font-weight: bold;
}

.input-group input, .input-group select {
    width: 100%;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
    outline: none;
}

/* Nút xác nhận đặt lịch */
.btn-submit {
    width: 100%;
    padding: 12px;
    background-color: #28a745;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 16px;
    font-weight: bold;