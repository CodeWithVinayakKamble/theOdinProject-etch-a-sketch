// Canvas Board
const sketchCanvas = document.getElementById("sketch-canvas");

// Grid size counter
const gridSizeCounter = document.getElementById("grid-size-counter")

// input color-Selector
const penColor = document.getElementById("pen-color");

// Buttons
const randomRgbBtn = document.getElementById("rainbow");
const shadingModeBtn = document.getElementById("darkening");
const changeGridBtn = document.getElementById("input-squares");
const eraserBtn = document.getElementById("eraser");
const clearGridBtn = document.getElementById("clear-grid");

// Buttons
const buttons = document.querySelectorAll("button");

// Fragment
const fragment = document.createDocumentFragment();

// ==== The Global App State ==== /
let currentMode = "color";
let currentColor = penColor.value;
let isDrawing = false;

const DEFAULT_GRID_SIZE = 16;
const MAX_GRID_SIZE = 64;



// ==== userInput ====
const getUserInput = () => {
    let userInput = prompt(`Enter Grid Size | Range 1 To ${MAX_GRID_SIZE} :`, DEFAULT_GRID_SIZE);
    if (userInput === null) return userInput = DEFAULT_GRID_SIZE;
    while (isNaN(userInput) || userInput < 1 || userInput > MAX_GRID_SIZE) {
        userInput = prompt(`Invalid Input | Enter Valid Grid Size from 1 to ${MAX_GRID_SIZE} :`)
        if (userInput === null) {
            return userInput = DEFAULT_GRID_SIZE;
        }
    }
    return Number(userInput);
}

// ---- Helper Function TO Handel Color Logic; ----
const colorCell = (cell) => {
    if (currentMode === "color") {
        delete cell.dataset.opacity;
        cell.style.backgroundColor = currentColor;
    } else if (currentMode === "eraser") {
        delete cell.dataset.opacity
        cell.style.backgroundColor = "rgb(255, 255, 255)"
    } else if (currentMode === "rainbow") {
        delete cell.dataset.opacity
        cell.style.backgroundColor = rainbow()
    } else if (currentMode === "darkening") {
        const opacity = progressiveDarkening(cell);
        cell.style.backgroundColor = `rgba(0,0,0,${opacity})`;
    }
}

// ==== Dynamic Input Color Selector ==== //
penColor.addEventListener("input", (event) => {
    currentMode = "color"
    currentColor = event.target.value;
    setActiveButton(null)
})


// ==== RBG Creation ==== //
// ---- Random RGB numbers ----
const randomNum = () => {
    const randomNumbers = Math.floor(Math.random() * 255 + 1);
    return randomNumbers
}

// ---- RBG Color ----
const rainbow = () => {
    return `rgb(${randomNum()},${randomNum()},${randomNum()})`
}

// Dynamic Rainbow
randomRgbBtn.addEventListener("click", () => {
    currentMode = "rainbow"
    setActiveButton(randomRgbBtn)

})

// ==== Grayscaling ==== //
// ---- Helper Function ----
const progressiveDarkening = (cell) => {
    let currentOpacity = Number(cell.dataset.opacity) || 0;
    currentOpacity = currentOpacity + 0.2;
    currentOpacity = Math.min(currentOpacity, 1.0);
    cell.dataset.opacity = currentOpacity;
    return currentOpacity;
}

shadingModeBtn.addEventListener("click", () => {
    currentMode = "darkening"
    setActiveButton(shadingModeBtn)
})


// ==== Dynamic Grid cell Creation ==== //
// ---- Helper Function ----
const createGrid = (size) => {

    sketchCanvas.innerHTML = ""
    gridSizeCounter.textContent = `${size} X ${size}`


    sketchCanvas.style.gridTemplateColumns = `repeat(${size},1fr)`;
    sketchCanvas.style.gridTemplateRows = `repeat(${size},1fr)`;

    for (let i = 0; i < size * size; i++) {
        const div = document.createElement("div");
        div.classList.add("grid-cell")
        div.id = `grid-cell-${i}`
        fragment.append(div)
    }

    sketchCanvas.append(fragment);
}

// Defualt Grid On Load
createGrid(DEFAULT_GRID_SIZE)


// Dynamic Grid Changer
changeGridBtn.addEventListener("click", () => {
    setActiveButton(changeGridBtn)
    const userInput = getUserInput();
    createGrid(userInput)
})

// ==== Eraser ==== //
eraserBtn.addEventListener("click", () => {
    currentMode = "eraser"
    setActiveButton(eraserBtn)
})

// ==== Clear Grid ==== //
clearGridBtn.addEventListener("click", () => {
    setActiveButton(clearGridBtn)
    const gridCells = Array.from(sketchCanvas.children);
    gridCells.forEach((element) => {
        element.style.backgroundColor = "transparent";
        delete element.dataset.opacity;
    })

});

// ==== Click-and-Drag Drawing Setting ==== //
sketchCanvas.addEventListener("mousedown", (event) => {
    isDrawing = true;
    if (event.target.classList.contains("grid-cell")) {
        colorCell(event.target)
    }
})

window.addEventListener("mouseup", () => {
    isDrawing = false;
})

sketchCanvas.addEventListener("mouseover", (event) => {
    if (!isDrawing) return;
    if (event.target.classList.contains("grid-cell")) {
        colorCell(event.target)
    }
})

// ==== active button state ==== //
const setActiveButton = (selectedButton) => {

    buttons.forEach((button) => {
        button.classList.remove("active")
    });

    if (selectedButton) {
        selectedButton.classList.add("active");
    };

}