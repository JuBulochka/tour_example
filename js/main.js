document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;
    const slideCount = slides.length;
    let slideInterval;
  
    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * 100 / slideCount}%)`;
    }
  
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slideCount;
        updateSlider();
        resetInterval();
    }
  
    function prevSlide() {
        currentIndex = (currentIndex - 1 + slideCount) % slideCount;
        updateSlider();
        resetInterval();
    }
  
    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }
  
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
  
    // Автоматическое перелистывание каждые 5 секунд
    slideInterval = setInterval(nextSlide, 5000);
  });

  document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('.akcii-grid');
  if (!grid) return;

  // Дублируем содержимое для бесконечной прокрутки
  grid.innerHTML += grid.innerHTML;
});

document.addEventListener('DOMContentLoaded', () => {
    const videoWrapper = document.querySelector('.review-video-wrapper');
    const video = document.querySelector('.review-video');
    const section = document.querySelector('.review-section');
  
    const minHeight = 10;   // минимальная высота видео (px)
    const maxHeight = 1000;  // максимальная высота видео (px)
  
    function onScroll() {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
  
      // Вычисляем, насколько секция видна (от 0 до 1)
      let visibleRatio = 0;
  
      if (rect.top < windowHeight && rect.bottom > 0) {
        const visiblePx = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
        visibleRatio = visiblePx / Math.min(rect.height, windowHeight);
        visibleRatio = Math.max(0, Math.min(1, visibleRatio));
      }
  
      // Плавно меняем высоту видео в зависимости от видимости секции
      const newHeight = minHeight + (maxHeight - minHeight) * visibleRatio;
      videoWrapper.style.height = newHeight + 'px';
  
      // Автоматически запускаем/останавливаем видео
      if (visibleRatio > 0.9 && video.paused) {
        video.play();
      } else if (visibleRatio <= 0.2 && !video.paused) {
        video.pause();
      }
    }
  
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onScroll);
    onScroll();
  });
  
  const toggleBtn = document.getElementById('themeToggle');

    // Проверка сохраненной темы
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-mode');
      toggleBtn.classList.remove('fa-moon');
      toggleBtn.classList.add('fa-sun');
    }

    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');

      if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        toggleBtn.classList.remove('fa-moon');
        toggleBtn.classList.add('fa-sun');
      } else {
        localStorage.setItem('theme', 'light');
        toggleBtn.classList.remove('fa-sun');
        toggleBtn.classList.add('fa-moon');
      }
    });
    