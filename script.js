let data = [];
const cardcontainer = document.querySelector(".card-container");

document.addEventListener("DOMContentLoaded", function () {
  fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(res => {
      data = res;

      for (let i = 0; i < data.length; i++) {
        let starFilled = parseInt(data[i].rating.rate);
        let starNotFilled = 5 - starFilled;

        let ratediv = document.createElement("div");
        ratediv.setAttribute("class", "rate");

        for (let j = 0; j < starFilled; j++) {
          ratediv.innerHTML += `<span class="filled">&#9733;</span>`;
        }
        for (let j = 0; j < starNotFilled; j++) {
          ratediv.innerHTML += `<span class="not-filled">&#9734;</span>`;
        }

        cardcontainer.innerHTML += `
          <div class="card">
             <span class="discount">20% OFF</span>
             <div class="image">
               <img class="img" src="${data[i].image}" alt="">
             </div>
             <div class="details">
               <div class="title">${data[i].title}</div>
               <div class="category">${data[i].category}</div>
               ${ratediv.outerHTML}
               <div class="count">Rating count: ${data[i].rating.count}</div>
               <div class="price"><span class="new-price">₹${data[i].price}</span></div>
             </div>
             <button class="btn">Buy Now</button>
             <span class="wishlist">❤️</span>
          </div>
        `;
      }
    })
    .catch(error => {
      console.log("Error fetching data:", error);
    });
});
