const gallery = document.getElementById("portfolio-gallery");
const portfolioImages = [
  "sample1.jpg",
  "sample2.jpg",
  "sample3.jpg",
  "sample4.jpg",
  "sample5.jpg",
  "sample6.jpg"
];
portfolioImages.forEach(img => {
  const imageEl = document.createElement("img");
  imageEl.src = `assets/img/portfolio/${img}`;
  imageEl.alt = img.split(".")[0];
  gallery.appendChild(imageEl);
});