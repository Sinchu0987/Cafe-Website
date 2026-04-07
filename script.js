function login() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if(user === "admin" && pass === "1234") {
        window.location.href = "menu.html";
    } else {
        alert("Invalid Login!");
    }
}

function logout() {
    window.location.href = "login.html";
}