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
}

function toggleMoo(){
    const element = document.getElementById("text_area");
    element.value = element.value.toUpperCase().replace(/([.!?])/g, "-moo$1");
}