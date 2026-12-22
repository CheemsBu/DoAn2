// ------------------- Cập nhật số lượng trên biểu tượng giỏ -------------------
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.querySelector('.gio-hang span');
    if (cartCount) cartCount.textContent = total;
}

// ------------------- Lưu / thêm vào giỏ hàng -------------------
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(product, soLuong = 1) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const index = cart.findIndex(item => item.name === product.name && item.image === product.image);
    if (index >= 0) {
        cart[index].quantity += soLuong;
    } else {
        cart.push({ ...product, quantity: soLuong });
    }
    saveCart(cart);
}

// ------------------- Thông báo đã thêm vào giỏ -------------------
let henAnThongBao;
function hienThongBao(noiDung, laLoi) {
    let hop = document.getElementById('thong-bao-gio-hang');
    if (!hop) {
        hop = document.createElement('div');
        hop.id = 'thong-bao-gio-hang';
        hop.setAttribute('role', 'status');
        hop.style.cssText = 'position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); z-index:9999;' +
            'width:320px; max-width:90vw; padding:30px 20px; box-sizing:border-box; text-align:center;' +
            'background:#ebf6e7; color:#267000; border-radius:8px; box-shadow:0 8px 40px rgba(0,0,0,0.2);' +
            'font:18px Arial, sans-serif; pointer-events:none; transition:opacity 0.3s; opacity:0;';
        hop.innerHTML = '<div style="width:56px; height:56px; margin:0 auto 18px; border:3px solid #3ca600;' +
            'border-radius:50%; font-size:32px; line-height:56px; color:#3ca600;">✓</div><div></div>';
        document.body.appendChild(hop);
    }
    hop.lastElementChild.textContent = noiDung;

    // Xanh: thành công, đỏ: cảnh báo
    const mau = laLoi ? '#d32f2f' : '#3ca600';
    hop.style.background = laLoi ? '#fdecea' : '#ebf6e7';
    hop.style.color = laLoi ? '#a31515' : '#267000';
    hop.firstElementChild.style.borderColor = mau;
    hop.firstElementChild.style.color = mau;
    hop.firstElementChild.textContent = laLoi ? '!' : '✓';
    hop.style.opacity = '1';
    clearTimeout(henAnThongBao);
    henAnThongBao = setTimeout(() => hop.style.opacity = '0', 2000);
}

// ------------------- Gắn sự kiện nút "Thêm vào giỏ" -------------------
function initAddToCartButtons() {
    const buttons = document.querySelectorAll('.add-to-cart');
    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            // Khung chứa thông tin: .san-pham (danh sách) hoặc .chi-tiet-sp (trang chi tiết)
            const productElem = button.closest('.san-pham, .chi-tiet-sp');
            if (!productElem) return;

            const name = productElem.querySelector('.name').textContent.trim();
            const priceText = productElem.querySelector('.price').textContent.trim().replace(/[^\d]/g, '');
            const imageElem = productElem.querySelector('img') || document.querySelector('.sp img');
            const image = imageElem ? imageElem.getAttribute('src') : '';

            const product = {
                name: name,
                price: parseInt(priceText),
                image: image
            };

            const oSoLuong = productElem.querySelector('#so-luong');
            addToCart(product, oSoLuong ? Number(oSoLuong.value) : 1);
            hienThongBao('Thêm sản phẩm thành công');
        });
    });
}


// ------------------- Hiển thị danh sách giỏ hàng -------------------
function renderCart(containerSelector = '.product-list') {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.querySelector(containerSelector);
    if (!container) return;

    container.innerHTML = '';

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <img src="${item.image}" alt="">
            <div class="product-name">${item.name}</div>
            <div class="product-price">${item.price.toLocaleString()} ₫</div>
            <div class="product-quantity">
                <div class="button decrease" data-index="${index}">&lt;</div>
                <div class="slg">${item.quantity}</div>
                <div class="button increase" data-index="${index}">&gt;</div>
            </div>
            <div class="product-delete" data-index="${index}">Xóa</div>
        `;

        container.appendChild(productDiv);
        container.appendChild(document.createElement('br'));
    });

    // Thêm phần xác nhận và tổng tiền
    const xacNhanDiv = document.createElement('div');
    xacNhanDiv.className = 'xac-nhan';
    xacNhanDiv.innerHTML = `
        <div class="tong-tien">Tổng tiền: ${total.toLocaleString()} ₫</div>
        <a href="#" class="a">Thanh Toán</a>
    `;
    container.appendChild(xacNhanDiv);

    attachCartEventListeners();
    handleThanhToan(); // gắn sự kiện thanh toán lại mỗi lần render
}

// ------------------- Gắn sự kiện Tăng / Giảm / Xoá -------------------
function attachCartEventListeners() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    document.querySelectorAll('.button.decrease').forEach(button => {
        button.addEventListener('click', function () {
            const index = parseInt(button.dataset.index);
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
                saveCart(cart);
                renderCart();
            }
        });
    });

    document.querySelectorAll('.button.increase').forEach(button => {
        button.addEventListener('click', function () {
            const index = parseInt(button.dataset.index);
            cart[index].quantity += 1;
            saveCart(cart);
            renderCart();
        });
    });

    document.querySelectorAll('.product-delete').forEach(button => {
        button.addEventListener('click', function () {
            const index = parseInt(button.dataset.index);
            cart.splice(index, 1);
            saveCart(cart);
            renderCart();
        });
    });
}

// ------------------- Xử lý nút Thanh Toán -------------------
function handleThanhToan() {
    const thanhToanBtn = document.querySelector('.a');
    if (!thanhToanBtn) return;

    thanhToanBtn.addEventListener('click', function (e) {
        e.preventDefault();

        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart.length === 0) {
            hienThongBao('Chưa có sản phẩm trong giỏ.', true);
            return;
        }

        if (!localStorage.getItem('taiKhoanDangNhap')) {
            hienThongBao('Cần đăng nhập để thanh toán', true);
            setTimeout(() => window.location.href = 'dangnhap.html', 2000);
            return;
        }

        moThanhToan();
    });
}

// ------------------- Cửa sổ con thanhtoan.html -------------------
function moThanhToan() {
    if (document.getElementById('khung-thanh-toan')) return;

    const nen = document.createElement('div');
    nen.id = 'khung-thanh-toan';
    nen.style.cssText = 'position:fixed; inset:0; z-index:9000; display:flex; align-items:center;' +
        'justify-content:center; background:rgba(0,0,0,0.5);';
    nen.innerHTML = '<iframe src="thanhtoan.html" title="Thanh toán" style="width:1100px; max-width:96vw;' +
        'height:640px; max-height:92vh; border:0; border-radius:12px; background:#fff;"></iframe>';
    document.body.appendChild(nen);
}

// Nhận tín hiệu từ trang con (đóng / đã đặt hàng)
window.addEventListener('message', function (e) {
    const nen = document.getElementById('khung-thanh-toan');
    if (!nen || e.source !== nen.firstElementChild.contentWindow) return;

    // Bỏ qua mọi tin nhắn khác, chỉ đóng khi bấm X hoặc đặt hàng xong
    if (e.data !== 'dong' && e.data !== 'da-dat-hang') return;

    nen.remove();
    if (e.data === 'da-dat-hang') {
        renderCart();
        updateCartCount();
        hienThongBao('Đặt hàng thành công!');
    }
});

// ------------------- Khởi tạo -------------------
document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
    initAddToCartButtons();
    renderCart();
});