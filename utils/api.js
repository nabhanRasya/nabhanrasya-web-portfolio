import fs from "fs";
import { join } from "path";
import matter from "gray-matter";

const postsDirectory = join(process.cwd(), "_posts");

export function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getPostSlugs() {
  return fs.readdirSync(postsDirectory);
}

export function getPostFilePath(slug) {
  const realSlug = slug.replace(/\.md$/, "");
  const files = getPostSlugs();
  const directFile = files.find(
    (file) => file.replace(/\.md$/, "") === realSlug
  );

  if (directFile) return join(postsDirectory, directFile);

  const titleFile = files.find((file) => {
    const filePath = join(postsDirectory, file);
    const { data } = matter(fs.readFileSync(filePath, "utf8"));
    return data.title && slugify(data.title) === realSlug;
  });

  return titleFile
    ? join(postsDirectory, titleFile)
    : join(postsDirectory, `${realSlug}.md`);
}

export function getPostBySlug(slug, fields = []) {
  const realSlug = slug.replace(/\.md$/, "");
  const fullPath = getPostFilePath(realSlug);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const items = {};

  // Ensure only the minimal needed data is exposed
  fields.forEach((field) => {
    if (field === "slug") {
      items[field] = data.title ? slugify(data.title) : realSlug;
    }
    if (field === "content") {
      items[field] = content;
    }

    if (typeof data[field] !== "undefined") {
      items[field] = data[field];
    }
  });

  return items;
}

export function getAllPosts(fields = []) {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug, fields))
    // sort posts by date in descending order
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1));
  return posts;
}
