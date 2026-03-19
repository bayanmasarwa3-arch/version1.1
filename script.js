let currentSize = 16;

function zoomIn(){
currentSize = currentSize + 2;
document.body.style.fontSize = currentSize + "px";
}

function zoomOut(){
currentSize = currentSize - 2;

if(currentSize < 10){
currentSize = 10;
}

document.body.style.fontSize = currentSize + "px";
}
