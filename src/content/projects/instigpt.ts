import type { ProjectContent } from "./types";

export const instigpt: ProjectContent = {
  "slug": "instigpt",
  "title": "instigpt",
  "category": "Hybrid RAG + Knowledge Graph",
  "description": "Edge-native hybrid RAG and Knowledge Graph retrieval for campus information.",
  "intro": "Edge-native hybrid RAG and Knowledge Graph retrieval platform for intelligent campus information retrieval.",
  "cover": {
    "type": "video",
    "src": "/projects/instigpt/demo.mp4"
  },
  "hero": {
    "type": "video",
    "src": "/projects/instigpt/demo.mp4"
  },
  "meta": {
    "role": "NLP Engineer",
    "timeline": "Apr – Jul 2026",
    "team": [
      "AI Community, IIT Bombay"
    ],
    "stack": [
      "Next.js",
      "Cloudflare Workers",
      "Gemini",
      "pgvector",
      "Supabase"
    ],
    "links": [
      {
        "label": "live demo",
        "href": "https://insti-gpt-web.vercel.app"
      },
      {
        "label": "github",
        "href": "https://github.com/AiCommunityIITB/InstiGPT"
      }
    ]
  },
  "metrics": [
    {
      "value": "2,000+",
      "label": "active users"
    },
    {
      "value": "<100ms",
      "label": "first byte"
    }
  ],
  "sections": [
    {
      "heading": "Serverless Pipeline",
      "body": "Delivered sub-100ms time to first byte with a serverless RAG pipeline on Cloudflare Workers and Next.js, using Cloudflare Workers AI for embeddings and Gemini 3.1 Flash for real-time answers.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Storage",
      "body": "Engineered a 768-dim pgvector storage layer in Supabase PostgreSQL with a custom Knowledge Graph.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Retrieval",
      "body": "Built a 3-mode retrieval orchestrator with intent routing, RRF fusion and cross-encoder reranking.",
      "layout": "full",
      "media": []
    }
  ],
  "nextProject": "rizzume"
};
