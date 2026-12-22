// Mỗi dòng: [tên, ảnh, cao (cm), nặng (g), giá]
const sanPham = {
  onepiece: {
    thuMuc: "One Piece",
    ds: [
      ["bộ 3 Luffy Zoro Sanji", "Bộ 3 LZS.jpg", 13, 200, 310000],
      ["Kaido lai rồng", "Kaido.jpg", 26, 1700, 560000],
      ["Râu đen", "Râu đen.jpg", 22, 1000, 470000],
      ["Luffy và Shanks", "Luffy và Shanks.jpg", 24, 1800, 790000],
      ["Big Mom", "Big Mom.jpg", 28, 1300, 545000],
      ["Zoro wano", "Zoro wano.jpg", 25, 800, 435000],
      ["Râu trắng", "Râu trắng.jpg", 11, 400, 188000],
      ["Sabo chibi", "Sabo.png", 12, 400, 180000],
      ["Ace", "Ace.jpg", 36, 1500, 350000],
      ["Katakuri", "Katakuri.jpg", 44, 2500, 910000],
      ["Law", "Law.jpg", 41, 1100, 505000],
      ["Luffy Gear 5", "Luffy gear 5.webp", 19, 300, 250000],
      ["Luffy", "Luffy.jpg", 25, 500, 300000],
      ["Marco", "Marco.webp", 34, 800, 419000],
      ["Sanji", "Sanji.jpg", 35, 1000, 400000],
      ["Zoro", "Zoro.jpg", 24, 450, 260000]
    ]
  },
  dragonball: {
    thuMuc: "Dragon Ball",
    ds: [
      ["Goku SSJ4", "Goku SSJ4.jpg", 30, 700, 310000],
      ["Trunks", "Trunks.jpg", 25, 1200, 550000],
      ["Gohan SSJ2", "Gohan SSJ2.jpg", 26, 430, 300000],
      ["Goku VS Vegeta", "Goku VS Vegeta.jpg", 17, 400, 389000],
      ["Tổng hợp biến thể Cell", "Cell.jpg", "8-10", 600, 329000],
      ["Rồng YoYo", "Rồng YoYo.jpg", 25, 1000, 413000],
      ["Frieza chibi", "Frieza.jpg", 9, 100, 164000],
      ["Goku UI chibi", "Goku UI chibi.png", 11, 500, 170000],
      ["Vegito", "Vegito Blue.png", 32, 900, 170000],
      ["SonGoku SSJ3", "Goku SSJ3.jpg", 40, 3900, 710000],
      ["Goku UI", "Goku UI.jpg", 29, 1400, 550000],
      ["Gogeta Blue", "Gogeta Blue.png", 32, 400, 160000],
      ["Vegeta SSJ", "Vegeta SSJ.jpg", 35, 2000, 599000],
      ["Vegeta", "Vegeta.jpg", 53, 3100, 649000],
      ["Broly", "Broly.jpg", 28, 1000, 557000],
      ["Gohan Beast", "Gohan.jpg", 38, 1000, 579000]
    ]
  },
  naruto: {
    thuMuc: "Naruto",
    ds: [
      ["Naruto Cửu Vĩ", "Naruto.jpg", 22, 300, 310000],
      ["Hokage Kakashi", "Hokage Kakashi.jpg", 22, 300, 210000],
      ["Pain Akatsuki", "Pain.jpg", "26,5", 1600, 474000],
      ["Cữu Vĩ Kurama", "Kurama.jpg", 16, 1600, 459000],
      ["Hokage Naruto", "Hokage Naruto.png", 30, 700, 460000],
      ["Uchiha Madara Lục Đạo", "Uchiha Madara.png", 28, 500, 255000],
      ["8 nhân vật chibi", "8 chibi.jpg", "6-8", 200, 300000],
      ["Sasuke Nguyền Ấn", "Sasuke Nguyền Ấn.jpg", 29, 500, 364000],
      ["Naruto Cửu Vĩ", "Naruto Cửu Vĩ.jpg", 28, 1500, 430000],
      ["Naruto Tiên Nhân", "Naruto Tiên Nhân.jpg", 42, 200, 520000],
      ["Minato", "Minato.jpg", 25, 300, 130000],
      ["Sasuke", "Sasuke.jpg", 42, 2000, 480000],
      ["Itachi Akatsuki", "Itachi.jpg", 35, 1700, 360000],
      ["Uchiha Obito", "Obito.jpg", 28, 900, 325000],
      ["Hatake Kakashi", "Kakashi.png", 30, 1100, 460000],
      ["Itachi Hắc Hỏa", "Itachi Hắc Hỏa.jpg", 29, 820, 389000]
    ]
  },
};

const HANG = "BANDAI"; // hãng sản xuất

const nhanVat = {
  "Ace": "Portgas D. Ace",
  "Katakuri": "Charlotte Katakuri",
  "Law": "Trafalgar D. Water Law",
  "Luffy Gear 5": "Monkey D. Luffy",
  "Luffy": "Monkey D. Luffy",
  "Marco": "Marco",
  "Sanji": "Vinsmoke Sanji",
  "Zoro": "Roronoa Zoro",
  "Vegito": "Vegito",
  "SonGoku SSJ3": "Son Goku",
  "Goku UI": "Son Goku",
  "Gogeta Blue": "Gogeta",
  "Vegeta SSJ": "Vegeta",
  "Vegeta": "Vegeta",
  "Broly": "Broly",
  "Gohan Beast": "Son Gohan",
  "Naruto Cửu Vĩ": "Uzumaki Naruto",
  "Naruto Tiên Nhân": "Uzumaki Naruto",
  "Minato": "Namikaze Minato",
  "Sasuke": "Uchiha Sasuke",
  "Itachi Akatsuki": "Uchiha Itachi",
  "Uchiha Obito": "Uchiha Obito",
  "Hatake Kakashi": "Hatake Kakashi",
  "Itachi Hắc Hỏa": "Uchiha Itachi",
};

