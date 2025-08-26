

let img_ele = document.getElementById("image");

// Show text box after 7 seconds
setTimeout(function() {
    document.getElementById('ganeshBox').style.display = 'block';
}, 7000);

// Handle user input
document.getElementById('submitBtn').addEventListener('click', function() {
    const input = document.getElementById('userInput').value.trim();
    const message = document.getElementById('message');

    if(input.toLowerCase() === "welcome ganesha") {
        // Change image to the next one
        img_ele.src = "https://images.unsplash.com/photo-1695454432457-903f1dbb3684?fm=jpg&q=60"; // Your second image
        message.style.color = "green";
        message.textContent = "Ganesh has arrived on Earth! 🙏";
        // Hide the input box
        document.getElementById('ganeshBox').style.display = 'none';
    } else {
        message.style.color = "red";
        message.textContent = "Incorrect! Please type 'Welcome Ganesha'.";
    }
});









































