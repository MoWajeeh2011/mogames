const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");

profileBtn.addEventListener("click", () => {
  profileMenu.classList.toggle("show");
  profileMenu.style.display =
    profileMenu.style.display === "block" ? "none" : "block";
});

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".balls-container");

  function createBall() {
    const ball = document.createElement("div");
    ball.className = "ball";

    const size = Math.random() * 40 + 20;
    ball.style.width = size + "px";
    ball.style.height = size + "px";

    ball.style.left = Math.random() * 100 + "vw";

    const duration = Math.random() * 1.5 + 2;
    ball.style.animationDuration = duration + "s";

    container.appendChild(ball);

    setTimeout(() => ball.remove(), duration * 1000);
  }

  setInterval(() => {
    for (let i = 0; i < 15; i++) {
      createBall();
    }
  }, 300);
});
