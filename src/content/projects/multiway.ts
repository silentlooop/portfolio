import type { ProjectContent } from "./types";

export const multiway: ProjectContent = {
  "slug": "multiway",
  "title": "multiway",
  "category": "Chemometrics",
  "description": "Multi-way PCA and PLS for tensor data, written from scratch in NumPy.",
  "intro": "An implementation of multi-way PCA and PLS from Wold et al. (1987), which model data with three or more dimensions, such as samples × wavelengths × time, using the NIPALS algorithm.",
  "cover": {
    "type": "image",
    "src": "/projects/multiway/cover.webp",
    "width": 2400,
    "height": 1350
  },
  "hero": {
    "type": "image",
    "src": "/projects/multiway/hero.webp",
    "width": 2520,
    "height": 1080
  },
  "meta": {
    "role": "Developer",
    "timeline": "Apr – Jul 2026",
    "team": [
      "Self project"
    ],
    "stack": [
      "Python",
      "NumPy",
      "SciPy"
    ],
    "links": [
      {
        "label": "github",
        "href": "https://github.com/silentlooop/multiway_pc-pls_analysis"
      }
    ]
  },
  "metrics": [
    {
      "value": "18",
      "label": "unit tests passing"
    }
  ],
  "sections": [
    {
      "heading": "Method",
      "body": "Extracts one component at a time as a score vector and a loading array, then subtracts it from the data and repeats. PLS does the same while linking the data to a set of responses.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Implementation",
      "body": "Built on NumPy tensor products, so the same code handles arrays with any number of dimensions, with optional centering and scaling.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Validation",
      "body": "Checked against the paper's small numerical example and applied to synthetic HPLC-UV data for mixtures of anthracene and phenanthrene.",
      "layout": "full",
      "media": []
    }
  ],
  "nextProject": "btsp"
};
