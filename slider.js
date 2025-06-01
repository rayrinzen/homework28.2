function Slider(sliderContainerID, config = {}) {
  this.slider = document.getElementById(sliderContainerID);
  this.images = config.images ?? [];
  if (!this.images.length) {
    alert("Images are required. Please provide images.");
    return;
  }

  this.sliderLength = this.images.length;
  this.isAutoPlay = config.isAutoPlay !== false;
  this.autoDelay = config.autoDelay || 3000;
  this.enableToggleAutoButton = config.enableToggleAutoButton;
  this.enableDots = config.enableDots;

  this.currentIndex = 0;
  this.touchStartX = 0;
  this.touchMoveX = 0;
  this.diff = 0;
  this.autoPlayInterval = null;

  this.initSlider();
}

Slider.prototype.initSlider = function () {
  this.createSlides();
  this.createControls();
  this.activateEventListeners();
  if (this.isAutoPlay) this.startAutoPlay();
};

Slider.prototype.createSlides = function () {
  this.slidesContainer = document.createElement("div");
  this.slidesContainer.classList.add("slides");

  this.images.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = `Slide ${i + 1}`;
    img.classList.add("slide");
    this.slidesContainer.appendChild(img);
  });

  this.slider.appendChild(this.slidesContainer);
};

Slider.prototype.createControls = function () {
  const createBtn = (text, handler) => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.onclick = handler;
    return btn;
  };

  this.slider.appendChild(createBtn("<", () => this.prevSlide()));
  this.slider.appendChild(createBtn(">", () => this.nextSlide()));

  if (this.enableDots) {
    this.dotsContainer = document.createElement("div");
    this.dotsContainer.classList.add("dots");

    this.images.forEach((_, index) => {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      if (index === 0) dot.classList.add("active");
      dot.addEventListener("click", () => this.goToSlide(index));
      this.dotsContainer.appendChild(dot);
    });

    this.slider.appendChild(this.dotsContainer);
  }

  if (this.enableToggleAutoButton) {
    this.toggleBtn = document.createElement("button");
    this.toggleBtn.textContent = "Пауза";
    this.toggleBtn.onclick = () => this.toggleAutoPlay();
    this.slider.appendChild(this.toggleBtn);
  }
};

Slider.prototype.updateSlider = function () {
  this.slidesContainer.style.transform = `translateX(-${this.currentIndex * 100}%)`;

  if (this.enableDots) {
    const dots = this.dotsContainer.querySelectorAll(".dot");
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === this.currentIndex);
    });
  }
};

Slider.prototype.nextSlide = function () {
  this.currentIndex = (this.currentIndex + 1) % this.sliderLength;
  this.updateSlider();
};

Slider.prototype.prevSlide = function () {
  this.currentIndex = (this.currentIndex - 1 + this.sliderLength) % this.sliderLength;
  this.updateSlider();
};

Slider.prototype.goToSlide = function (index) {
  this.currentIndex = index % this.sliderLength;
  this.updateSlider();
};

Slider.prototype.startAutoPlay = function () {
  this.autoPlayInterval = setInterval(() => this.nextSlide(), this.autoDelay);
};

Slider.prototype.stopAutoPlay = function () {
  clearInterval(this.autoPlayInterval);
  this.autoPlayInterval = null;
};

Slider.prototype.toggleAutoPlay = function () {
  if (this.autoPlayInterval) {
    this.stopAutoPlay();
    this.toggleBtn.textContent = "Відновити";
  } else {
    this.startAutoPlay();
    this.toggleBtn.textContent = "Пауза";
  }
};

Slider.prototype.activateEventListeners = function () {
  document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowRight") this.nextSlide();
    if (e.key === "ArrowLeft") this.prevSlide();
  });


  this.slidesContainer.addEventListener("mouseenter", () => this.stopAutoPlay());
  this.slidesContainer.addEventListener("mouseleave", () => {
    if (this.isAutoPlay && !this.autoPlayInterval) this.startAutoPlay();
  });


  this.slidesContainer.addEventListener("touchstart", (e) => {
    this.touchStartX = e.touches[0].clientX;
  });
  this.slidesContainer.addEventListener("touchmove", (e) => {
    this.touchMoveX = e.touches[0].clientX;
  });
  this.slidesContainer.addEventListener("touchend", () => {
    const diff = this.touchStartX - this.touchMoveX;
    if (diff > 50) this.nextSlide();
    if (diff < -50) this.prevSlide();
  });

 
  this.slidesContainer.addEventListener("mousedown", (e) => {
    this.touchStartX = e.clientX;
  });

  this.slider.addEventListener("mousemove", (e) => {
    if (this.touchStartX !== 0) {
      this.touchMoveX = e.clientX;
      const moveDiff = ((this.touchStartX - this.touchMoveX) / this.slider.offsetWidth) * 100;
      this.diff = moveDiff;
      this.slidesContainer.style.transform = `translateX(-${this.currentIndex * 100 + this.diff}%)`;
    }
  });

  this.slidesContainer.addEventListener("mouseup", () => {
    if (this.diff > 0) this.nextSlide();
    else this.prevSlide();
    this.touchStartX = 0;
  });

  this.slidesContainer.addEventListener("mouseleave", () => {
    if (this.touchStartX) {
      if (this.diff > 0) this.nextSlide();
      else this.prevSlide();
      this.touchStartX = 0;
    }
  });
};


new Slider("mySlider", {
  isAutoPlay: true,
  autoDelay: 2000,
  enableToggleAutoButton: true,
  enableDots: true,
  images: [
    "https://plus.unsplash.com/premium_photo-1722593856749-93a4201275d6?q=80&w=800&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1722593856044-e5176ca19a5f?q=80&w=800&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1722593856749-93a4201275d6?q=80&w=800&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1723669629708-0de9b27820b5?q=80&w=800&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1723669629768-ec73aeb06724?q=80&w=800&auto=format&fit=crop"
  ]
});


  