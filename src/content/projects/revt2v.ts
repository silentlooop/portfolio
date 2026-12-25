import type { ProjectContent } from "./types";

export const revt2v: ProjectContent = {
  "slug": "revt2v",
  "title": "revT2V",
  "category": "Diffusion Research",
  "description": "Distilling video diffusion models for reverse-time video generation.",
  "intro": "Can a frozen text-to-video diffusion model generate the same scene running backwards in time? A study of where the arrow of time lives in the model, and how to distill it into a small LoRA student.",
  "cover": {
    "type": "image",
    "src": "/projects/covers/revt2v.webp",
    "width": 2400,
    "height": 1350
  },
  "hero": {
    "type": "image",
    "src": "/projects/covers/revt2v.webp",
    "width": 2400,
    "height": 1350
  },
  "meta": {
    "role": "Researcher",
    "timeline": "Sep – Nov 2026",
    "team": [
      "IE 643 course project, IIT Bombay"
    ],
    "stack": [
      "PyTorch",
      "Diffusers",
      "PEFT / LoRA",
      "FastAPI",
      "React"
    ],
    "links": [
      {
        "label": "github",
        "href": "https://github.com/silentlooop/revT2V"
      }
    ]
  },
  "metrics": [
    {
      "value": "0.951",
      "label": "conv mirror flow cosine"
    },
    {
      "value": "93.6",
      "label": "conv mirror FVD"
    },
    {
      "value": "27.5",
      "label": "conv mirror CLIP"
    }
  ],
  "sections": [
    {
      "heading": "Finding",
      "body": "In this U-Net the arrow of time lives in the temporal convolutions, not in temporal attention. Flipping every temporal conv kernel in time gives a training-free mirror of the teacher, used as the reference.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Method",
      "body": "A frozen ModelScope text-to-video teacher with a LoRA student on its temporal layers, compared across four approaches: conv mirror, conv LoRA, attention injection and attention rotation.",
      "layout": "full",
      "media": []
    },
    {
      "heading": "Status",
      "body": "Conv mirror, a training-free flip of the temporal convolution kernels, beat all other methods.",
      "layout": "full",
      "media": []
    }
  ],
  "nextProject": "rizzume"
};
