import type { ProjectContent } from "./types";

export const payflow: ProjectContent = {
  "slug": "payflow",
  "title": "payflow.ai",
  "category": "NL-to-SQL Analytics",
  "description": "Ask about transaction data in plain English, get SQL-backed answers.",
  "intro": "Lets users query transaction data in plain English and get back SQL-backed answers with confidence scores.",
  "cover": {
    "type": "image",
    "src": "/projects/covers/payflow.webp",
    "width": 2400,
    "height": 1350
  },
  "hero": {
    "type": "image",
    "src": "/projects/covers/payflow-hero.webp",
    "width": 2520,
    "height": 1080
  },
  "meta": {
    "role": "Developer",
    "timeline": "Feb – Mar 2026",
    "team": [
      "InsightX Analytics Hackathon, Techfest IIT Bombay"
    ],
    "stack": [
      "Llama 3.3",
      "DuckDB",
      "FastAPI",
      "React"
    ],
    "links": [
      {
        "label": "github",
        "href": "https://github.com/silentlooop/payflow.ai"
      }
    ]
  },
  "metrics": [
    {
      "value": "250K",
      "label": "rows"
    },
    {
      "value": "<500ms",
      "label": "query latency"
    }
  ],
  "sections": [
    {
      "heading": "NL-to-SQL",
      "body": "Built an NL-to-SQL pipeline using Llama 3.3 with 17 rule-based prompt constraints for SQL generation.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Query Engine",
      "body": "Integrated DuckDB to run queries on a 250K-row UPI dataset with sub-500ms query latency.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Routing",
      "body": "Engineered a hybrid routing and analytics engine combining keyword heuristics, LLM fallback and 8 weighted business hypotheses to reduce LLM calls while generating confidence-scored insights.",
      "layout": "full",
      "media": []
    }
  ],
  "nextProject": "btsp"
};
