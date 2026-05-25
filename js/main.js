(function(){

	// Highlight current nav item
	var hasCurrent = false;

	//把相对路径解析成绝对路径
	function absolute(href) {
	    var link = document.createElement("a");
	    link.href = href;
	    return (link.protocol+"//"+link.host+link.pathname+link.search+link.hash);
	}

	//移出所有的菜单的选中样式
	$('#main-nav > li').each(function(){
		$(this).removeClass('current-menu-item current_page_item');
	});
	var links = $('#main-nav > li > a');
	var urls = window.location.href;
	//为什么要从后面往前面遍历？因为首页极有可能是https://xxxxx/,
	//这样的话肯定能够匹配所有的项
	for (var i = links.length; i >= 0; i--) {
		if(urls.indexOf(absolute(links[i])) != -1){
			$(links[i]).parent().addClass('current-menu-item current_page_item');
			//为什么还要设置hasCurrent？因为不排除首页是
			//https://xxxx/index.html格式的
			hasCurrent = true;
			break;
		}		
	}


	if (!hasCurrent) {
		$('#main-nav > li:first').addClass('current-menu-item current_page_item');
	}
})();



// article toc
var toc = document.getElementById('toc')

if (toc != null) {
	window.addEventListener("scroll", scrollcatelogHandler);
	var tocPosition = 194+25;

	function scrollcatelogHandler(e) {
		 var event = e || window.event,
		     target = event.target || event.srcElement;
		 var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
		 if (scrollTop > tocPosition) {
		     toc.classList.add("toc-fixed");
		 } else {
		     toc.classList.remove("toc-fixed");
		 }
	}
}


$('#main-navigation').on('click', function(){
    if ($('#main-navigation').hasClass('main-navigation-open')){
      $('#main-navigation').removeClass('main-navigation-open');
    } else {
      $('#main-navigation').addClass('main-navigation-open');
    }
  });

$('#content').on('click', function(){
    if ($('#main-navigation').hasClass('main-navigation-open')){
      $('#main-navigation').removeClass('main-navigation-open');
    }
  });

// Final, Correct, Robust Slider Implementation - With Animation Lock
document.addEventListener('DOMContentLoaded', function() {
    const sliderContainer = document.getElementById('most-recent-slider');
    if (!sliderContainer) return;

    const track = sliderContainer.querySelector('.slider-track');
    const prevBtn = sliderContainer.querySelector('.slider-nav.prev');
    const nextBtn = sliderContainer.querySelector('.slider-nav.next');
    let slides = Array.from(track.children);

    if (slides.length <= 1) {
        if(prevBtn) prevBtn.style.display = 'none';
        if(nextBtn) nextBtn.style.display = 'none';
        return;
    }

    // --- Setup for Infinite Loop ---
    const firstClone = slides[0].cloneNode(true);
    const lastClone = slides[slides.length - 1].cloneNode(true);
    track.appendChild(firstClone);
    track.insertBefore(lastClone, slides[0]);

    slides = Array.from(track.children); // Update slides array with clones
    const slideWidth = slides[0].getBoundingClientRect().width;
    let currentIndex = 1; // Start on the first real slide (not the clone)
    let intervalId = null;
    let isAnimating = false; // The animation lock

    function updatePosition(withTransition = true) {
        if (withTransition) {
            track.classList.add('transitioning');
        } else {
            track.classList.remove('transitioning');
        }
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }

    function moveToNext() {
        if (isAnimating) return;
        isAnimating = true;
        currentIndex++;
        updatePosition();
    }

    function moveToPrev() {
        if (isAnimating) return;
        isAnimating = true;
        currentIndex--;
        updatePosition();
    }

    // --- Event Listeners ---
    track.addEventListener('transitionend', () => {
        isAnimating = false; // Unlock after animation finishes
        if (currentIndex === 0) { // After moving to lastClone
            currentIndex = slides.length - 2; // Jump to the real last slide
            updatePosition(false);
        } else if (currentIndex === slides.length - 1) { // After moving to firstClone
            currentIndex = 1; // Jump to the real first slide
            updatePosition(false);
        }
    });

    nextBtn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        moveToNext();
    });

    prevBtn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        moveToPrev();
    });

    function startSlider() {
        stopSlider(); // Ensure no multiple intervals are running
        intervalId = setInterval(moveToNext, 3000);
    }

    function stopSlider() {
        clearInterval(intervalId);
    }

    sliderContainer.addEventListener('mouseenter', stopSlider);
    sliderContainer.addEventListener('mouseleave', startSlider);

    // --- Initial Load ---
    updatePosition(false); // Set initial position
    startSlider(); // Start the auto-play
});