// "Naruto Cửu Vĩ" -> "naruto-cuu-vi"
function taoMa(ten) {
  return ten.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/đ/g, "d").trim().replace(/\s+/g, "-");
}

function hienChiTiet(khung) {
  const id = new URLSearchParams(location.search).get("id");
  for (const { thuMuc, ds } of Object.values(sanPham)) {
    const sp = ds.find(p => taoMa(p[1].replace(/\.\w+$/, "")) === id);
    if (!sp) continue;
    const [ten, anh, cao, nang, gia] = sp;
    document.title = "Mô hình " + ten;
    const trang = thuMuc.toLowerCase().replace(" ", "") + ".html";
    khung.innerHTML = `
      <div class="chi-tiet-sp">
      <div class="duong-dan">
        <a href="trangchu.html">Trang chủ</a> / <a href="trangchu.html">Mô hình</a> /
        <a href="${thuMuc.toLowerCase().replace(" ", "")}.html">${thuMuc}</a> / Mô hình ${ten}
      </div>
      <div class="ten-sp"><h1 class="name">Mô hình ${ten}</h1></div>
      <div class="anh-sp"><img src="../Ảnh/${thuMuc}/${anh}" alt="Mô hình ${ten}"></div>
      <div class="thong-tin-sp">
              <p>Tình trạng: <span>Còn hàng</span> | Thương hiệu: <span>${HANG}</span></p>
              <div class="price">${gia.toLocaleString("vi-VN")}đ</div>
              <div class="so-luong">
                <button type="button" data-buoc="-1">−</button>
                <input id="so-luong" type="text" inputmode="numeric" maxlength="3" value="1" aria-label="Số lượng">
                <button type="button" data-buoc="1">+</button>
              </div>
              <a href="#" class="add-to-cart">THÊM VÀO GIỎ HÀNG</a>
              <hr>
              <p><b>Nhân vật: ${nhanVat[ten] || ten}</b></p>
              <p><b>Hãng sản xuất:</b> ${HANG}</p>
              <p><b>Kích thước:</b> ${cao}cm</p>
              <p><b>Chất liệu:</b> PVC</p>
      </div>
      <aside class="khung-cam-ket">
          <div class="cam-ket-shop">
            <h3>Shop Cam Kết</h3>
            <ul>
              <li>SẢN PHẨM CHÍNH HÃNG</li>
              <li>ĐỔI TRẢ LỖI NSX</li>
              <li>CÓ QUÀ TẶNG KÈM</li>
              <li>FREESHIP TỪ 300K</li>
            </ul>
          </div>
          <div class="luu-y">
            <b>Lưu ý mua hàng</b>
            <p>Hàng Order/PreOrder giá có thể thay đổi theo từng đợt, khách nhắn tin Facebook/Zalo để xác nhận giá trước khi đặt hàng</p>
          </div>
        </aside>
      </div>`;
    // Chỉ nhận chữ số; để trống hoặc nhập 0 thì trở về 1
    const oSoLuong = khung.querySelector("#so-luong");
    oSoLuong.oninput = () => oSoLuong.value = oSoLuong.value.replace(/\D/g, "");
    oSoLuong.onchange = () => oSoLuong.value = Math.max(1, Number(oSoLuong.value));
    khung.querySelectorAll("[data-buoc]").forEach(nut => nut.onclick = () => {
      const o = khung.querySelector("#so-luong");
      o.value = Math.max(1, Number(o.value) + Number(nut.dataset.buoc));
    });
    return;
  }
  khung.innerHTML = "<p>Không tìm thấy sản phẩm.</p>";
}

function taoTheSanPham(thuMuc, [ten, anh, cao, nang, gia]) {
  const hinh = `<img src="../Ảnh/${thuMuc}/${anh}" alt="Mô hình ${ten}">`;
  return `
    <div class="san-pham">
      <a href="chitietsanpham.html?id=${taoMa(anh.replace(/\.\w+$/, ""))}">${hinh}</a>
      <div class="mota-sp">
        <div class="name">Mô hình ${ten}</div>
        <div>Cao ${cao}cm - nặng ${nang}g - Hộp màu</div>
      </div>
      <div class="price">${gia.toLocaleString("en-US")} ₫</div>
      <a href="#" class="add-to-cart">THÊM VÀO GIỎ HÀNG</a>
    </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const chiTiet = document.getElementById("chi-tiet");
  if (chiTiet) hienChiTiet(chiTiet);

  for (const [ma, { thuMuc, ds }] of Object.entries(sanPham)) {
    const khung = document.getElementById("ds-" + ma);
    if (!khung) continue;
    const hienThi = khung.hasAttribute("data-tatca") ? ds : ds.slice(-8);
    if (khung) khung.innerHTML = hienThi.map(sp => taoTheSanPham(thuMuc, sp)).join("");
  }
});