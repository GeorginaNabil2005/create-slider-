// get slider items array.from
let sliderimage=Array.from(document.querySelectorAll('.slide-container img'));


// console.table(sliderimage);

// get number of slides

let slidecount=sliderimage.length;
console.log(slidecount) ;

// set current slide
let currentslide=1;

// slide number element 

let slidenumber=document.getElementById('slide-number');

// previous and next button

let nextbutton=document.getElementById('next');

let prevbutton=document.getElementById('prev');

// handle click on next and prev button
nextbutton.onclick=nextslide;
prevbutton.onclick=prevslide;

//  create the manin ul element 
var paginationelement=document.createElement('ul');

// set id on ul element
paginationelement.setAttribute('id','pagination-ul');


// create list items based on slide count

for(var i=1;i<=slidecount;i++){
    // create the li 
    var paginationitem=document.createElement('li');

    // set custom attribute
    paginationitem.setAttribute('data-index',i);

    // set item content
paginationitem.appendChild(
    document.createTextNode(i)
);
    // append items to the main ul list
    paginationelement.appendChild(paginationitem);
}

// add the created ul element to the page 

document.getElementById('indicators').appendChild(paginationelement);


// get the new created ul

var paginationelementul=document.getElementById('pagination-ul');


// get pagination items 

var paginationbullets = Array.from(document.querySelectorAll ('#pagination-ul li')) 


// loop for pagination bullets item

for (var i= 0; i< paginationbullets.length;i++){
    paginationbullets[i].onclick = function(){
        currentslide=parseInt(this.getAttribute('data-index'));
        thechecker();

    }
}





// trigger the checker function
thechecker();

// function of next slide 

function nextslide(){

    if (nextbutton.classList.contains('disabled')){
     return false;
    }
    else{
        currentslide++;
        thechecker();
    } 
}

// function prev slide

function prevslide(){

      if (prevbutton.classList.contains('disabled')){
     return false;
    }
    else{
        currentslide--;
        thechecker();
    } 
}
 
 

// create the checker function 

function thechecker (){

        // set the slide number
    slidenumber.textContent='slide #' + (currentslide)  + ' of '  +  (slidecount);

    // remove all active class
     removeallactive();

    // set the active class on the current slide
    sliderimage[currentslide-1].classList.add('active');


// set active class on current pagination item
    paginationbullets[currentslide - 1].classList.add('active');

    //   removeallactive();

// check if the current slide is the first

if(currentslide==1){
    // add disabled class on prev button

    prevbutton.classList.add('disabled');

} 
else{
    
    prevbutton.classList.remove('disabled');

}
// check if the current slide is the last

if(currentslide==slidecount){
    // add disabled class on next button

    nextbutton.classList.add('disabled');

} 
// remove disabled class from next button
else{
    
  nextbutton.classList.remove('disabled');

}









}

// remove active class from all images and pagination items

function removeallactive(){
    // loop for images

    sliderimage.forEach(function(img){
        img.classList.remove('active');
    });

    // loop for pagination items
    paginationbullets.forEach(function(bullets){
        bullets.classList.remove('active');
    })
}
