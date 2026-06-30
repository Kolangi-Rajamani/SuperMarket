let products = [];

const tableBody = document.getElementById("tableBody");

function addProduct()
{

let name = document.getElementById("name").value;

let price = document.getElementById("price").value;

if(name==="" || price==="")
    {

alert("Please fill all fields");

return;

}

products.push({

name:name,
price:price

});
displayProducts();

document.getElementById("name").value="";
document.getElementById("price").value="";

}

function displayProducts(){

tableBody.innerHTML="";

products.forEach((product,index)=>{

tableBody.innerHTML +=

`

<tr>

<td>${product.name}</td>

<td>₹${product.price}</td>

<td>

<button class="delete"

onclick="deleteProduct(${index})">

Delete

</button>

</td>

</tr>

`;

});

document.getElementById("products").innerHTML=products.length;

}

function deleteProduct(index){

products.splice(index,1);

displayProducts();

}

// Dashboard Data

document.getElementById("orders").innerHTML=45;

document.getElementById("customers").innerHTML=120;

document.getElementById("revenue").innerHTML="₹52,450";
