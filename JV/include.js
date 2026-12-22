
// ==========================
// TẢI HEADER VÀ FOOTER
// ==========================

async function loadIncludes() {

    const slots = document.querySelectorAll("[data-include]");

    // Tải tất cả thành phần HTML
    await Promise.all(
        Array.from(slots).map(async function (slot) {

            const fileCanNap = slot.dataset.include;

            try {

                const res = await fetch(fileCanNap);

                if (!res.ok) {
                    throw new Error(
                        "HTTP " + res.status + ": " + fileCanNap
                    );
                }

                const noiDung = await res.text();

                // Chèn nội dung Header hoặc Footer
                slot.outerHTML = noiDung;

            } catch (err) {

                console.error(
                    "Không thể tải thành phần:",
                    fileCanNap,
                    err
                );

            }

        })
    );

    // Thông báo đã tải xong Header và Footer
    document.dispatchEvent(
        new Event("includesLoaded")
    );

    // Cập nhật số lượng giỏ hàng
    if (typeof updateCartCount === "function") {
        updateCartCount();
    }
}

// ==========================
// KHỞI ĐỘNG
// ==========================

document.addEventListener(
    "DOMContentLoaded",
    loadIncludes
);
