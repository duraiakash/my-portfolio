function showMessage() {
    alert("Thank you for visiting my portfolio!");
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("success").innerHTML =
        "Thank you, " + name + "! Your message has been received.";

    document.getElementById("contactForm").reset();
});
