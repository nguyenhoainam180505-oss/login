const userLoginElement = document.querySelector("#userLogin");
const userLocgin = JSON.parse(localStorage.getItem("userLogin")) || [];
const logoLogin = document.querySelector(".logo-icon");
const hienthiicon = document.querySelector(".hienthiicon");
userLoginElement.innerHTML = "Xin chào " + userLocgin.userName;

logoLogin.addEventListener("click", function () {
    hienthiicon.classList.toggle("toggle");
})

