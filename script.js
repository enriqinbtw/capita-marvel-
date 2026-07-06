const container = document.querySelector(".container");
const img = document.querySelector(".container img");

container.addEventListener("mousemove", (e) => {
const rect = container.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const rotateY = ((x / rect.width) - 0.5) * 30;
const rotateX = ((y / rect.height) - 0.5) * -30;

img.style.transform = `
perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.1)
`;
});

container.addEventListener("mouseleave", () => {
img.style.transform = `
perspective(1000px)
rotateX(0deg)
rotateY(0deg)
scale(1)
`;
});