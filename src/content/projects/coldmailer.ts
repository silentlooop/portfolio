import type { ProjectContent } from "./types";

export const coldmailer: ProjectContent = {
  "slug": "coldmailer",
  "title": "coldmailer",
  "category": "Automation",
  "description": "Sends cold emails, follows up twice and stops when someone replies.",
  "intro": "Sends cold emails from an IIT Bombay account, follows up twice if nobody replies, and tracks every contact in a Google Sheet.",
  "cover": {
    "type": "image",
    "src": "/projects/covers/coldmailer.webp",
    "width": 2400,
    "height": 1350
  },
  "hero": {
    "type": "image",
    "src": "/projects/covers/coldmailer.webp",
    "width": 2400,
    "height": 1350
  },
  "meta": {
    "role": "Developer",
    "timeline": "Dec 2026",
    "team": [
      "Self project"
    ],
    "stack": [
      "Python",
      "Google Sheets API",
      "SMTP / IMAP",
      "Next.js"
    ],
    "links": [
      {
        "label": "live demo",
        "href": "https://coldmailer-flame.vercel.app"
      },
      {
        "label": "github",
        "href": "https://github.com/silentlooop/coldmailer"
      }
    ]
  },
  "sections": [
    {
      "heading": "Sequencing",
      "body": "A Python bot sends each contact an email from a per-company template, then up to two follow-ups. Once someone replies, it stops emailing them.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Safety",
      "body": "A daily cap, a weekday sending window, test and dry-run modes and a local state file guard against over-sending and duplicates.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Dashboard",
      "body": "A web dashboard shows contacts and replies, adds contacts, sends what is due and switches between test and working mode. The public demo runs on sample data.",
      "layout": "full",
      "media": []
    }
  ],
  "nextProject": "payflow"
};
