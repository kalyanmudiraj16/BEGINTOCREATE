const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (data.success) {

            // Save token
            localStorage.setItem("token", data.token);

            // Save user
            localStorage.setItem("user", JSON.stringify(data.user));

            alert("✅ Login Successful!");

            // Redirect to dashboard
            window.location.href = "/dashboard";

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(error);
        alert("❌ Unable to connect to the server.");

    }

});