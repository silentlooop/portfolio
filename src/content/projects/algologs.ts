import type { ProjectContent } from "./types";

export const algologs: ProjectContent = {
  "slug": "algologs",
  "title": "algologs",
  "category": "Developer Tool",
  "description": "Benchmarks Java code, classifies time complexity and visualizes performance.",
  "intro": "Java-based web platform that benchmarks Java code, auto-classifies time complexity and visualizes performance.",
  "cover": {
    "type": "image",
    "src": "/projects/covers/algologs.webp",
    "width": 2400,
    "height": 1350
  },
  "hero": {
    "type": "image",
    "src": "/projects/covers/algologs-hero.webp",
    "width": 2520,
    "height": 1080
  },
  "meta": {
    "role": "Full-stack Developer",
    "timeline": "Jun – Jul 2026",
    "team": [
      "Self project"
    ],
    "stack": [
      "Spring Boot",
      "React",
      "Redis",
      "PostgreSQL",
      "Docker"
    ],
    "links": [
      {
        "label": "live demo",
        "href": "https://algologs-client.vercel.app"
      },
      {
        "label": "github",
        "href": "https://github.com/silentlooop/algologs"
      }
    ]
  },
  "sections": [
    {
      "heading": "Frontend",
      "body": "Engineered a responsive React and Tailwind CSS frontend with the Monaco Editor and a results page for runtime benchmarks and complexity classification, deployed on Vercel.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Backend",
      "body": "Architected the backend with Spring Boot and Docker on Railway, sandboxing execution of Java code.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Async Pipeline",
      "body": "Built an async pipeline with Redis and WebSocket streaming, backed by PostgreSQL.",
      "layout": "full",
      "media": []
    }
  ],
  "nextProject": "coldmailer"
};
