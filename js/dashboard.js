const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));


// Check login
if (!token) {

    window.location.href = "login.html";

}



// Show username
if (user) {

    const welcomeUser = document.getElementById("welcome-user");


    if (welcomeUser) {

        welcomeUser.innerHTML =
            `Welcome, ${user.fullName} 👋`;

    }

}




// Logout
const logoutButton = document.getElementById("logout-btn");


if (logoutButton) {


    logoutButton.addEventListener("click", function () {


        localStorage.removeItem("token");

        localStorage.removeItem("user");


        window.location.href = "login.html";


    });


}