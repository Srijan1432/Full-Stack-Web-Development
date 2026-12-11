const body = document.querySelector("body");

body.addEventListener("click", (e) => {
    const circle = document.createElement('div');
    circle.classList.add('circle');

    circle.textContent = "💕";

    const color = ['red', 'aqua', 'blue', 'pink', 'orange', 'purple'];
    circle.style.backgroundColor = color[Math.floor(Math.random() * 6)];

    circle.style.top = `${e.clientY-25}px`;
    circle.style.left = `${e.clientX-25}px`;

    body.appendChild(circle);
    setTimeout(() => {
        circle.remove();
    }, 5000);
});