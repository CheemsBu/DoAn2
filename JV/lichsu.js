(function () {
    "use strict";

    const khung = document.getElementById("muc-don-hang");
    if (!khung) return;

    const doc = (khoa, macDinh) => {
        try { return JSON.parse(localStorage.getItem(khoa)) || macDinh; }
        catch (e) { return macDinh; }
    };

    function tao(the, chu, lop) {
        const el = document.createElement(the);
        el.textContent = chu;
        if (lop) el.className = lop;
        return el;
    }

    function thongBao(noiDung) {
        const hop = tao("div", "✓ " + noiDung);
        hop.setAttribute("role", "status");
        hop.style.cssText = "position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); z-index:9999;" +
            "width:320px; max-width:90vw; padding:30px 20px; box-sizing:border-box; text-align:center;" +
            "background:#ebf6e7; color:#267000; border-radius:8px; box-shadow:0 8px 40px rgba(0,0,0,0.2);" +
            "font:18px Arial, sans-serif;";
        document.body.appendChild(hop);
        setTimeout(() => hop.remove(), 2000);
    }

    function hienDonHang() {
        const dangNhap = doc("taiKhoanDangNhap", {});
        const tatCa = doc("lichSuDonHang", []);
        const cuaToi = tatCa.filter(d => d.username === dangNhap.username && d.trangThai !== "Đã hoàn thành");

        khung.replaceChildren(tao("h2", "Lịch sử đơn hàng"));
        if (!cuaToi.length) {
            khung.appendChild(tao("p", "Bạn chưa có đơn hàng nào."));
            return;
        }

        cuaToi.forEach(don => {
            const the = tao("article", "", "tk-don");
            const ds = document.createElement("ul");
            don.sanPham.forEach(sp => ds.appendChild(tao("li", sp.name + " × " + sp.quantity)));

            const nut = tao("button", "Đã nhận hàng", "tk-nut");
            nut.type = "button";
            nut.addEventListener("click", () => {
                don.trangThai = "Đã hoàn thành";
                localStorage.setItem("lichSuDonHang", JSON.stringify(tatCa));
                hienDonHang();
                thongBao("Cảm ơn đã mua sản phẩm cửa hàng!");
            });

            the.append(ds, tao("p", "Tổng giá: " + don.tong.toLocaleString() + " ₫", "tk-tong"),
                tao("p", "Trạng thái: " + (don.trangThai || "Chờ xác nhận")));
            if (don.trangThai !== "Đã hủy") the.appendChild(nut);
            khung.appendChild(the);
        });
    }

    hienDonHang();
})();