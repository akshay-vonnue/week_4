const boxContainer = document.querySelector(".boxes");
const button = document.querySelector(".perform-animation-btn");

for (let i = 0; i < 500; i++) {
    const div = document.createElement("div");
    div.classList.add("box");
    boxContainer.appendChild(div);
}

const boxes = document.querySelectorAll(".box");

button.addEventListener("click", () => {
    boxes.forEach((box) => {
        const boxHeight = box.offsetHeight;
        box.style.height = `${boxHeight + 10}px`;
    });
});

// solution

// 3,441 ms
// let heights = []

// boxes.forEach(box => {
//     heights.push(box.offsetHeight)
// });

// button.addEventListener("click", () => {
//     boxes.forEach((box,index) => {
//         box.style.height = `${heights[index] + 10}px`
//     })
// })
