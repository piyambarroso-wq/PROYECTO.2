function bodyLoad(){
  let btn = document.getElementById("btn");
  btn.style.fontSize = "15px";
  btn.style.backgroundColor = "darkred";
  btn.style.borderRadius = "20px";
  btn.style.color = "white";
  btn.style.padding = "10px";
  btn.style.borderStyle = "dotted";
}

function changeTheme(){
  document.getElementById("body").style.backgroundColor = "white";
  document.getElementById("nameheading").style.backgroundColor = "darkorange";
  document.getElementById("anchorTag").style.color = "darkblue";
}

function changeImageOver(){
  document.getElementById("cartoon_img").src =
"https://raw.githubusercontent.com/ShravantiHable/C49-C51/main/myCartoon1.png";
}

function changeImageLeave(){
  document.getElementById("cartoon_img").src =
  "https://raw.githubusercontent.com/ShravantiHable/C49-C51/main/myCartoon.png";
}