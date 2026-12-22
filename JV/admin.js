(function () {
    "use strict";

    const doc = (khoa, macDinh) => {
        try { return JSON.parse(localStorage.getItem(khoa)) || macDinh; }
        catch (e) { return macDinh; }
    };
    const ghi = (khoa, giaTri) => localStorage.setItem(khoa, JSON.stringify(giaTri));
    const $ = id => document.getElementById(id);
    // Chống chèn mã HTML từ dữ liệu người dùng nhập
    const an = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const tien = so => Number(so).toLocaleString("vi-VN") + " ₫";

    // Chỉ tài khoản adminshop được vào
    const dangNhap = doc("taiKhoanDangNhap", {});
    if ((dangNhap.username || "").toLowerCase() !== "adminshop") {
        location.replace("dangnhap.html");
        return;
    }

    const taiKhoan = () => doc("danhSachTaiKhoan", []);
    const donHang = () => doc("lichSuDonHang", []);
    const trangThai = d => d.trangThai || "Chờ xác nhận";

    // Mục tự nhập, lưu trong localStorage
    const tuNhap = (ten, khoa, cot) => ({
        ten, khoa, cot,
        dong: () => doc(khoa, []).map(d => d.map(an))
    });

    const muc = {
        taikhoan: {
            ten: "Tài khoản", cot: ["Tên đăng nhập", "Email", "Điện thoại", "Địa chỉ", "Thao tác"],
            // Không hiển thị tài khoản admin
            dong: () => taiKhoan()
                .filter(t => String(t.username).toLowerCase() !== "adminshop")
                .map(t => [an(t.username), an(t.email), an(t.phone), an(t.diachi),
                    `<button class="huy" data-tk="${an(t.username)}">Xóa</button>`])
        },
        sanpham: {
            ten: "Sản phẩm", cot: ["Ảnh", "Tên mô hình", "Bộ truyện", "Cao (cm)", "Nặng (g)", "Giá"],
            // sanPham lấy từ sanpham.js
            dong: () => Object.values(sanPham).flatMap(({ thuMuc, ds }) =>
                ds.map(([ten, anh, cao, nang, gia]) =>
                    [`<img src="../Ảnh/${thuMuc}/${anh}" alt="">`, an(ten), thuMuc, cao, nang, tien(gia)]))
        },
        nhacungcap: tuNhap("Nhà cung cấp", "dsNhaCungCap", ["Tên", "Điện thoại", "Địa chỉ"]),
        donhang: {
            ten: "Đơn hàng", cot: ["Ngày đặt", "Khách hàng", "Sản phẩm", "Thanh toán", "Tổng tiền", "Trạng thái", "Thao tác"],
            dong: () => donHang().map((d, i) => {
                const tt = trangThai(d);
                let nut = `<button data-xem="${i}">Chi tiết</button>`;
                if (tt === "Chờ xác nhận") {
                    nut += `<button class="ok" data-i="${i}" data-moi="Đang giao">Xác nhận & Giao</button><button class="huy" data-i="${i}" data-moi="Đã hủy">Hủy đơn</button>`;
                }
                return [an(d.ngay), an(d.nguoiNhan) + "<br>" + an(d.phone),
                    d.sanPham.map(s => an(s.name) + " × " + Number(s.quantity)).join("<br>"),
                    an(d.thanhToan), tien(d.tong), an(tt), nut];
            })
        },
        khuyenmai: tuNhap("Khuyến mãi", "dsKhuyenMai", ["Mã", "Nội dung", "Giảm", "Hạn dùng"]),
        thongke: {
            ten: "Thống kê báo cáo", cot: ["Tháng", "Số đơn (không tính hủy)", "Doanh thu đơn hoàn thành"],
            dong: () => {
                const thang = {};
                donHang().filter(d => trangThai(d) !== "Đã hủy").forEach(d => {
                    const m = String(d.ngay).match(/\d{1,2}\/(\d{1,2})\/(\d{4})/);
                    const t = thang[m ? m[1] + "/" + m[2] : "Khác"] ||= { so: 0, tong: 0 };
                    t.so++;
                    if (trangThai(d) === "Đã hoàn thành") t.tong += d.tong;
                });
                return Object.entries(thang).map(([k, v]) => [k, v.so, tien(v.tong)]);
            }
        },
        phanquyen: {
            ten: "Phân quyền tài khoản", cot: ["Tên đăng nhập", "Quyền"],
            dong: () => taiKhoan().map(t => [an(t.username),
                String(t.username).toLowerCase() === "adminshop" ? "Quản trị viên" : "Khách hàng"])
        }
    };

    let dangChon = "donhang";

    function ve() {
        const m = muc[dangChon];
        const tu = $("tim").value.toLowerCase();
        const loc = $("loc").value;
        let html = "<tr>" + m.cot.map(c => `<th>${c}</th>`).join("") + (m.khoa ? "<th></th>" : "") + "</tr>";
        let soDong = 0;

        m.dong().forEach((d, i) => {
            const chu = d.join(" ").replace(/<[^>]*>/g, " ").toLowerCase();
            if (!chu.includes(tu) || (dangChon === "donhang" && loc && d[5] !== loc)) return;
            soDong++;
            html += "<tr>" + d.map(o => `<td>${o}</td>`).join("") +
                (m.khoa ? `<td><button class="huy" data-xoa="${i}">Xóa</button></td>` : "") + "</tr>";
        });

        if (!soDong) html += `<tr><td colspan="7">Chưa có dữ liệu.</td></tr>`;
        $("bang").innerHTML = html;
    }

    function chon(k) {
        dangChon = k;
        const m = muc[k];
        document.querySelectorAll("#menu button").forEach(b => b.classList.toggle("active", b.dataset.k === k));
        $("tieuDe").textContent = m.ten;
        $("tim").value = "";
        $("loc").value = "";
        $("loc").hidden = k !== "donhang";
        $("formThem").hidden = !m.khoa;
        $("formThem").innerHTML = m.khoa
            ? m.cot.map(c => `<input placeholder="${c}" aria-label="${c}" required>`).join("") + '<button class="ok">Thêm</button>'
            : "";
        ve();
    }

    $("menu").innerHTML = Object.entries(muc).map(([k, m]) => `<button type="button" data-k="${k}">${m.ten}</button>`).join("");
    $("loc").innerHTML = '<option value="">Tất cả trạng thái</option>' +
        ["Chờ xác nhận", "Đang giao", "Đã hoàn thành", "Đã hủy"].map(t => `<option>${t}</option>`).join("");

    $("menu").onclick = e => { if (e.target.dataset.k) chon(e.target.dataset.k); };
    $("tim").oninput = ve;
    $("loc").onchange = ve;

    $("formThem").onsubmit = e => {
        e.preventDefault();
        const khoa = muc[dangChon].khoa;
        const moi = Array.from(e.target.querySelectorAll("input"), o => o.value.trim());
        ghi(khoa, [...doc(khoa, []), moi]);
        e.target.reset();
        ve();
    };

    $("bang").onclick = e => {
        const { xem, i, moi, xoa, tk } = e.target.dataset;
        if (tk !== undefined && confirm(`Xóa tài khoản "${tk}"?`)) {
            ghi("danhSachTaiKhoan", taiKhoan().filter(t => t.username !== tk));
            ve();
        }
        const ds = donHang();
        if (xem !== undefined) {
            const d = ds[xem];
            alert(`Người nhận: ${d.nguoiNhan}\nSĐT: ${d.phone}\nĐịa chỉ: ${d.diachi}\nTổng: ${tien(d.tong)}`);
        }
        if (moi && (moi !== "Đã hủy" || confirm("Hủy đơn này?"))) {
            ds[i].trangThai = moi;
            ghi("lichSuDonHang", ds);
            ve();
        }
        if (xoa !== undefined && confirm("Xóa dòng này?")) {
            const khoa = muc[dangChon].khoa;
            const cu = doc(khoa, []);
            cu.splice(xoa, 1);
            ghi(khoa, cu);
            ve();
        }
    };

    // Cập nhật khi trang khác thay đổi dữ liệu
    window.addEventListener("storage", ve);
    chon("donhang");
})();