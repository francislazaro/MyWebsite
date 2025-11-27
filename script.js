// Animate the red box
let box = document.getElementById("box");
let pos = 0;

function moveBox() {
    pos += 1; // speed of movement
    box.style.left = pos + "px"; // move horizontally

    if (pos < 300) { // stop at 300px
        requestAnimationFrame(moveBox);
    }
}

moveBox();
