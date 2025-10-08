const formLogin = document.querySelector("#formLogin");
const emailElement = document.querySelector("#email");
const passwordElement = document.querySelector("#password");

formLogin.addEventListener("submit", function (e) {
    e.preventDefault();

    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const findUser = userLocal.find(i =>
        emailElement.value === i.Email &&
        passwordElement.value === i.Password
    );
    if (findUser) {
        window.location.href = "index.html";
    }
    else {
        alert("Bạn nhập sai mật khẩu");
    }
    localStorage.setItem("userLogin", JSON.stringify(findUser));
})
