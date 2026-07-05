import fs from 'fs';

const localImages = Array.from({length: 17}, (_, i) => `/assets/blog-${i+1}.png`);

let content = fs.readFileSync('src/data/blogs.ts', 'utf8');
let index = 0;

let newContent = content.replace(/image: "(.*?)"/g, (match, currentImage) => {
  const newImg = localImages[index % localImages.length];
  index++;
  return `image: "${newImg}"`;
});

fs.writeFileSync('src/data/blogs.ts', newContent);
console.log('Fixed broken images by mapping to 17 unique local assets!');
