document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById('btn');

    button.addEventListener("click", function() {
        const name = document.getElementById("name").value;
        const birthdate = document.getElementById("birthdate").value;
        document.getElementById("result").textContent = 
            "Hello, " + name + "! Your birthdate is " + birthdate + ".";
    });
});
