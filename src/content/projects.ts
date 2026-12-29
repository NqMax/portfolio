import type { ImageMetadata } from "astro";
import blog from "@/assets/projects/blog.png";
import pokeSearch from "@/assets/projects/poke-search.png";
import repositories from "@/assets/projects/repositories.png";
import type { TechnologyName } from "@/content/technologies";

export interface Project {
  title: string;
  picture: ImageMetadata;
  url: string;
  technologies: TechnologyName[];
  description: string;
  draft?: boolean;
}

const entries: Project[] = [
  {
    title: "Repositories (GitHub)",
    picture: repositories,
    url: "https://github.com/NqMax?tab=repositories",
    technologies: ["React", "TypeScript", "Much more"],
    description:
      "A collection of diverse applications and projects showcasing my work in application development.",
  },
  {
    title: "Personal Blog",
    picture: blog,
    url: "https://max-blog-ebon.vercel.app/",
    technologies: ["MDX", "React", "TypeScript", "Next.js", "Tailwind"],
    description:
      "Elegant personal blog using Markdown + React (MDX) for content creation. Crafted with Next.js and Tailwind CSS for styling.",
  },
  {
    draft: true,
    title: "Poké Search",
    picture: pokeSearch,
    url: "https://poke-search-theta.vercel.app/",
    technologies: ["React", "Tailwind", "Next.js", "TypeScript", "HTML", "CSS"],
    description:
      "Web application that allows users to search for Pokémon through a beautiful interface. Created using the popular PokéAPI restful interface.",
  },
];

export const projects = entries.filter((project) => !project.draft);
