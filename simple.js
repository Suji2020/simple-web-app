function login() {
  let name = document.getElementById("username").value;

  if (name === "") {
    alert("Please enter your name");
  } else {
    document.getElementById("message").innerText =
      "Hey " + name + ", Welcome 👋 to Royal Park" ;
      
  }
}