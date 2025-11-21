// Select all images
const images = document.querySelectorAll("img");

// Add click event to each image
images.forEach((img) => {
  img.addEventListener("click", () => {
    alert(`You clicked on ${img.alt}`);
  });
});
