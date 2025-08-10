document.addEventListener("DOMContentLoaded", function () {
  let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  let cartContainer = document.getElementById("cart-items");
  let cartTotal = document.getElementById("cart-total");

  // Hiển thị giỏ hàng
  let total = 0;
  cartItems.forEach((item) => {
    cartContainer.innerHTML += `<p>${
      item.name
    } - ${item.price.toLocaleString()}đ x ${item.quantity}</p>`;
    total += item.price * item.quantity;
  });
  cartTotal.innerText = `Tổng cộng: ${total.toLocaleString()}đ`;

  // Xử lý thanh toán
  document
    .getElementById("checkout-form")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      let name = document.getElementById("name").value.trim();
      let phone = document.getElementById("phone").value.trim();
      let address = document.getElementById("address").value.trim();
      let email = document.getElementById("email").value.trim();

      if (!name || !phone || !address || !email) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
      }

      if (!/^\d{10,11}$/.test(phone)) {
        alert("Số điện thoại không hợp lệ!");
        return;
      }

      alert(
        `Cảm ơn ${name} đã đặt hàng!\nChúng tôi sẽ giao hàng đến: ${address}`
      );
      localStorage.removeItem("cart"); // Xóa giỏ hàng sau thanh toán
      window.location.href = "index.html"; // Quay lại trang chủ
    });
});
