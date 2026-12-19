let button = document.querySelector("#season-btn");
let parkImage = document.querySelector("#park-img");
let parkText = document.querySelector("#park-text");
let parkCard = document.querySelector("#central-park");

let isWinter = false;

function changeSeason() {
  if (isWinter === false) {
    parkImage.src = "images/central-park-winter.jpg";
    parkImage.srcset = "images/central-park-winter.jpg 1x, images/central-park-winter@2x.jpg 2x";
    parkImage.alt = "People ice skating at the Central Park rink in winter, with snow and tall buildings behind";
    parkText.textContent = "In winter, you can go ice skating in Central Park! Skating with the city skyline behind you is my favorite thing to do in New York.";
    button.textContent = "Show summer";
    parkCard.style.backgroundColor = "#e4f1f7";  
    isWinter = true;
  } else {

    parkImage.src = "images/central-park-summer.jpg";
    parkImage.srcset = "images/central-park-summer.jpg 1x, images/central-park-summer@2x.jpg 2x";
    parkImage.alt = "Bethesda Fountain in Central Park in summer, with people rowing boats on the lake behind it";
    parkText.textContent = "In summer, Central Park is perfect for a picnic, a walk or a boat ride on the lake. It is the best place to relax in the city.";
    button.textContent = "Show winter";
    parkCard.style.backgroundColor = "white";  
    isWinter = false;
  }
}
button.addEventListener("click", changeSeason);
