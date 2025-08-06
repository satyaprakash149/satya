const inputs = document.querySelectorAll(".input");


function addcl(){
	let parent = this.parentNode.parentNode;
	parent.classList.add("focus");
}

function remcl(){
	let parent = this.parentNode.parentNode;
	if(this.value == ""){
		parent.classList.remove("focus");
	}
}


inputs.forEach(input => {
	input.addEventListener("focus", addcl);
	input.addEventListener("blur", remcl);
});
let slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showNextSlide() {
	slides[currentSlide].classList.remove('active');
	currentSlide = (currentSlide + 1) % slides.length;
	slides[currentSlide].classList.add('active');
}

setInterval(showNextSlide, 3000); 
