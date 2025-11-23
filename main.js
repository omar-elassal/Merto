function scrollSlider(sliderId, direction) {
    const slider = document.getElementById(sliderId);
    if (!slider) return;

    const firstItem = slider.querySelector('.category-item');
    if (!firstItem) return;

    const itemWidth = firstItem.offsetWidth;
    const style = window.getComputedStyle(slider);
    const gap = parseFloat(style.getPropertyValue('gap')) || 0;
    const scrollAmount = itemWidth + gap;

    const newScrollLeft = slider.scrollLeft + (direction * scrollAmount);

    slider.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('categorySlider');
    if (!slider) return;

    let isDown = false; 
    let startX;         
    let scrollLeft;     
    let clickThreshold = 5; 

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('dragging');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
        slider.dataset.isDragging = 'false'; 
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.classList.remove('dragging');
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.classList.remove('dragging');
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault(); 
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; 
        slider.scrollLeft = scrollLeft - walk;
        if (Math.abs(walk) > clickThreshold) slider.dataset.isDragging = 'true';
    });

    slider.addEventListener('click', (e) => {
        if (slider.dataset.isDragging === 'true') {
            e.preventDefault();
            slider.dataset.isDragging = 'false'; 
        }
    }, true); 

    slider.addEventListener('touchstart', (e) => {
        isDown = true;
        slider.classList.add('dragging');
        startX = e.touches[0].pageX - slider.offsetLeft; 
        scrollLeft = slider.scrollLeft;
        slider.dataset.isDragging = 'false';
    });

    slider.addEventListener('touchend', () => {
        isDown = false;
        slider.classList.remove('dragging');
    });

    slider.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
        if (Math.abs(walk) > clickThreshold) slider.dataset.isDragging = 'true';
    });
});






let hours = 1;     
let minutes = 30;  
let seconds = 20;  

function updateDisplay() {
    document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
    document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
    document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
}

updateDisplay();

let timer = setInterval(function() {
    if (hours === 0 && minutes === 0 && seconds === 0) {
        clearInterval(timer);
        alert("Time is up!");
        return;
    }

    if (seconds === 0) {
        seconds = 59;

        if (minutes === 0) {
            minutes = 59;
            hours--;
        } else {
            minutes--;
        }

    } else {
        seconds--;
    }

    updateDisplay();
}, 1000);






function scrollProductSlider(direction) {
    const slider = document.getElementById("productSlider");

    const card = slider.querySelector(".product-card");
    if (!card) return;

    const cardWidth = card.offsetWidth + 15;

  slider.scrollLeft += direction * cardWidth;
}


function scrollProductSlider2(direction) {
    const slider = document.getElementById("productSlider2");

    const card = slider.querySelector(".product-card");
    if (!card) return;

    const cardWidth = card.offsetWidth + 15;

    slider.scrollLeft += direction * cardWidth;
}


function scrollProductSlider3(direction) {
    const slider = document.getElementById("productSlider3");

    const card = slider.querySelector(".product-card");
    if (!card) return;

    const cardWidth = card.offsetWidth + 15;

    slider.scrollLeft += direction * cardWidth;
}



