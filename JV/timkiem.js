// Tìm kiếm: lấy các khung sản phẩm có sẵn từ những trang danh mục rồi lọc theo từ khóa
const TRANG_DANH_MUC = [
    { file: "onepiece.html", ten: "One Piece" },
    { file: "dragonball.html", ten: "Dragon Ball" },
    { file: "naruto.html", ten: "Naruto" }
];

function chuanHoa(chuoi) {
    return chuoi.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/\s+/g, " ").trim();
}

// Mở trang danh mục trong khung ẩn (để JS của trang đó kịp tạo sản phẩm)
function laySanPham(trang) {
    return new Promise(function (xong) {
        const khung = document.createElement("iframe");
        khung.style.cssText = "position:absolute;left:-9999px;width:1200px;height:800px;visibility:hidden";

        khung.onload = function () {
            let soLanThu = 0;
            (function doc() {
                let the = [];
                try {
                    the = Array.from(khung.contentDocument.querySelectorAll(".sx-sp > *"));
                } catch (loi) {
                    console.error("Không đọc được " + trang.file, loi);
                }
                if (the.length === 0 && soLanThu++ < 20) {
                    setTimeout(doc, 150);
                    return;
                }
                const ketQua = the.map(function (sp) {
                    const anh = Array.from(sp.querySelectorAll("img"), img => img.alt).join(" ");
                    return {
                        phanTu: document.importNode(sp, true),
                        noiDung: chuanHoa(sp.textContent + " " + anh + " " + trang.ten)
                    };
                });
                khung.remove();
                xong(ketQua);
            })();
        };

        khung.src = trang.file;
        document.body.appendChild(khung);
    });
}

// Header được include.js chèn vào sau, nên chờ ô tìm kiếm xuất hiện rồi điền lại từ khóa
function dienTuKhoa(tuKhoa) {
    function dien() {
        const o = document.querySelector('.tim-kiem input[name="q"]');
        if (o) o.value = tuKhoa;
        return !!o;
    }
    if (dien()) return;
    const theoDoi = new MutationObserver(function () {
        if (dien()) theoDoi.disconnect();
    });
    theoDoi.observe(document.body, { childList: true, subtree: true });
}

document.addEventListener("DOMContentLoaded", async function () {
    const tuKhoa = (new URLSearchParams(location.search).get("q") || "").trim();
    const tieuDe = document.getElementById("tieu-de");
    const danhSach = document.getElementById("ds-timkiem");
    const thongBao = document.getElementById("thong-bao");

    dienTuKhoa(tuKhoa);
    thongBao.textContent = "Đang tìm sản phẩm...";

    const tatCa = (await Promise.all(TRANG_DANH_MUC.map(laySanPham))).flat();
    const cacTu = chuanHoa(tuKhoa).split(" ");
    // Sản phẩm phải chứa đủ mọi từ đã gõ; không gõ gì thì hiện tất cả
    const ketQua = tatCa.filter(sp => cacTu.every(tu => sp.noiDung.includes(tu)));

    ketQua.forEach(sp => danhSach.appendChild(sp.phanTu));

    if (tuKhoa) {
        tieuDe.textContent = '— KẾT QUẢ TÌM KIẾM: "' + tuKhoa + '" —';
    }
    if (tatCa.length === 0) {
        thongBao.textContent = "Chưa tải được sản phẩm. Hãy chạy web bằng Live Server và kiểm tra lại các trang danh mục.";
    } else if (ketQua.length === 0) {
        thongBao.textContent = "Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác, ví dụ: Luffy, Goku, Naruto.";
    } else {
        thongBao.textContent = "Có " + ketQua.length + " sản phẩm.";
    }
});