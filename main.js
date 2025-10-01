// let elems = document.querySelectorAll(".elem");
// console.log(elems);

// elems.forEach(function (val) {

// val.addEventListener("mouseenter", function(){
//     val.style.backgroundColor = "red";
// });
// val.addEventListener("mouseleave", function(){
//     val.style.backgroundColor = "transparent";    
// })});

let elems = document.querySelectorAll(".elem");
console.log(elems);


elems.forEach(function (val) {

val.addEventListener("mouseenter", function(){
    val.childNodes[1].style.opacity = 1
});
val.addEventListener("mouseleave", function(){
    val.childNodes[1].style.opacity = 0   
})
val.addEventListener("mousemove", function(evt){
    val.childNodes[1].style.left = evt.x + "px";
    val.childNodes[1].style.top = evt.y + "px";
})
});
