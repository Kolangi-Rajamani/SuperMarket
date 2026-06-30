const buttons = document.querySelectorAll(".cartBtn");

const likes = document.querySelectorAll(".like");

const count = document.getElementById("count");

const search = document.getElementById("search");

const products = document.querySelectorAll(".product");

let cart = 0;

buttons.forEach(function(button){

button.addEventListener("click",function(){

cart++;

count.innerHTML = cart;

const name = button.parentElement.querySelector("h3").innerHTML;

alert(name + " Added To Cart");

});

});

likes.forEach(function(btn){

btn.addEventListener("click",function(){

btn.classList.toggle("active");

});

});

search.addEventListener("keyup",function(){

const value = search.value.toLowerCase();

products.forEach(function(product){

const text = product.querySelector("h3").innerHTML.toLowerCase();

if(text.includes(value)){

product.style.display="block";

}
else{

product.style.display="none";

}

});

});
