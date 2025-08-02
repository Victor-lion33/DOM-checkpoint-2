document.addEventListener("DOMContentLoaded", function () {
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    function getRandomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";

        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }

        return color;
    }

    //Add click event to the button
    changeColorBtn.addEventListener("click", function () {
        const newColor = getRandomColor();     // generate random color
        colorBox.style.backgroundColor = newColor;  // apply it to the box
    });
});
