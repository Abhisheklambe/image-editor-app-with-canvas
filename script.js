// // const filters = {
// //     brigtness: {
// //         value: 100,
// //         min: 0,
// //         max: 200,
// //         unit: "%"
// //     },
// //     contras: {
// //         value: 100,
// //         min: 0,
// //         max: 200,
// //         unit: "%"
// //     },
// //     exposure: {
// //         value: 100,
// //         min: 0,
// //         max: 200,
// //         unit: "%"
// //     },
// //     saturation: {
// //         value: 100,
// //         min: 0,
// //         max: 200,
// //         unit: "%"
// //     },
// //     hueRotate: {
// //         value: 0,
// //         min: 0,
// //         max: 360,
// //         unit: "deg"
// //     },
// //     blur: {
// //         value: 0,
// //         min: 0,
// //         max: 20,
// //         unit: "px"
// //     },
// //     grayScale: {
// //         value: 0,
// //         min: 0,
// //         max: 100,
// //         unit: "%"
// //     },
// //     sepis: {
// //         value: 0,
// //         min: 0,
// //         max: 100,
// //         unit: "%"
// //     },
// //     opicity: {
// //         value: 100,
// //         min: 0,
// //         max: 100,
// //         unit: "%"
// //     },
// //     invert: {
// //         value: 0,
// //         min: 0,
// //         max: 100,
// //         unit: "%"
// //     }
// // };

// // const filtercontainer= document.querySelector(".filters");
// // function createFilterElement(name,unit = "%", value , min , max){
// //  const div =document.createElement("div")
// //  div.classList.add("filter")
// //  const input =document.createElement("input")
// //  input.type="range"
// //  input.min= min
// //  input.max=max
// //  input.value =value
// //  input.id=name
// //  const p = document.createElement("p")
// //  p.innerText= name
// //  div.appendChild(p)
// //  div.appendChild(input)
// //  return div;
// // }
// // Object.keys(filters).forEach(key=>{
// //     // console.log(filters [filter])
// //     // console.log(key,filters[key])
// //     const filterelemnts= createFilterElement(key,filters[key].unit,filters[key].value,filters[key].min,filters[key].max)
// //     // console.log(filterelemnts)
// //     filtercontainer.appendChild(filterelemnts)
// // })
// // // console.log(filters["brigtness"])
// const filters = {
//     brightness: { value: 100, min: 0, max: 200, unit: "%" },
//     contrast: { value: 100, min: 0, max: 200, unit: "%" },
//     saturate: { value: 100, min: 0, max: 200, unit: "%" },
//     hueRotate: { value: 0, min: 0, max: 360, unit: "deg" },
//     blur: { value: 0, min: 0, max: 20, unit: "px" },
//     grayscale: { value: 0, min: 0, max: 100, unit: "%" },
//     sepia: { value: 0, min: 0, max: 100, unit: "%" },
//     opacity: { value: 100, min: 0, max: 100, unit: "%" },
//     invert: { value: 0, min: 0, max: 100, unit: "%" }
// };

// function createFilterElement(name, unit= "%",value,min,max){
//     const div= document.createElement("div");
//     div.classList.add("filter")
//     const input= document.createElement("input");
//  input.type="range"
//  input.min= min
//  input.max=max
//  input.value =value
//  input.id=name
//  const p = document.createElement("p");
//  p.innerText = name
//  div.appendChild(p)
//  div.appendChild(input)
//  return div
// }
// const cnavasselect=document.getElementById("myCanvas")
// const dtashowing= document.querySelector(".filters")
// Object.keys(filters).forEach(key =>{
// const filterelemnts= createFilterElement(key,filters[key].unit,filters[key].value,filters[key].min,filters[key].max)
//     // console.log(filterelemnts)
//     dtashowing.appendChild(filterelemnts)

// })
// // const imagecanvas = document.getElementById("myCanvas");
// const ctx = cnavasselect.getContext("2d");


