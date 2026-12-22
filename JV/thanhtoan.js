(function () {
    "use strict";

    const doc = (khoa, macDinh) => {
        try { return JSON.parse(localStorage.getItem(khoa)) || macDinh; }
        catch (e) { return macDinh; }
    };
    const tien = so => so.toLocaleString() + " ₫";

    const cart = doc("cart", []);
    const dangNhap = doc("taiKhoanDangNhap", {});
    const tk = doc("danhSachTaiKhoan", []).find(t => t.username === dangNhap.username) || {};
    const form = document.getElementById("form");

    // Điền sẵn thông tin từ tài khoản
    form.elements.ten.value = tk.username || "";
    form.elements.phone.value = tk.phone || "";
    form.elements.diachi.value = tk.diachi || "";

    let tong = 0;
    cart.forEach(sp => {
        const li = document.createElement("li");
        const anh = document.createElement("img");
        const tt = document.createElement("div");
        anh.src = sp.image;
        anh.alt = sp.name;
        [["p", sp.name], ["p", "Số lượng: " + sp.quantity], ["b", tien(sp.price * sp.quantity)]].forEach(([the, chu]) => {
            const el = document.createElement(the);
            el.textContent = chu;
            tt.appendChild(el);
        });
        li.append(anh, tt);
        document.getElementById("ds").appendChild(li);
        tong += sp.price * sp.quantity;
    });
    document.getElementById("tong").textContent = tien(tong);

    const khungQr = document.getElementById("khung-qr");
    const nut = document.getElementById("nut");
    document.getElementById("tien-qr").textContent = tien(tong);

    // ---------- Mã giảm giá (tạo ở trang admin) ----------
    // Mỗi dòng: [Mã, Nội dung, Giảm, Hạn dùng = số lượt còn lại]
    const oMa = document.getElementById("ma");
    const tbMa = document.getElementById("tb-ma");
    let maDangDung = "";
    let tienGiam = 0;

    const timMa = (ds, ma) => ds.find(d => d[0].toLowerCase() === ma.toLowerCase());

    // "10%" hoặc "10" = phần trăm; "50000", "50.000đ", "50k" = số tiền
    function tinhGiam(chu) {
        const s = String(chu).toLowerCase().replace(/\s/g, "");
        let so;
        if (s.includes("%")) so = tong * parseFloat(s.replace(",", ".")) / 100;
        else {
            so = Number(s.replace(/\D/g, ""));
            if (s.endsWith("k")) so *= 1000;
            else if (so <= 100) so = tong * so / 100;
        }
        return Math.min(Math.round(so) || 0, tong);
    }

    function apMa(ma) {
        const dong = ma && timMa(doc("dsKhuyenMai", []), ma);
        maDangDung = "";
        tienGiam = 0;
        let loi = "";
        if (ma && !dong) loi = "Mã giảm giá không tồn tại.";
        else if (dong && !(parseInt(dong[3], 10) > 0)) loi = "Mã giảm giá đã hết lượt dùng.";
        else if (dong && !(tienGiam = tinhGiam(dong[2]))) loi = "Mã này chưa có mức giảm hợp lệ.";
        else if (dong) maDangDung = dong[0];

        tbMa.textContent = loi || (maDangDung ? "Đã áp dụng mã " + maDangDung : "");
        tbMa.className = loi ? "loi" : "";
        document.getElementById("dong-giam").hidden = !tienGiam;
        document.getElementById("tien-giam").textContent = "-" + tien(tienGiam);
        document.getElementById("tong").textContent = tien(tong - tienGiam);
        document.getElementById("tien-qr").textContent = tien(tong - tienGiam);
        return !loi;
    }

    document.getElementById("ap-ma").addEventListener("click", () => apMa(oMa.value.trim()));
    oMa.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            e.preventDefault();
            apMa(oMa.value.trim());
        }
    });

    // Đổi phương thức thì ẩn mã QR
    form.addEventListener("change", e => {
        if (e.target.name !== "pttt") return;
        khungQr.hidden = true;
        nut.textContent = "Xác nhận đặt hàng";
    });

    document.getElementById("dong").addEventListener("click", () => parent.postMessage("dong", "*"));

    form.addEventListener("submit", e => {
        e.preventDefault();
        if (!cart.length) return;

        // Kiểm tra lại mã trước khi đặt (có thể vừa hết lượt)
        if (!apMa(oMa.value.trim())) return;

        // Chọn QR: lần bấm đầu hiện mã, lần sau mới đặt hàng
        const quaQr = form.elements.pttt.value === "qr";
        if (quaQr && khungQr.hidden) {
            khungQr.hidden = false;
            nut.textContent = "Tôi đã chuyển khoản";
            khungQr.scrollIntoView({ block: "nearest" });
            return;
        }

        const donHang = doc("lichSuDonHang", []);
        donHang.push({
            username: tk.username,
            ngay: new Date().toLocaleString("vi-VN"),
            sanPham: cart,
            tong: tong - tienGiam,
            maGiam: maDangDung,
            tienGiam: tienGiam,
            nguoiNhan: form.elements.ten.value.trim(),
            phone: form.elements.phone.value.trim(),
            diachi: form.elements.diachi.value.trim(),
            thanhToan: quaQr ? "Qua QR" : "Sau khi nhận hàng"
        });
        localStorage.setItem("lichSuDonHang", JSON.stringify(donHang));
        localStorage.removeItem("cart");

        // Đặt hàng thành công: trừ 1 lượt dùng của mã
        if (maDangDung) {
            const dsMa = doc("dsKhuyenMai", []);
            const dong = timMa(dsMa, maDangDung);
            dong[3] = String(parseInt(dong[3], 10) - 1);
            localStorage.setItem("dsKhuyenMai", JSON.stringify(dsMa));
        }
        parent.postMessage("da-dat-hang", "*");
    });
})();