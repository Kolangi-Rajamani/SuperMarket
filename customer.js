let customers = [];

function registerCustomer(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;
let phone=document.getElementById("phone").value;

if(name=="" || email=="" || password=="" || phone==""){

alert("Please Fill All Fields");

return;

}

let customer={

id:customers.length+1,
name:name,
email:email,
password:password,
phone:phone

};

customers.push(customer);

displayCustomers();

document.getElementById("name").value="";
document.getElementById("email").value="";
document.getElementById("password").value="";
document.getElementById("phone").value="";

alert("Registration Successful");

}

function displayCustomers(){

let table=document.getElementById("tableBody");

table.innerHTML="";

customers.forEach(function(customer,index){

table.innerHTML+=`

<tr>

<td>${customer.id}</td>

<td>${customer.name}</td>

<td>${customer.email}</td>

<td>${customer.phone}</td>

<td>

<button class="delete"
onclick="deleteCustomer(${index})">

Delete

</button>

</td>

</tr>

`;

});

}

function deleteCustomer(index){

customers.splice(index,1);

displayCustomers();

}

function login(){

let email=document.getElementById("loginEmail").value;

let password=document.getElementById("loginPassword").value;

let found=customers.find(function(customer){

return customer.email===email &&
customer.password===password;

});

let msg=document.getElementById("loginMsg");

if(found){

msg.style.color="green";

msg.innerHTML="Login Successful";

}
else{

msg.style.color="red";

msg.innerHTML="Invalid Email or Password";

}

}