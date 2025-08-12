// script.js

// ---------- Quản lý đăng ký ----------
function validateRegisterForm() {
  let username = document.getElementById("registerUsername").value.trim();
  let email = document.getElementById("registerEmail").value.trim();
  let password = document.getElementById("registerPassword").value.trim();
  let confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!username || !email || !password || !confirmPassword) {
    alert("Vui lòng nhập đầy đủ thông tin.");
    return false;
  }

  if (!email.includes("@")) {
    alert("Email không hợp lệ.");
    return false;
  }

  if (password !== confirmPassword) {
    alert("Mật khẩu không khớp.");
    return false;
  }

  // Lưu tài khoản vào localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find((u) => u.username === username)) {
    alert("Tên đăng nhập đã tồn tại!");
    return false;
  }

  users.push({ username, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Đăng ký thành công! Hãy đăng nhập.");
  window.location.href = "login.html";
  return false;
}

// ---------- Quản lý đăng nhập ----------
function validateLoginForm() {
  let username = document.getElementById("loginUsername").value.trim();
  let password = document.getElementById("loginPassword").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    alert("Sai tên đăng nhập hoặc mật khẩu.");
    return false;
  }

  // Lưu trạng thái đăng nhập
  localStorage.setItem("loggedInUser", JSON.stringify(user));
  alert("Đăng nhập thành công!");
  window.location.href = "index.html";
  return false;
}

// ---------- Hiển thị tên người dùng ----------
function showUser() {
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (user) {
    let loginLink = document.getElementById("loginLink");
    let registerLink = document.getElementById("registerLink");
    if (loginLink) loginLink.innerHTML = `Xin chào, ${user.username}`;
    if (registerLink)
      registerLink.innerHTML = `<a href="#" onclick="logout()">Đăng xuất</a>`;
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

// ---------- Giỏ hàng ----------
function addToCart(productName, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find((item) => item.name === productName);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ name: productName, price, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Đã thêm vào giỏ!");
}

function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cartItems");
  let total = 0;
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>Giỏ hàng trống.</p>";
    return;
  }

  cart.forEach((item, index) => {
    let itemTotal = item.price * item.quantity;
    total += itemTotal;
    container.innerHTML += `
            <div>
                ${item.name} - ${item.price}đ x ${item.quantity} 
                <button onclick="removeFromCart(${index})">Xóa</button>
            </div>
        `;
  });

  container.innerHTML += `<hr><b>Tổng: ${total}đ</b>`;
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function loadProfile() {
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  let container = document.getElementById("profileContainer");

  if (!user) {
    container.innerHTML =
      "<p>Bạn chưa đăng nhập. <a href='login.html'>Đăng nhập ngay</a></p>";
    return;
  }

  container.innerHTML = `
        <p><b>Tên đăng nhập:</b> ${user.username}</p>
        <p><b>Email:</b> ${user.email}</p>
        <button onclick="logout()">Đăng xuất</button>
    `;
}

// Lọc sản phẩm theo mức giá
document.addEventListener("DOMContentLoaded", function () {
  let radios = document.querySelectorAll("input[name='price']");
  radios.forEach((radio) => {
    radio.addEventListener("change", function () {
      let [min, max] = this.value.split("-").map(Number);
      filterProductsByPrice(min, max);
    });
  });
});

function filterProductsByPrice(min, max) {
  let products = document.querySelectorAll(".product");
  products.forEach((product) => {
    let priceText = product
      .querySelector(".price")
      .innerText.replace(/[^\d]/g, "");
    let price = parseInt(priceText);
    if (price >= min && price <= max) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}
// Bật/tắt dropdown khi click
document.addEventListener("DOMContentLoaded", function () {
  let dropdown = document.getElementById("priceDropdown");
  dropdown
    .querySelector(".dropdown-title")
    .addEventListener("click", function (e) {
      e.stopPropagation(); // tránh đóng khi click vào chính nó
      dropdown.classList.toggle("active");
    });

  // Đóng dropdown khi click ra ngoài
  document.addEventListener("click", function () {
    dropdown.classList.remove("active");
  });

  // Lọc sản phẩm khi chọn giá
  let radios = document.querySelectorAll("input[name='price']");
  radios.forEach((radio) => {
    radio.addEventListener("change", function () {
      let [min, max] = this.value.split("-").map(Number);
      filterProductsByPrice(min, max);
    });
  });
});

function filterProductsByPrice(min, max) {
  let products = document.querySelectorAll(".product");
  products.forEach((product) => {
    let priceText = product
      .querySelector(".price")
      .innerText.replace(/[^\d]/g, "");
    let price = parseInt(priceText);
    if (price >= min && price <= max) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}
document.addEventListener("DOMContentLoaded", function () {
  // Danh sách dropdown
  let dropdowns = document.querySelectorAll(".dropdown");

  dropdowns.forEach((dropdown) => {
    let title = dropdown.querySelector(".dropdown-title");
    title.addEventListener("click", function (e) {
      e.stopPropagation();
      closeAllDropdowns();
      dropdown.classList.toggle("active");
    });
  });

  // Đóng khi click ra ngoài
  document.addEventListener("click", function () {
    closeAllDropdowns();
  });

  function closeAllDropdowns() {
    dropdowns.forEach((d) => d.classList.remove("active"));
  }

  // Lọc theo giá
  let priceRadios = document.querySelectorAll("input[name='price']");
  priceRadios.forEach((radio) => {
    radio.addEventListener("change", function () {
      let [min, max] = this.value.split("-").map(Number);
      filterProductsByPrice(min, max);
    });
  });

  function filterProductsByPrice(min, max) {
    let products = document.querySelectorAll(".product");
    products.forEach((product) => {
      let priceText = product
        .querySelector(".price")
        .innerText.replace(/[^\d]/g, "");
      let price = parseInt(priceText);
      if (price >= min && price <= max) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  const products = document.querySelectorAll(".product");

  function filterProducts() {
    const selectedPrice = document.querySelector(
      'input[name="price"]:checked'
    )?.value;
    const selectedTypes = [
      ...document.querySelectorAll('input[name="type"]:checked'),
    ].map((cb) => cb.value);
    const selectedSizes = [
      ...document.querySelectorAll('input[name="size"]:checked'),
    ].map((cb) => cb.value);
    const selectedColors = [
      ...document.querySelectorAll('input[name="color"]:checked'),
    ].map((cb) => cb.value);

    products.forEach((product) => {
      let show = true;

      // Lọc theo giá
      if (selectedPrice) {
        const [min, max] = selectedPrice.split("-").map(Number);
        const price = parseInt(
          product.querySelector(".price").textContent.replace(/\D/g, "")
        );
        if (price < min || price > max) show = false;
      }

      // Lọc theo loại
      if (
        selectedTypes.length &&
        !selectedTypes.includes(product.dataset.type)
      ) {
        show = false;
      }

      // Lọc theo kích thước
      if (
        selectedSizes.length &&
        !selectedSizes.includes(product.dataset.size)
      ) {
        show = false;
      }

      // Lọc theo màu
      if (
        selectedColors.length &&
        !selectedColors.includes(product.dataset.color)
      ) {
        show = false;
      }

      product.style.display = show ? "block" : "none";
    });
  }

  document.querySelectorAll(".dropdown-content input").forEach((input) => {
    input.addEventListener("change", filterProducts);
  });
});
