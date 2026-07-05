import fs from 'fs';

let content = fs.readFileSync('src/data/blogs.ts', 'utf8');

// Replace the Unsplash images with working picsum URLs
let newContent = content.replace(/slug: "(.*?)",\s+title: "(.*?)",\s+summary: "(.*?)",\s+date: "(.*?)",\s+tag: "(.*?)",\s+image: "(.*?)"/g, (match, slug, title, summary, date, tag, image) => {
  return `slug: "${slug}",
    title: "${title}",
    summary: "${summary}",
    date: "${date}",
    tag: "${tag}",
    image: "https://picsum.photos/seed/${slug}/800/400"`;
});

fs.writeFileSync('src/data/blogs.ts', newContent);
console.log('Done!');
