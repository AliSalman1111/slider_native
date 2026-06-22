var allImg=Array.from(document.querySelectorAll("img"));
var lightContainer=document.querySelector(".light-container");
var closeSlideIcon=document.getElementById("closeSlideIcon");

var currentIndex=0;

for(var i=0;i<allImg.length;i++){

    allImg[i].addEventListener("click",function(e){
        currentIndex+=allImg.indexOf(e.target);
        lightContainer.classList.remove("d-none");
        var imgSrc=e.target.getAttribute("src");
        lightContainer.firstElementChild.style.cssText=`background-image:url(${imgSrc})`;
        
    });
}



function slide(step){

     currentIndex =currentIndex+step
    if(currentIndex==allImg.length){
        currentIndex=0;
    }
    if(currentIndex==-1){
        currentIndex=allImg.length-1;
    }

    var imgSrc=allImg[currentIndex].getAttribute("src");
    lightContainer.firstElementChild.style.cssText=`background-image:url(${imgSrc})`;




}

closeSlideIcon.addEventListener("click",function(){
    lightContainer.classList.add("d-none");
    //currentIndex=0;
});

closeSlideIcon.previousElementSibling.addEventListener("click",function(){
    slide(-1);
});

closeSlideIcon.nextElementSibling.addEventListener("click",function(){
    slide(1);
});

