// create main elements

const container = document.querySelector(".container");
const mainH1 = document.createElement("h1");
const mainP1 = document.createElement("h4");
const mainInput = document.createElement("input");
const mainP2 = document.createElement("h4");
const mainOutput = document.createElement("output");
const mainButton = document.createElement("button");
const divI = document.createElement("div");
const divO = document.createElement("div");
const dark = document.createElement("button");
const mainBody = document.querySelector("body");
// text content

mainH1.textContent = "Temperature Converter";
mainP1.textContent = "Harorat Celsida";
mainP2.textContent = "Harorat Farangeytda";
mainButton.textContent = "Hisoblash";
dark.textContent = "🌑";

// addeventlistener
mainButton.addEventListener("click", () => {
    const value = mainInput.value.trim();
  if (!value) {
    mainOutput.textContent = "Iltimos qiymat kiriting";
    mainOutput.style.color = "red";
  } else if (isNaN(value)) {
    mainOutput.textContent = "Iltimos son kiriting";
    mainOutput.style.color = "red";
  }else{
    mainOutput.style.color = "black";
    mainOutput.textContent = Number(mainInput.value) * 1.8 + 32 + "F";
  }
});

// dark addeventlistener
dark.addEventListener("click", () => {
  if (mainBody.style.backgroundColor == "black") {
    mainBody.style.backgroundColor = "white";
    mainBody.style.color = "black";
  } else {
    mainBody.style.backgroundColor = "black";
    mainOutput.style.color = "black";
    mainBody.style.color = "white";
  }
});

// style
divI.setAttribute("class", "d-flex w-25 justify-content-between");
divO.setAttribute("class", "d-flex w-25 justify-content-between mb-3 mt-3");
container.setAttribute(
  "class",
  "d-flex flex-column align-items-center justify-content-center"
);
mainH1.setAttribute("class", "mb-5");
mainButton.setAttribute("class", "btn btn-primary");
dark.setAttribute("class", "btn btn-dark position-absolute top-0 start-0 mt-5 ms-5");

// appenchild

divI.appendChild(mainP1);
divI.appendChild(mainInput);
divO.appendChild(mainP2);
divO.appendChild(mainOutput);
container.appendChild(mainH1);
container.appendChild(divI);
container.appendChild(divO);
container.appendChild(mainButton);
mainBody.appendChild(dark);
