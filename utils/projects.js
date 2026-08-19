import fs from "fs";
import { join } from "path";
import matter from "gray-matter";
import { slugify } from "./api";

const projectsDirectory = join(process.cwd(), "_projects");

export function getProjectSlugs() {
  return fs
    .readdirSync(projectsDirectory)
    .filter((file) => file.endsWith(".md"));
}

export function getProjectBySlug(slug) {
  const realSlug = slug.replace(/\.md$/, "");
  const files = getProjectSlugs();
  const file = files.find(
    (projectSlug) => projectSlug.replace(/\.md$/, "") === realSlug
  );

  const titleFile = file
    ? file
    : files.find((projectFile) => {
        const filePath = join(projectsDirectory, projectFile);
        const { data } = matter(fs.readFileSync(filePath, "utf8"));
        return data.title && slugify(data.title) === realSlug;
      });

  if (!titleFile) return null;

  const fullPath = join(projectsDirectory, titleFile);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    ...data,
    slug: slugify(data.title || realSlug),
    content,
  };
}

export function getAllProjects() {
  return getProjectSlugs()
    .map((file) => getProjectBySlug(file))
    .filter(Boolean)
    .sort((projectA, projectB) => {
      if (!projectA.date || !projectB.date) return 0;
      return projectA.date > projectB.date ? -1 : 1;
    });
}
