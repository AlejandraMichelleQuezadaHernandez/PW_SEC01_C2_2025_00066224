function ChangeColumns() {
    const columns = document.querySelector(".column");

    if (columns.style.columnCount === "2") {
        columns.style.columnCount = "1";
    } else {
        columns.style.columnCount = "2";
    }
}

let titleChanged = false;
function ChangeTitle() {
     const titlechange = document.getElementById("titleNew")
     if(!titleChanged){
     titlechange.innerHTML = "Bresslie es Real";
     titleChanged = true;
     }else{
        titlechange.innerHTML = "HTML & CSS: Curso práctico avanzado";
        titleChanged = false;
     }
}

let colorChanged = false;
function ChangeColor() {
     const subtitle = document.querySelector(".subtitle");
    const paragraph = document.querySelectorAll(".text");
    if(!colorChanged){
        subtitle.style.color = "darkblue";
        paragraph.forEach(p => p.style.color = "navy");
        colorChanged = true;
    } else {
        subtitle.style.color = "";
        paragraph.forEach(p => p.style.color = "");
        colorChanged = false;
    }
}

let isChanged = false;
function ChangeImage(){
     const change = document.querySelector(".img")
    if(!isChanged){
        change.src = "img/img2.jpg";
        isChanged = true;
    }else{
        change.src ="img/img.jpg";
        isChanged = false;
    }
}