// const imgselec=  document.querySelector("#upload-image")
// imgselec.addEventListener('change',(event)=>{
//     // console.log("adddd",event)
//     //single file
//     const file=event.target.files[0]
//     // console.log(file)
//     const img = new Image()
//     //urlconvert set img src
//     img.src= URL.createObjectURL(file)
//     img.onload =()=>{
//         cnavasselect.width =img.width
//         cnavasselect.height =img.height
//          ctx.drawImage(img, 0, 0, )
//     }

// })
// // createFilterElement()
/* ================= FILTER CONFIG ================= */
/* ================= FILTER CONFIG ================= */

/* ================= FILTER DATA ================= */

const filters = {
    brightness: { value: 100, default: 100, min: 0, max: 200, unit: "%" },
    contrast: { value: 100, default: 100, min: 0, max: 200, unit: "%" },
    saturate: { value: 100, default: 100, min: 0, max: 200, unit: "%" },
    hueRotate: { value: 0, default: 0, min: 0, max: 360, unit: "deg" },
    blur: { value: 0, default: 0, min: 0, max: 20, unit: "px" },
    grayscale: { value: 0, default: 0, min: 0, max: 100, unit: "%" },
    sepia: { value: 0, default: 0, min: 0, max: 100, unit: "%" },
    opacity: { value: 100, default: 100, min: 0, max: 100, unit: "%" },
    invert: { value: 0, default: 0, min: 0, max: 100, unit: "%" }
};

/* ================= DOM ================= */

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
const upload = document.getElementById("upload-image");
const filterContainer = document.querySelector(".filters");
const placeholder = document.getElementById("placeholder");
const canvasBox = document.querySelector(".bottom");
const resetBtn = document.getElementById("reset-image");
const downloadBtn = document.getElementById("download-image");

let image = new Image();
let scale = 1;

/* ================= CREATE SLIDERS ================= */

function createFilter(name, data) {
    const div = document.createElement("div");
    div.className = "filter";

    const label = document.createElement("label");
    label.textContent = `${name}: ${data.value}${data.unit}`;

    const input = document.createElement("input");
    input.type = "range";
    input.min = data.min;
    input.max = data.max;
    input.value = data.value;
    input.dataset.filter = name;

    input.addEventListener("input", () => {
        data.value = Number(input.value);
        label.textContent = `${name}: ${data.value}${data.unit}`;
        applyFilters();
    });

    div.append(label, input);
    filterContainer.appendChild(div);
}

Object.keys(filters).forEach(key => createFilter(key, filters[key]));

/* ================= IMAGE UPLOAD ================= */

upload.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;

    image.src = URL.createObjectURL(file);

    image.onload = () => {
        const maxW = canvasBox.clientWidth;
        const maxH = canvasBox.clientHeight;

        scale = Math.min(maxW / image.width, maxH / image.height, 1);

        canvas.width = image.width * scale;
        canvas.height = image.height * scale;

        placeholder.style.display = "none";
        canvas.style.display = "block";

        drawImage();
    };
});

/* ================= DRAW IMAGE ================= */

function drawImage() {
    ctx.filter = "none";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    applyFilters();
}

/* ================= APPLY FILTERS ================= */

function applyFilters() {
    if (!image.src) return;

    ctx.filter =
        `brightness(${filters.brightness.value}%)
         contrast(${filters.contrast.value}%)
         saturate(${filters.saturate.value}%)
         hue-rotate(${filters.hueRotate.value}deg)
         blur(${filters.blur.value}px)
         grayscale(${filters.grayscale.value}%)
         sepia(${filters.sepia.value}%)
         opacity(${filters.opacity.value}%)
         invert(${filters.invert.value}%)`
        .replace(/\s+/g, " ");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
}

/* ================= RESET ================= */

resetBtn.addEventListener("click", () => {
    Object.keys(filters).forEach(key => {
        filters[key].value = filters[key].default;
    });

    document.querySelectorAll(".filter input").forEach(input => {
        const name = input.dataset.filter;
        input.value = filters[name].default;
        input.previousElementSibling.textContent =
            `${name}: ${filters[name].default}${filters[name].unit}`;
    });

    applyFilters();
});

/* ================= DOWNLOAD ================= */

downloadBtn.addEventListener("click", () => {
    if (!image.src) return;
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});

