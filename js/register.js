const formRegister = document.querySelector("#formRegister");
const username = document.querySelector("#username");
const email = document.querySelector("#email");
const rePassword = document.querySelector("#rePassword");
const password = document.querySelector("#password");

// Error    

const usernameError = document.querySelector("#usernameError");
const emailError = document.querySelector("#emailError");
const rePasswordError = document.querySelector("#rePasswordError");
const passwordError = document.querySelector("#passwordError");

// Lấy dữ liệu Local
const userLocal = JSON.parse(localStorage.getItem("users")) || [];

formRegister.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!username.value) {
        usernameError.style.display = "block";
    }
    else {
        usernameError.style.display = "none";
    }

    if (!email.value) {
        emailError.style.display = "block";
    }
    else {
        emailError.style.display = "none";
    }

    if (!password.value) {
        passwordError.style.display = "block";
    }
    else {
        passwordError.style.display = "none";
    }

    if (!rePassword.value) {
        rePasswordError.style.display = "block";
    }
    else {
        rePasswordError.style.display = "none";
    }


    if (password.value !== rePassword.value) {
        rePasswordError.style.display = "block";
        rePasswordError.innerHTML = "Mật khẩu không khớp";
    }

    // Gửi dữ liệu lên LocalStorage
    if (username.value &&
        email.value &&
        password.value &&
        rePassword.value &&
        password.value === rePassword.value
    ) {
        const user = {
            userId: Math.ceil(Math.random() * 100000000),
            userName: username.value,
            Email: email.value,
            Password: password.value,
        }

        //PUSH vao mảng userlocal
        userLocal.push(user);

        // Lưu trữ dữ liệu lên local
        localStorage.setItem("users", JSON.stringify(userLocal))

        //Chuyển hướng về trang đăng nhập
        setTimeout(function () {
            window.location.href = "login.html"
        }, 1000)

    }


})