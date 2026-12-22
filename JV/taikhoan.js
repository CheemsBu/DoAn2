(function () {
    "use strict";

    const doc = (khoa, macDinh) => {
        try { return JSON.parse(localStorage.getItem(khoa)) || macDinh; }
        catch (e) { return macDinh; }
    };
    const ghi = (khoa, giaTri) => localStorage.setItem(khoa, JSON.stringify(giaTri));

    const dangNhap = doc("taiKhoanDangNhap", null);
    const ds = doc("danhSachTaiKhoan", []);
    const tk = dangNhap && ds.find(t => t.username === dangNhap.username);

    if (!tk) {
        localStorage.removeItem("taiKhoanDangNhap");
        location.replace("dangnhap.html");
        return;
    }

    const formSua = document.getElementById("muc-sua");
    const formMatKhau = document.getElementById("muc-mat-khau");
    const thongBao = document.getElementById("tk-thong-bao");

    function hienThongTin() {
        document.getElementById("tk-ten").textContent = tk.username;
        document.querySelectorAll("[data-info]").forEach(el => {
            const khoa = el.dataset.info === "hoten" ? "username" : el.dataset.info;
            el.textContent = tk[khoa] || "Chưa cập nhật";
        });
    }

    function moMuc(muc) {
        ["thong-tin", "sua", "mat-khau", "don-hang"].forEach(m => {
            document.getElementById("muc-" + m).hidden = m !== muc;
        });
        document.querySelectorAll("[data-muc]").forEach(nut => {
            nut.classList.toggle("chon", nut.dataset.muc === muc);
        });
        thongBao.textContent = "";
        if (muc === "sua") {
            document.getElementById("tk-hoten").value = tk.username;
            ["email", "phone", "diachi"].forEach(k => formSua.elements[k].value = tk[k] || "");
        }
        if (muc === "mat-khau") formMatKhau.reset();
    }

    document.querySelectorAll("[data-muc]").forEach(nut => {
        nut.addEventListener("click", () => moMuc(nut.dataset.muc));
    });

    formSua.addEventListener("submit", e => {
        e.preventDefault();
        ["phone", "diachi"].forEach(k => tk[k] = formSua.elements[k].value.trim());
        ghi("danhSachTaiKhoan", ds);
        hienThongTin();
        moMuc("thong-tin");
        thongBao.textContent = "Đã lưu thay đổi.";
    });

    formMatKhau.addEventListener("submit", e => {
        e.preventDefault();
        const { cu, moi, lai } = formMatKhau.elements;
        if (cu.value !== tk.password) {
            thongBao.textContent = "Mật khẩu hiện tại không đúng.";
        } else if (moi.value !== lai.value) {
            thongBao.textContent = "Hai mật khẩu mới không khớp.";
        } else {
            tk.password = moi.value;
            ghi("danhSachTaiKhoan", ds);
            formMatKhau.reset();
            thongBao.textContent = "Đã đổi mật khẩu.";
        }
    });

    document.getElementById("tk-dang-xuat").addEventListener("click", () => {
        localStorage.removeItem("taiKhoanDangNhap");
        location.href = "dangnhap.html";
    });

    hienThongTin();
    moMuc("thong-tin");
})();