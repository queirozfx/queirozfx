const canvas = document.getElementById("background_canvas");
const pen = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;
function random(min, max) {
  return Math.floor(Math.random() * (max + 1 - min)) + min;
}
let stars = [];
const stars_fraction = (canvas.width * canvas.height) / 2500;
for (let i = 0; i < stars_fraction; i++) {
  stars.push({
    x: random(2, canvas.width - 2),
    y: random(2, canvas.height - 2),
    alpha: random(0.1, 1),
    size: random(1, 4),
    variation: random(0.005, 0.02),
  });
}
function starsAnimation() {
  pen.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach((star) => {
    star.alpha += star.variation;
    if (star.alpha <= 0.1 || star.alpha >= 1) {
      star.variation = -star.variation;
    }
    if (Math.random() < 0.0005) {
      star.x = random(2, canvas.width - 2);
      star.y = random(2, canvas.height - 2);
    }
    pen.fillStyle = "#ffffff";
    pen.globalAlpha = star.alpha;
    pen.beginPath();
    pen.arc(star.x, star.y, star.size / 2, 0, Math.PI * 2);
    pen.fill();
  });
  requestAnimationFrame(starsAnimation);
}
starsAnimation();

const dropdown = document.getElementById("dropdown_button");
dropdown.addEventListener("click", () => {
  const floating_menu = document.querySelector("header .menu");
  floating_menu.classList.toggle("open");
});

function typingEffect(element, text, index = 0) {
  if (index < text.length) {
    element.innerHTML += text.charAt(index);
    index++;
    setTimeout(() => {
      typingEffect(element, text, index);
    }, 150);
  }
}

const name = document.querySelector("main #introduction .greeting .name");
typingEffect(name, "Emanuel Queiroz");

const show_modal = document.getElementById("show_modal");
const my_modal = document.getElementById("my_modal");
const close_modal = document.getElementById("close_modal");

show_modal.addEventListener("click", (event) => {
  event.preventDefault();
  my_modal.showModal();
});

close_modal.addEventListener("click", () => {
  my_modal.close();
});

my_modal.addEventListener("click", (event) => {
  const rect = my_modal.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  ) {
    my_modal.close();
  }
});
