document.getElementById("loginForm").addEventListener("submit", function (event) {
  event.preventDefault(); // stop form reload

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  // Simple static authentication
  if (username === "admin" && password === "1234") {
    message.style.color = "green";
    message.textContent = "✅ Login successful!";
    // Redirect or open another page
    setTimeout(() => {
      window.location.href = "home.html"; // create a home.html page if you want
    }, 1000);
  } else {
    message.style.color = "red";
    message.textContent = "❌ Invalid username or password!";
  }
});