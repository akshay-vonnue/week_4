let boxes = document.querySelectorAll(".box")

boxes.forEach(box => {
    let boxHeight = box.offsetHeight;
    box.style.height = boxHeight + 10 + `px`;
})