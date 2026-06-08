function selectService(serviceName){

document.getElementById("service").value = serviceName;

document.getElementById("bookingForm").scrollIntoView({
behavior:"smooth"
});

}

const form = document.getElementById("serviceForm");

form.addEventListener("submit",function(e){

e.preventDefault();

const name =
document.getElementById("name").value;

const phone =
document.getElementById("phone").value;

const service =
document.getElementById("service").value;


const whatsappNumber =
"917417839050"; // Replace with your number


const message =
`HI GHARSEVA , PROVIDE ME SERVICE

 Name: ${name}

 Mobile: ${phone}

 Service Required: ${service}`;


const url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

window.open(url,"_blank");

});