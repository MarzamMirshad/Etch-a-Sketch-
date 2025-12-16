const container = document.getElementById("container");
const button = document.getElementById("resizeBtn");

function createGrid(size) {
  container.innerHTML = ""; // clear old grid

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");

    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.style.opacity = 0;

square.addEventListener("mouseenter", () => {
  let currentOpacity = Number(square.style.opacity);

  if (currentOpacity < 1) {
    square.style.opacity = currentOpacity + 0.1;
  }

  square.style.backgroundColor = "black";
});



    container.appendChild(square);
  }
}
button.addEventListener("click", () => {
  let newSize = prompt("Enter grid size (max 100):");
  newSize = Number(newSize);

  if (newSize > 0 && newSize <= 100) {
    createGrid(newSize);
  } else {
    alert("Please enter a number between 1 and 100");
  }
});
createGrid(16);
