// Signup
function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email === "" || password === "") {
    document.getElementById("result").innerText =
      "Enter all fields **";
    return;
  }

  // Get all users
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check already exists
  let exists = users.find(user => 
    user.email === email && user.password === password
  );

  if (exists) {
    document.getElementById("result").innerText =
      "Already existing user! ";
  } else {
    // Save new user
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    document.getElementById("result").innerText =
      "Login Successful!";

    // Redirect
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  }
}