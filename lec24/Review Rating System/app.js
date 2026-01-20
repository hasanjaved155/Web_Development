const star = document.querySelector('section div i');

star.addEventListener('click',function(e){

    let starIcons = document.querySelectorAll('.rate-star i');
    
    let clickedStar = Array.from(starIcons).indexOf(e);
    
    for (let i = 0; i < starIcons.length; i++) {
        if (i <= clickedStar) {
            starIcons[i].classList.remove('fa-regular');
            starIcons[i].classList.add('fa-solid');
        } else {
            starIcons[i].classList.remove('fa-solid');
            starIcons[i].classList.add('fa-regular');
        }
    }

});