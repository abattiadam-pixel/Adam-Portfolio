const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Thanks, " + name +
        "! Your message has been received. " +
        "I will contact you soon."
    );

    form.reset();

});