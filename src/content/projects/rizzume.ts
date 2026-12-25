import type { ProjectContent } from "./types";

export const rizzume: ProjectContent = {
  "slug": "rizzume",
  "title": "rizzume",
  "category": "Resume Intelligence",
  "description": "Parses resumes into structured data and screens candidates for open roles.",
  "intro": "Automated resume parsing tool that extracts structured data and screens candidates for open job roles.",
  "cover": {
    "type": "image",
    "src": "/projects/covers/rizzume.webp",
    "width": 2400,
    "height": 1350
  },
  "hero": {
    "type": "image",
    "src": "/projects/covers/rizzume-hero.webp",
    "width": 2520,
    "height": 1080
  },
  "meta": {
    "role": "Developer",
    "timeline": "Jun – Sep 2025",
    "team": [
      "AI Community, IIT Bombay"
    ],
    "stack": [
      "Gemini 2.5 Pro",
      "PyMuPDF",
      "Tesseract OCR",
      "SentenceTransformers",
      "Docker"
    ],
    "links": []
  },
  "metrics": [
    {
      "value": "500+",
      "label": "resumes"
    },
    {
      "value": "92%",
      "label": "retrieval accuracy"
    }
  ],
  "sections": [
    {
      "heading": "Ingestion",
      "body": "Architected a resume ingestion pipeline processing 500+ resumes using PyMuPDF, Tesseract OCR and Gemini 2.5 Pro for schema-constrained extraction and concurrent LLM-based semantic classification.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Retrieval",
      "body": "Achieved 92% retrieval accuracy with a SQL-backed retrieval pipeline using SentenceTransformers.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Classification",
      "body": "Supported 100+ achievement categories through LLM-based classification with rule-based matching.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Deployment",
      "body": "Established a Docker-based CI/CD pipeline using GitHub Actions and Azure Container Registry.",
      "layout": "full",
      "media": []
    }
  ],
  "nextProject": "algologs"
};
