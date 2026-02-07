document.addEventListener("DOMContentLoaded", () => {
    const text = "💌 Hi pretty girl… I was wondering something important!! 💌";
    const title = document.getElementById("typing-text");

    let index = 0;
    title.textContent = "";

    function typeEffect() {
        if (index < text.length) {
            title.textContent = text.slice(0, index) + "|";
            index++;
            setTimeout(typeEffect, 70);
        }
        else {
            title.textContent = text;
            setTimeout(() => {
                showNextMessage();
                document.querySelector('.buttons').style.display = 'block';
                document.getElementById('no-btn').style.display = 'block';
            }, 1000); // 1 second pause after typing finishes
        }
    }

    function showNextMessage() {
        const textValen = "Can we whip and <span class='pulse-word'>💕NEHNEH💕</span> together this Valentines?";
        document.getElementById("valentine").innerHTML = textValen;
    }

    typeEffect();
});

document.getElementById('yes-btn').addEventListener('click', function () {
    // Play music
    const audio = new Audio('Silento - Watch Me (Whip - Nae Nae).mp3');
    audio.play();

    // Hide the container with all the naenae images
    document.querySelector('.container').style.display = 'none';

    // Hide the buttons
    document.getElementById('yes-btn').style.display = 'none';
    document.getElementById('no-btn').style.display = 'none';


    document.getElementById('typing-text').style.display = 'none';


    // Create and show the big photo
    const bigPhoto = document.createElement('img');
    bigPhoto.src = 'fatmiffy.GIF';
    bigPhoto.style.cssText = 'width: 90vw;height: 90vh; position: fixed;';
    document.body.appendChild(bigPhoto);

    // Create and show a sentence
    const message = document.createElement('p');
    message.textContent = 'YAY! I am so excited!! I love you so much bubba! Happy (early) Valentines day hehe 💕';
    message.style.cssText = 'position: fixed; top: 40%; left: 50%; transform: translateX(-50%); color: #6c8c5c; font-family: Pacifico, cursive; font-size: 48px; -webkit-text-stroke-width: 1px; -webkit-text-stroke-color: black; text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.5); z-index: 1001; text-align: center;';
    document.body.appendChild(message);


});

document.getElementById('no-btn').addEventListener('mouseenter', noMover);

function noMover() {
    const button = document.getElementById('no-btn');
    const buttonWidth = 100;
    const buttonHeight = 50;

    // Keep button away from edges and the top text
    const minY = 150;
    const maxX = window.innerWidth - buttonWidth - 20;
    const maxY = window.innerHeight - buttonHeight - 20;

    const x = Math.floor(Math.random() * (maxX - 20)) + 10;
    const y = Math.floor(Math.random() * (maxY - minY)) + minY;

    // IMPORTANT: Clear all transforms and set fresh positioning
    button.style.position = 'fixed';
    button.style.left = x + 'px';
    button.style.top = y + 'px';
    button.style.right = 'auto';     // Clear any right positioning
    button.style.bottom = 'auto';    // Clear any bottom positioning
    button.style.transform = 'none'; // Clear transforms
    button.style.zIndex = '999';
    button.style.margin = '0';       // Clear any margins

    console.log('Button moved to: x=' + x + ', y=' + y + ', Window size: ' + window.innerWidth + 'x' + window.innerHeight);
}


