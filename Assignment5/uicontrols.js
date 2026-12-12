function alertme(){
    alert("Hello, world!");
}

function bigger(){
    element = document.getElementById("text_area");
    const currentSize = parseFloat(window.getComputedStyle(element).fontSize);
    element.style.fontSize = `${currentSize * 1.5}px`;
}

function toggleStyle(radio){
    const stylesheet = document.getElementById('style-sheet');
    stylesheet.disabled = (radio.value !== 'fancy');
}

function handleBold(){
    alert("Bold!");
    const element = document.getElementById("text_area");
    element.style.fontWeight = "bold";
    element.style.color = "#0000ff";
    element.style.textDecoration = "underline";
}

function toggleMoo(){
    const element = document.getElementById("text_area");
    var s = element.value.toUpperCase();
    var parts = s.split(".");
    element.value = parts.join("-Moo.");
}