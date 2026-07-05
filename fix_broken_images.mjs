import fs from 'fs';

const localImages = [
  "/assets/blog-1.png",
  "/assets/blog-2.png",
  "/assets/blog-3.png",
  "/assets/blog-4.png",
  "/assets/blog-5.png"
];

let content = fs.readFileSync('src/data/blogs.ts', 'utf8');
let index = 0;

let newContent = content.replace(/image: "(.*?)"/g, (match, currentImage) => {
  const newImg = localImages[index % localImages.length];
  index++;
  return `image: "${newImg}"`;
});

fs.writeFileSync('src/data/blogs.ts', newContent);
console.log('Fixed broken images by mapping to local assets!');
