// ========================================
// QUẢN LÝ ĐĂNG KÝ - ĐĂNG NHẬP
// ========================================

(function () {

    "use strict";

    // ========================================
    // 1. QUẢN LÝ TÀI KHOẢN
    // ========================================

    // Lấy danh sách tài khoản
    function layDanhSachTaiKhoan() {

        try {

            return JSON.parse(
                localStorage.getItem("danhSachTaiKhoan")
            ) || [];

        } catch (error) {

            console.error("Lỗi đọc tài khoản:", error);

            return [];

        }
    }

    // Lưu danh sách tài khoản
    function luuDanhSachTaiKhoan(dsTaiKhoan) {

        localStorage.setItem(
            "danhSachTaiKhoan",
            JSON.stringify(dsTaiKhoan)
        );

    }


    // Tạo sẵn tài khoản quản trị nếu chưa có
    const TEN_ADMIN = "adminshop";

    function taoTaiKhoanAdmin() {

        // Bỏ các tài khoản "Nguyễn Phú" bị tạo lặp
        const dsTaiKhoan = layDanhSachTaiKhoan().filter(function (tk) {
            return !(tk.username === "Nguyễn Phú" && tk.email === "admin@shop.com");
        });
        luuDanhSachTaiKhoan(dsTaiKhoan);

        const daCo = dsTaiKhoan.some(function (tk) {
            return (tk.username || "").toLowerCase() === TEN_ADMIN;
        });

        if (daCo) return;

        dsTaiKhoan.push({
            email: "admin@shop.com",
            username: TEN_ADMIN,
            phone: "0334783066",
            diachi: "Hải Dương",
            password: "12345"
        });

        luuDanhSachTaiKhoan(dsTaiKhoan);

    }


    // ========================================
    // 2. THÔNG BÁO ĐĂNG KÝ
    // ========================================

    let henAnThongBao;

    function hienThongBao(noiDung, laLoi) {

        let hop = document.getElementById(
            "thong-bao-dang-ky"
        );

        if (!hop) {

            hop = document.createElement("div");

            hop.id = "thong-bao-dang-ky";

            hop.setAttribute("role", "status");

            hop.style.cssText =
                "position:fixed;" +
                "top:50%;" +
                "left:50%;" +
                "transform:translate(-50%,-50%);" +
                "z-index:9999;" +
                "width:320px;" +
                "max-width:90vw;" +
                "padding:30px 20px;" +
                "box-sizing:border-box;" +
                "text-align:center;" +
                "background:#ebf6e7;" +
                "color:#267000;" +
                "border-radius:8px;" +
                "box-shadow:0 8px 40px rgba(0,0,0,0.2);" +
                "font:18px Arial,sans-serif;" +
                "pointer-events:none;" +
                "transition:opacity 0.3s;" +
                "opacity:0;";

            hop.innerHTML =

                '<div style="' +
                'width:56px;' +
                'height:56px;' +
                'margin:0 auto 18px;' +
                'border:3px solid #3ca600;' +
                'border-radius:50%;' +
                'font-size:32px;' +
                'line-height:56px;' +
                'color:#3ca600;">' +

                '✓</div>' +

                '<div></div>';

            document.body.appendChild(hop);

        }

        hop.lastElementChild.textContent = noiDung;

        // Xanh: thành công, đỏ: lỗi
        const mau = laLoi ? "#d32f2f" : "#3ca600";
        hop.style.background = laLoi ? "#fdecea" : "#ebf6e7";
        hop.style.color = laLoi ? "#a31515" : "#267000";
        hop.firstElementChild.style.borderColor = mau;
        hop.firstElementChild.style.color = mau;
        hop.firstElementChild.textContent = laLoi ? "✕" : "✓";

        hop.style.opacity = "1";

        clearTimeout(henAnThongBao);

        henAnThongBao = setTimeout(function () {

            hop.style.opacity = "0";

        }, 2000);

    }


    // ========================================
    // 3. XỬ LÝ ĐĂNG KÝ
    // ========================================

    function xuLyDangKy() {

        const formDangKy = document.getElementById(
            "form-dang-ky"
        );

        if (!formDangKy) return;

        formDangKy.addEventListener("submit", function (e) {

            e.preventDefault();

            // Lấy thông tin người đăng ký
            const email = formDangKy.elements["email"].value.trim();

            const username = formDangKy.elements["username"].value.trim();

            const phone = formDangKy.elements["phone"].value.trim();

            const diachi = formDangKy.elements["diachi"].value.trim();

            const password = formDangKy.elements["password"].value;


            // Lấy danh sách tài khoản hiện có
            const dsTaiKhoan = layDanhSachTaiKhoan();


            // Kiểm tra tài khoản đã tồn tại
            const daTonTai = dsTaiKhoan.some(function (tk) {

                return (tk.username || "").toLowerCase()
                    === username.toLowerCase()

                    || (tk.email || "").toLowerCase()
                    === email.toLowerCase();

            });


            if (daTonTai) {

                hienThongBao("Tên đăng nhập hoặc email đã được sử dụng!", true);

                return;

            }


            // Tạo tài khoản mới
            const taiKhoanMoi = {

                email: email,

                username: username,

                phone: phone,

                diachi: diachi,

                password: password

            };


            // Thêm tài khoản vào danh sách
            dsTaiKhoan.push(taiKhoanMoi);


            // Lưu tài khoản vào LocalStorage
            try {

                luuDanhSachTaiKhoan(dsTaiKhoan);

            } catch (error) {

                console.error("Lỗi lưu tài khoản:", error);

                hienThongBao("Không thể lưu tài khoản!", true);

                return;

            }


            // Hiển thị thông báo đăng ký thành công
            hienThongBao(
                "Đăng ký tài khoản thành công!"
            );


            // Chuyển về trang đăng nhập sau 2 giây
            setTimeout(function () {

                window.location.href = "dangnhap.html";

            }, 2000);

        });

    }


    // ========================================
    // 4. XỬ LÝ ĐĂNG NHẬP
    // ========================================

    function xuLyDangNhap() {

        const formDangNhap = document.getElementById(
            "form-dang-nhap"
        );

        if (!formDangNhap) return;

        formDangNhap.addEventListener("submit", function (e) {

            e.preventDefault();


            // Lấy thông tin đăng nhập
            const username = formDangNhap.elements["username"].value.trim();

            const password = formDangNhap.elements["password"].value;


            // Lấy danh sách tài khoản
            const dsTaiKhoan = layDanhSachTaiKhoan();


            // Kiểm tra thông tin đăng nhập
            const taiKhoan = dsTaiKhoan.find(function (tk) {

                return (tk.username || "").toLowerCase()
                    === username.toLowerCase()

                    && tk.password === password;

            });


            if (!taiKhoan) {

                hienThongBao("Tên đăng nhập hoặc mật khẩu không chính xác!", true);

                return;

            }


            // Lưu trạng thái đăng nhập
            localStorage.setItem(
                "taiKhoanDangNhap",

                JSON.stringify({

                    username: taiKhoan.username,

                    email: taiKhoan.email

                })
            );


            hienThongBao("Đăng nhập thành công!");

            setTimeout(function () {
                // Mọi tài khoản đều về trang chủ
                if (taiKhoan.username.toLowerCase() === TEN_ADMIN) {
                    // Đánh dấu để trang chủ mở khung admin
                    sessionStorage.setItem("moTrangAdmin", "1");
                }

                window.location.href = "trangchu.html";
            }, 2000);

        });

    }


    // ========================================
    // QUÊN MẬT KHẨU
    // ========================================

    function xuLyQuenMatKhau() {

        const form = document.getElementById("form-quen-mat-khau");

        if (!form) return;

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const email = form.elements["email"].value.trim().toLowerCase();
            const username = form.elements["username"].value.trim().toLowerCase();

            const dsTaiKhoan = layDanhSachTaiKhoan();

            // Email và tên đăng nhập phải cùng thuộc một tài khoản
            const taiKhoan = dsTaiKhoan.find(function (tk) {
                return (tk.email || "").toLowerCase() === email
                    && (tk.username || "").toLowerCase() === username;
            });

            if (!taiKhoan) {
                hienThongBao("Email hoặc tên đăng nhập không đúng!", true);
                return;
            }

            // Đặt lại mật khẩu về "1"
            taiKhoan.password = "1";
            luuDanhSachTaiKhoan(dsTaiKhoan);

            hienThongBao('Mật khẩu đã được đặt về "1"');

            setTimeout(function () {
                window.location.href = "dangnhap.html";
            }, 2000);

        });

    }


    // ========================================
    // 5. CẬP NHẬT HEADER TOÀN WEBSITE
    // ========================================

    
    function capNhatHeader() {

        const nutDangNhap = document.querySelector(
            "[data-auth-link]"
        );

        if (!nutDangNhap) return;

        // Lấy thông tin tài khoản đang đăng nhập
        let taiKhoan = null;

        try {
            taiKhoan = JSON.parse(
                localStorage.getItem("taiKhoanDangNhap")
            );
        } catch (error) {
            console.error("Lỗi thông tin đăng nhập:", error);
        }

        if (taiKhoan) {

            // Đã đăng nhập: chuyển thành Tài khoản
            nutDangNhap.textContent = "🔑 TÀI KHOẢN";

            // Nhấn vào sẽ chuyển đến trang tài khoản
            nutDangNhap.href = "taikhoan.html";

            nutDangNhap.onclick = null;

        } else {

            // Chưa đăng nhập
            nutDangNhap.textContent = "🔑 ĐĂNG NHẬP";

            nutDangNhap.href = "dangnhap.html";

            nutDangNhap.onclick = null;

        }
    }

    
    // ========================================
    // TRANG CON ADMIN TRÊN TRANG CHỦ
    // ========================================

    function hienTrangAdmin() {

        if (document.getElementById("khung-admin")) return;

        const lop = document.createElement("div");
        lop.id = "khung-admin";
        lop.style.cssText =
            "position:fixed;inset:0;z-index:9998;" +
            "background:rgba(0,0,0,0.5);" +
            "display:flex;align-items:center;justify-content:center;";

        lop.innerHTML =
            '<div style="position:relative;width:90vw;height:85vh;' +
            'background:#fff;border-radius:8px;padding-top:44px;' +
            'box-sizing:border-box;">' +
            '<button type="button" aria-label="Đóng" style="position:absolute;' +
            'top:8px;right:12px;font-size:22px;border:none;' +
            'background:none;cursor:pointer;">✕</button>' +
            '<iframe src="admin.html" title="Trang quản trị" ' +
            'style="width:100%;height:100%;border:none;"></iframe>' +
            '</div>';

        lop.querySelector("button").onclick = function () {
            lop.remove();
        };

        document.body.appendChild(lop);

    }

    function xuLyTrangAdmin() {

        if (!location.pathname.endsWith("trangchu.html")) return;

        let taiKhoan = null;

        try {
            taiKhoan = JSON.parse(localStorage.getItem("taiKhoanDangNhap"));
        } catch (error) {
            console.error("Lỗi thông tin đăng nhập:", error);
        }

        if (!taiKhoan || (taiKhoan.username || "").toLowerCase() !== TEN_ADMIN) return;

        // Nút mở lại khung admin sau khi đã đóng
        const nut = document.createElement("button");
        nut.type = "button";
        nut.textContent = "⚙ Quản trị";
        nut.style.cssText =
            "position:fixed;right:20px;bottom:20px;z-index:9997;" +
            "padding:10px 16px;border:none;border-radius:20px;" +
            "background:#222;color:#fff;cursor:pointer;";
        nut.onclick = hienTrangAdmin;
        document.body.appendChild(nut);

        // Tự mở một lần ngay sau khi đăng nhập
        if (sessionStorage.getItem("moTrangAdmin")) {
            sessionStorage.removeItem("moTrangAdmin");
            hienTrangAdmin();
        }

    }


    // ========================================
    // NÚT MẮT HIỆN / ẨN MẬT KHẨU
    // ========================================

    function xuLyNutMat() {

        document.querySelectorAll(".eye").forEach(function (nut) {

            nut.addEventListener("click", function () {

                const o = nut.parentElement.querySelector("input");
                const hien = o.type === "password";

                o.type = hien ? "text" : "password";
                nut.classList.toggle("hien", hien);
                nut.setAttribute("aria-label", hien ? "Ẩn mật khẩu" : "Hiện mật khẩu");

            });

        });

    }


    // ========================================
    // 6. KHỞI ĐỘNG CÁC CHỨC NĂNG
    // ========================================

    function khoiTao() {

        // Tạo tài khoản admin
        taoTaiKhoanAdmin();

        // Khởi động đăng ký
        xuLyDangKy();

        // Khởi động đăng nhập
        xuLyDangNhap();

        // Khởi động quên mật khẩu
        xuLyQuenMatKhau();

        // Nút mắt ở ô mật khẩu
        xuLyNutMat();

        // Khung admin trên trang chủ
        xuLyTrangAdmin();

        // Cập nhật Header nếu đã tồn tại
        capNhatHeader();

    }


    // Chờ include.js tải xong Header và Footer
    document.addEventListener(
        "includesLoaded",
        capNhatHeader
    );


    // Khởi động khi HTML đã tải xong
    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            khoiTao,
            { once: true }
        );

    } else {

        khoiTao();

    }

})();