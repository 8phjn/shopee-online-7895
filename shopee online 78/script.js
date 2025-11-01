let users = [];
let cart = [];
let productsList = [
  {id:1, name:"สินค้า A", price:100, img:"https://www.google.com/imgres?q=%E0%B8%82%E0%B8%99%E0%B8%A1v%E0%B8%AD%E0%B8%9A%E0%B9%81%E0%B8%AB%E0%B9%89%E0%B8%87%20png&imgurl=https%3A%2F%2Fecdn6.globalso.com%2Fupload%2Fp%2F1368%2Fimage_product%2F2024-12%2Fwhat-are-freeze-dried-gummy-worms_thumbW360.png&imgrefurl=https%3A%2F%2Fwww.ourdrcandy.com%2Fth%2Ffreeze-dried-lollipop%2F&docid=dHZA3p6umX4yeM&tbnid=NyDaAr7YAOJSGM&vet=12ahUKEwipqZ_kxdGQAxVvnq8BHU1oMuQQM3oECE8QAA..i&w=360&h=360&hcb=2&ved=2ahUKEwipqZ_kxdGQAxVvnq8BHU1oMuQQM3oECE8QAA"},
  {id:2, name:"สินค้า B", price:200, img:"https://www.google.com/imgres?q=%E0%B8%82%E0%B8%99%E0%B8%A1v%E0%B8%AD%E0%B8%9A%E0%B9%81%E0%B8%AB%E0%B9%89%E0%B8%87%20png&imgurl=https%3A%2F%2Fecdn6.globalso.com%2Fpublic%2Fimg%2F2025-08-23%2F7450431863_0.png&imgrefurl=https%3A%2F%2Fwww.ourdrcandy.com%2Fth%2Fblog%2Fmastering-freeze-dried-lollies-step-by-step-guide%2F&docid=hJI9OpkUVc10cM&tbnid=Nw40XKK9gYkhZM&vet=12ahUKEwipqZ_kxdGQAxVvnq8BHU1oMuQQM3oECDkQAA..i&w=1456&h=816&hcb=2&itg=1&ved=2ahUKEwipqZ_kxdGQAxVvnq8BHU1oMuQQM3oECDkQAA"},
  {id:3, name:"สินค้า C", price:150, img:"https://www.google.com/imgres?q=%E0%B8%82%E0%B8%99%E0%B8%A1v%E0%B8%AD%E0%B8%9A%E0%B9%81%E0%B8%AB%E0%B9%89%E0%B8%87%20png&imgurl=https%3A%2F%2Fff.co.th%2Fimages%2Fproduct%2F105de4d5c275ab7.png&imgrefurl=https%3A%2F%2Fff.co.th%2Fth%2Fproduct&docid=OCuGDVp5Iw_GUM&tbnid=iCUDGQ5e1bhR2M&vet=12ahUKEwipqZ_kxdGQAxVvnq8BHU1oMuQQM3oECCEQAA..i&w=1400&h=1080&hcb=2&ved=2ahUKEwipqZ_kxdGQAxVvnq8BHU1oMuQQM3oECCEQAA"}
];

// แสดงสินค้า
function showProducts() {
  const productsDiv = document.getElementById("products");
  productsDiv.innerHTML = "";
  productsList.forEach(p => {
    productsDiv.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <p>${p.name}</p>
        <p>${p.price} บาท</p>
        <button onclick="addToCart(${p.id})">ใส่ตะกร้า</button>
      </div>
    `;
  });
}

// ตะกร้า
function addToCart(id) {
  let product = productsList.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  const cartDiv = document.getElementById("cart");
  const totalSpan = document.getElementById("total");
  cartDiv.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    cartDiv.innerHTML += `<p>${item.name} - ${item.price} บาท <button onclick="removeCart(${index})">ลบ</button></p>`;
    total += item.price;
  });
  totalSpan.innerText = total;
}

function removeCart(index) {
  cart.splice(index,1);
  updateCart();
}

// ระบบ login/register
function showRegister() {
  document.getElementById("login-page").style.display = "none";
  document.getElementById("register-page").style.display = "block";
}

function showLogin() {
  document.getElementById("register-page").style.display = "none";
  document.getElementById("login-page").style.display = "block";
}

function register() {
  const username = document.getElementById("new-username").value;
  const password = document.getElementById("new-password").value;
  if(username && password){
    users.push({username,password});
    alert("ลงทะเบียนสำเร็จ");
    showLogin();
  } else {
    alert("กรอกข้อมูลให้ครบ");
  }
}

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  let user = users.find(u => u.username === username && u.password === password);
  if(user){
    document.getElementById("login-page").style.display = "none";
    document.getElementById("shop-page").style.display = "block";
    showProducts();
  } else {
    alert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
  }
}

function logout() {
  cart = [];
  document.getElementById("shop-page").style.display = "none";
  document.getElementById("login-page").style.display = "block";
}

function checkout() {
  if(cart.length === 0){
    alert("ตะกร้าว่าง");
    return;
  }
  alert("ชำระเงินสำเร็จ จำนวนทั้งหมด: "+document.getElementById("total").innerText+" บาท");
  cart = [];
  updateCart();
}
