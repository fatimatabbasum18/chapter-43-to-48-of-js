// problem 1
function showAlert(){
    alert("Hello! Link clicked.");
}


// problem 2
showMessage("IPhone")
model = "IPhone";
alert("Thanks for purchasing a phone from us. Model: " + model);

// problem 3

function deleteRow(btn){

    btn.parentNode.parentNode.remove();

}


// problem 4
function changeImage() {
    document.getElementById("myImage").src = "ipone0.jpeg";
}

function originalImage() {
    document.getElementById("myImage").src = "ipone1.jpeg";
}

// problem 5
let count = 0;
function increase(){
    count++
     document.getElementById('p').innerHTML = count;

}

function decrease(){
    count--
 document.getElementById('p').innerHTML = count;

}