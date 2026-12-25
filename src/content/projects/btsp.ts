import type { ProjectContent } from "./types";

export const btsp: ProjectContent = {
  "slug": "btsp",
  "title": "btsp",
  "category": "Medical Imaging",
  "description": "Deep learning segmentation of brain tumors in MRI scans.",
  "intro": "Deep learning-based semantic segmentation of brain MRI images for accurate tumor localization and delineation.",
  "cover": {
    "type": "image",
    "src": "/btsp.webp",
    "width": 1920,
    "height": 1080
  },
  "hero": {
    "type": "image",
    "src": "/btsp.webp",
    "width": 1920,
    "height": 1080
  },
  "meta": {
    "role": "ML Engineer",
    "timeline": "Feb – Mar 2026",
    "team": [
      "Self project"
    ],
    "stack": [
      "PyTorch",
      "U-Net",
      "scikit-learn"
    ],
    "links": [
      {
        "label": "github",
        "href": "https://github.com/silentlooop/Brain_Tumor_Segmentation_BCP"
      }
    ]
  },
  "metrics": [
    {
      "value": "0.97",
      "label": "f1 score"
    }
  ],
  "sections": [
    {
      "heading": "Model",
      "body": "Built a U-Net model to classify brain tumor presence in MRI scans using PyTorch and scikit-learn.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Preprocessing",
      "body": "Applied normalization and noise reduction to improve data quality.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Results",
      "body": "Achieved a 0.97 F1-score, validated with cross-validation and ROC curve analysis.",
      "layout": "full",
      "media": []
    }
  ],
  "nextProject": "instigpt"
};
