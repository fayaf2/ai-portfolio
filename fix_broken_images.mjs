import fs from 'fs';

const workingImages = [
  "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1614064641913-a520faff3eb0?q=80&w=800&auto=format&fit=crop"
];

let content = fs.readFileSync('src/data/blogs.ts', 'utf8');
let index = 0;

let newContent = content.replace(/image: "(.*?)"/g, (match, currentImage) => {
  const newImg = workingImages[index % workingImages.length];
  index++;
  return `image: "${newImg}"`;
});

fs.writeFileSync('src/data/blogs.ts', newContent);
console.log('Fixed broken images by recycling verified working images!');
