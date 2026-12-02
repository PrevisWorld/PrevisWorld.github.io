window.P2V_BUNDLE = {
  "schema": "previsworld-flagship-v2",
  "updated": "2026-11-26",
  "paper_meta": {
    "title": "PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization",
    "short_title": "PrevisWorld",
    "authors_status": "Author list and affiliations to be confirmed (Working manuscript · November 2026)",
    "pdf_href": "",
    "stats": [
      {
        "value": "205",
        "label": "Independent Creative Tasks",
        "sub": "105 T2C · 50 I2C · 50 V2C"
      },
      {
        "value": "615",
        "label": "3D Previs Specifications",
        "sub": "Paired L1 · L2 · L3 per task"
      },
      {
        "value": "8 × 6",
        "label": "Frontier Agents × Video Models",
        "sub": "Codex / Claude Code + 6 omni-ref generators"
      },
      {
        "value": "3 Stages",
        "label": "Evidence-Grounded Judging",
        "sub": "Checkpoints · Active V2V · Blind E2E"
      }
    ]
  },
  "previs": {
    "agents": [
      {
        "id": "gpt6",
        "name": "GPT-6 Astra",
        "harness": "Codex",
        "icon": "assets/icons/openai.png"
      },
      {
        "id": "opus55",
        "name": "Claude Opus 5.5",
        "harness": "Claude Code",
        "icon": "assets/icons/claude.png"
      },
      {
        "id": "gpt61sol",
        "name": "GPT-6.1 Sol",
        "harness": "Codex",
        "icon": "assets/icons/openai.png"
      },
      {
        "id": "gemini4argon",
        "name": "Gemini-4-Argon",
        "harness": "Claude Code",
        "icon": "assets/icons/gemini.png"
      },
      {
        "id": "kimi31",
        "name": "Kimi-K3.1-Pro",
        "harness": "Claude Code",
        "icon": "assets/icons/kimi.png"
      },
      {
        "id": "deepseekflash",
        "name": "DeepSeek-Flash",
        "harness": "Claude Code",
        "icon": "assets/icons/deepseek.png"
      },
      {
        "id": "qwen38max",
        "name": "Qwen3.8 Max",
        "harness": "Claude Code",
        "icon": "assets/icons/qwen.png"
      },
      {
        "id": "glm53flash",
        "name": "GLM-5.3-Flash",
        "harness": "Claude Code",
        "icon": "assets/icons/zai.png"
      }
    ],
    "level_names": {
      "l1": "Blockout",
      "l2": "Structured",
      "l3": "Detailed"
    },
    "statistics": [
      {
        "modality": "T2C",
        "tasks": 105,
        "variants": 315
      },
      {
        "modality": "I2C",
        "tasks": 50,
        "variants": 150
      },
      {
        "modality": "V2C",
        "tasks": 50,
        "variants": 150
      }
    ],
    "default_case": "opera",
    "cases": [
      {
        "id": "roadster",
        "base_id": "youtube_v64sFPKGXfQ_i2v",
        "modality": "I2C",
        "title": "A turntable, one car",
        "short_title": "Car showcase",
        "category": "Product & motion",
        "brief": "Show one black convertible rotating on a circular showroom turntable. Keep the camera fixed as the car turns from a rear three-quarter view toward a side view.",
        "tags": [
          "Fixed camera",
          "Rotation",
          "Object identity"
        ],
        "levels": [
          "Overall vehicle volume, support, and orientation.",
          "Main body, roof, wheels, and recognizable components.",
          "Body curvature, panel boundaries, wheels, and background relief."
        ],
        "focus": "Follow the same rotation while comparing how much of the vehicle and showroom is represented.",
        "videos": {
          "gpt6": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/gpt6-l1.mp4",
              "poster": "assets/media/roadster/gpt6-l1.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 80.0,
                "rubrics_passed": 4,
                "rubrics_total": 5,
                "cp_rate": 85.7,
                "cp_total": 7
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/gpt6-l2.mp4",
              "poster": "assets/media/roadster/gpt6-l2.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 3,
                "rubrics_total": 3,
                "cp_rate": 100.0,
                "cp_total": 6
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/gpt6-l3.mp4",
              "poster": "assets/media/roadster/gpt6-l3.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 50.0,
                "rubrics_passed": 6,
                "rubrics_total": 12,
                "cp_rate": 62.5,
                "cp_total": 24
              }
            }
          },
          "opus55": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/opus55-l1.mp4",
              "poster": "assets/media/roadster/opus55-l1.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 5,
                "rubrics_total": 5,
                "cp_rate": 100.0,
                "cp_total": 7
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/opus55-l2.mp4",
              "poster": "assets/media/roadster/opus55-l2.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 3,
                "rubrics_total": 3,
                "cp_rate": 100.0,
                "cp_total": 6
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/opus55-l3.mp4",
              "poster": "assets/media/roadster/opus55-l3.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 33.3,
                "rubrics_passed": 4,
                "rubrics_total": 12,
                "cp_rate": 54.2,
                "cp_total": 24
              }
            }
          },
          "gpt61sol": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/gpt61sol-l1.mp4",
              "poster": "assets/media/roadster/gpt61sol-l1.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 5,
                "rubrics_total": 5,
                "cp_rate": 100.0,
                "cp_total": 7
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/gpt61sol-l2.mp4",
              "poster": "assets/media/roadster/gpt61sol-l2.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 3,
                "rubrics_total": 3,
                "cp_rate": 100.0,
                "cp_total": 6
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/gpt61sol-l3.mp4",
              "poster": "assets/media/roadster/gpt61sol-l3.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 41.7,
                "rubrics_passed": 5,
                "rubrics_total": 12,
                "cp_rate": 58.3,
                "cp_total": 24
              }
            }
          },
          "gemini4argon": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/gemini4argon-l1.mp4",
              "poster": "assets/media/roadster/gemini4argon-l1.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 5,
                "rubrics_total": 5,
                "cp_rate": 100.0,
                "cp_total": 7
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/gemini4argon-l2.mp4",
              "poster": "assets/media/roadster/gemini4argon-l2.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 3,
                "rubrics_total": 3,
                "cp_rate": 100.0,
                "cp_total": 6
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/gemini4argon-l3.mp4",
              "poster": "assets/media/roadster/gemini4argon-l3.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 25.0,
                "rubrics_passed": 3,
                "rubrics_total": 12,
                "cp_rate": 33.3,
                "cp_total": 24
              }
            }
          },
          "kimi31": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/kimi31-l1.mp4",
              "poster": "assets/media/roadster/kimi31-l1.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 80.0,
                "rubrics_passed": 4,
                "rubrics_total": 5,
                "cp_rate": 85.7,
                "cp_total": 7
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/kimi31-l2.mp4",
              "poster": "assets/media/roadster/kimi31-l2.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 3,
                "rubrics_total": 3,
                "cp_rate": 100.0,
                "cp_total": 6
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/kimi31-l3.mp4",
              "poster": "assets/media/roadster/kimi31-l3.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 41.7,
                "rubrics_passed": 5,
                "rubrics_total": 12,
                "cp_rate": 50.0,
                "cp_total": 24
              }
            }
          },
          "deepseekflash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/deepseekflash-l1.mp4",
              "poster": "assets/media/roadster/deepseekflash-l1.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 80.0,
                "rubrics_passed": 4,
                "rubrics_total": 5,
                "cp_rate": 85.7,
                "cp_total": 7
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/deepseekflash-l2.mp4",
              "poster": "assets/media/roadster/deepseekflash-l2.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 3,
                "cp_rate": 50.0,
                "cp_total": 6
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/deepseekflash-l3.mp4",
              "poster": "assets/media/roadster/deepseekflash-l3.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 16.7,
                "rubrics_passed": 2,
                "rubrics_total": 12,
                "cp_rate": 25.0,
                "cp_total": 24
              }
            }
          },
          "qwen38max": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/qwen38max-l1.mp4",
              "poster": "assets/media/roadster/qwen38max-l1.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 5,
                "rubrics_total": 5,
                "cp_rate": 100.0,
                "cp_total": 7
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/qwen38max-l2.mp4",
              "poster": "assets/media/roadster/qwen38max-l2.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 3,
                "rubrics_total": 3,
                "cp_rate": 100.0,
                "cp_total": 6
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/qwen38max-l3.mp4",
              "poster": "assets/media/roadster/qwen38max-l3.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 25.0,
                "rubrics_passed": 3,
                "rubrics_total": 12,
                "cp_rate": 37.5,
                "cp_total": 24
              }
            }
          },
          "glm53flash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/glm53flash-l1.mp4",
              "poster": "assets/media/roadster/glm53flash-l1.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 60.0,
                "rubrics_passed": 3,
                "rubrics_total": 5,
                "cp_rate": 71.4,
                "cp_total": 7
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/glm53flash-l2.mp4",
              "poster": "assets/media/roadster/glm53flash-l2.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 3,
                "cp_rate": 16.7,
                "cp_total": 6
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/roadster/glm53flash-l3.mp4",
              "poster": "assets/media/roadster/glm53flash-l3.webp",
              "duration": 17.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 16.7,
                "rubrics_passed": 2,
                "rubrics_total": 12,
                "cp_rate": 16.7,
                "cp_total": 24
              }
            }
          }
        },
        "rubric_record_id": "youtube_v64sFPKGXfQ_i2v_L3_en",
        "checkpoints": [
          {
            "id": "CP01",
            "title": "Initial rear-three-quarter vehicle composition",
            "criterion": "At time zero, show the complete car rear-three-quarter, rear left and nearer and front right and receding. Expose the long near-side door, rear-fender fuel-door seam and both near-side rims. The car occupies approximately seventy percent of frame width; its roof is slightly above mid-height, with underside and tires in the lower half.",
            "time_scope": "Time zero."
          },
          {
            "id": "CP03",
            "title": "Continuous longitudinal side-body profile",
            "criterion": "Retain a long low hood with continuous curvature descending gently toward the nose, an inclined windshield, and a shoulder line continuing from front fender through the handle region to the rear fender. Keep the upper front-fender crown above the front tire coherent with the initial reference's low front profile. Low outward-projecting skirts run beneath the doors without exaggerated wings or fine texture. The opposite side continues the same body with corresponding arches and shoulder surfaces.",
            "time_scope": "Throughout the shot wherever the relevant profile is exposed, including exposed hood surfaces during 7–17 seconds."
          }
        ],
        "delivery_note": "Illustrative agent deliveries. The level-specific task defines permitted simplifications; no per-case scores are assigned to these displayed deliveries.",
        "references": [
          {
            "type": "image",
            "src": "assets/media/roadster/reference-1.webp",
            "alt": "Input image 1 for A turntable, one car"
          }
        ],
        "reference_media": {
          "kind": "image",
          "src": "assets/media/roadster/reference-1.webp",
          "caption": "Reference image @ t = 0.0 s"
        },
        "benchmark_meta": {
          "rubric_count": 0,
          "checkpoint_count": 0,
          "sample_checkpoints": []
        }
      },
      {
        "id": "archway",
        "base_id": "youtube_TcprcAiTdjg_i2v",
        "modality": "I2C",
        "title": "Through the courtyard",
        "short_title": "Courtyard reveal",
        "category": "Camera & interaction",
        "brief": "Reveal a courtyard residence as a person opens an upper door and descends the stairs carrying luggage. Preserve the architecture, occlusion, and continuous camera movement described in the brief.",
        "tags": [
          "Camera reveal",
          "Stair descent",
          "Occlusion"
        ],
        "levels": [
          "Architectural masses, passable spaces, and moving proxies.",
          "Stairs, openings, articulated figures, and carried objects.",
          "Architectural relief, body shapes, grips, and finer visible structure."
        ],
        "focus": "Watch the doorway, staircase, and foreground wall as the camera reveals the lower courtyard.",
        "videos": {
          "gpt6": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/gpt6-l1.mp4",
              "poster": "assets/media/archway/gpt6-l1.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 92.3,
                "rubrics_passed": 11,
                "rubrics_total": 12,
                "cp_rate": 95.2,
                "cp_total": 21
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/gpt6-l2.mp4",
              "poster": "assets/media/archway/gpt6-l2.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 33.3,
                "rubrics_passed": 4,
                "rubrics_total": 14,
                "cp_rate": 68.2,
                "cp_total": 44
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/gpt6-l3.mp4",
              "poster": "assets/media/archway/gpt6-l3.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 40.9,
                "rubrics_passed": 8,
                "rubrics_total": 21,
                "cp_rate": 52.6,
                "cp_total": 38
              }
            }
          },
          "opus55": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/opus55-l1.mp4",
              "poster": "assets/media/archway/opus55-l1.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 76.9,
                "rubrics_passed": 10,
                "rubrics_total": 13,
                "cp_rate": 81.8,
                "cp_total": 22
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/opus55-l2.mp4",
              "poster": "assets/media/archway/opus55-l2.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 33.3,
                "rubrics_passed": 5,
                "rubrics_total": 15,
                "cp_rate": 71.7,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/opus55-l3.mp4",
              "poster": "assets/media/archway/opus55-l3.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 40.9,
                "rubrics_passed": 9,
                "rubrics_total": 22,
                "cp_rate": 56.4,
                "cp_total": 39
              }
            }
          },
          "gpt61sol": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/gpt61sol-l1.mp4",
              "poster": "assets/media/archway/gpt61sol-l1.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 84.6,
                "rubrics_passed": 10,
                "rubrics_total": 12,
                "cp_rate": 90.0,
                "cp_total": 20
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/gpt61sol-l2.mp4",
              "poster": "assets/media/archway/gpt61sol-l2.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 20.0,
                "rubrics_passed": 3,
                "rubrics_total": 15,
                "cp_rate": 60.9,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/gpt61sol-l3.mp4",
              "poster": "assets/media/archway/gpt61sol-l3.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 50.0,
                "rubrics_passed": 10,
                "rubrics_total": 21,
                "cp_rate": 65.8,
                "cp_total": 38
              }
            }
          },
          "gemini4argon": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/gemini4argon-l1.mp4",
              "poster": "assets/media/archway/gemini4argon-l1.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 61.5,
                "rubrics_passed": 8,
                "rubrics_total": 13,
                "cp_rate": 72.7,
                "cp_total": 22
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/gemini4argon-l2.mp4",
              "poster": "assets/media/archway/gemini4argon-l2.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 33.3,
                "rubrics_passed": 5,
                "rubrics_total": 15,
                "cp_rate": 68.9,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/gemini4argon-l3.mp4",
              "poster": "assets/media/archway/gemini4argon-l3.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 36.4,
                "rubrics_passed": 7,
                "rubrics_total": 21,
                "cp_rate": 47.4,
                "cp_total": 38
              }
            }
          },
          "kimi31": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/kimi31-l1.mp4",
              "poster": "assets/media/archway/kimi31-l1.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 69.2,
                "rubrics_passed": 8,
                "rubrics_total": 12,
                "cp_rate": 71.4,
                "cp_total": 21
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/kimi31-l2.mp4",
              "poster": "assets/media/archway/kimi31-l2.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 26.7,
                "rubrics_passed": 4,
                "rubrics_total": 15,
                "cp_rate": 57.8,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/kimi31-l3.mp4",
              "poster": "assets/media/archway/kimi31-l3.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 40.9,
                "rubrics_passed": 8,
                "rubrics_total": 21,
                "cp_rate": 45.9,
                "cp_total": 37
              }
            }
          },
          "deepseekflash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/deepseekflash-l1.mp4",
              "poster": "assets/media/archway/deepseekflash-l1.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 66.7,
                "rubrics_passed": 7,
                "rubrics_total": 11,
                "cp_rate": 80.0,
                "cp_total": 20
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/deepseekflash-l2.mp4",
              "poster": "assets/media/archway/deepseekflash-l2.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 20.0,
                "rubrics_passed": 2,
                "rubrics_total": 14,
                "cp_rate": 68.2,
                "cp_total": 44
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/deepseekflash-l3.mp4",
              "poster": "assets/media/archway/deepseekflash-l3.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 40.9,
                "rubrics_passed": 9,
                "rubrics_total": 22,
                "cp_rate": 59.0,
                "cp_total": 39
              }
            }
          },
          "qwen38max": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/qwen38max-l1.mp4",
              "poster": "assets/media/archway/qwen38max-l1.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 61.5,
                "rubrics_passed": 8,
                "rubrics_total": 13,
                "cp_rate": 77.3,
                "cp_total": 22
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/qwen38max-l2.mp4",
              "poster": "assets/media/archway/qwen38max-l2.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 13.3,
                "rubrics_passed": 2,
                "rubrics_total": 15,
                "cp_rate": 57.8,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/qwen38max-l3.mp4",
              "poster": "assets/media/archway/qwen38max-l3.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 18.2,
                "rubrics_passed": 4,
                "rubrics_total": 22,
                "cp_rate": 30.8,
                "cp_total": 39
              }
            }
          },
          "glm53flash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/glm53flash-l1.mp4",
              "poster": "assets/media/archway/glm53flash-l1.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 53.8,
                "rubrics_passed": 7,
                "rubrics_total": 13,
                "cp_rate": 54.5,
                "cp_total": 22
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/glm53flash-l2.mp4",
              "poster": "assets/media/archway/glm53flash-l2.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 13.3,
                "rubrics_passed": 2,
                "rubrics_total": 15,
                "cp_rate": 30.4,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/archway/glm53flash-l3.mp4",
              "poster": "assets/media/archway/glm53flash-l3.webp",
              "duration": 15.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 4.5,
                "rubrics_passed": 1,
                "rubrics_total": 22,
                "cp_rate": 13.2,
                "cp_total": 38
              }
            }
          }
        },
        "rubric_record_id": "youtube_TcprcAiTdjg_i2v_L3_en",
        "checkpoints": [
          {
            "id": "CP01",
            "title": "Empty opening composition and foreground-wall concealment",
            "criterion": "Begin with an empty, wide, slightly upward view of the upper architecture, with the upper door closed. Preserve the dominant tall solid left foreground wall, narrow staircase, recessed doorway at the stair top, and three tall narrow windows above the middle-right cornice, including relative window scale, spacing and cornice height. The foreground wall conceals the staircase's outer side and part of the doorway, with only a very narrow bright strip of open space near its top.",
            "time_scope": "Opening composition and initial architectural state"
          },
          {
            "id": "CP08",
            "title": "Arch positions relative to the parapet",
            "criterion": "Keep the left arch partly concealed by the staircase parapet and the right arch in the middle-right background.",
            "time_scope": "Lower openings when visible"
          }
        ],
        "delivery_note": "Illustrative agent deliveries. The level-specific task defines permitted simplifications; no per-case scores are assigned to these displayed deliveries.",
        "references": [
          {
            "type": "image",
            "src": "assets/media/archway/reference-1.webp",
            "alt": "Input image 1 for Through the courtyard"
          }
        ],
        "reference_media": {
          "kind": "image",
          "src": "assets/media/archway/reference-1.webp",
          "caption": "Reference courtyard image @ t = 0.0 s"
        },
        "benchmark_meta": {
          "rubric_count": 0,
          "checkpoint_count": 0,
          "sample_checkpoints": []
        }
      },
      {
        "id": "highbar",
        "base_id": "i2c_47f997acf5081f5ada80",
        "modality": "I2C",
        "title": "Swing, release, and catch",
        "short_title": "High-bar acrobatics",
        "category": "Articulation & contact",
        "brief": "Follow an athlete through turnovers, large swings, airborne releases, and catches on the same high bar, ending in a straight-arm horizontal hold. Preserve the continuous camera movement, body coordination, and timed hand contact.",
        "tags": [
          "Airborne turns",
          "Release and regrasp",
          "Hand-supported balance"
        ],
        "levels": [
          "Venue layout, upright body proxy, and overall route; grips and body rotations remain unobservable.",
          "Articulated limbs, simplified hands, swings, turnovers, and support poses.",
          "Anatomical contours, palms and fingers, pose-responsive clothing, and detailed venue geometry."
        ],
        "focus": "Watch the opening turnover, then follow the hands through each release and catch. Compare body coordination and bar clearance before the final hand-supported hold; the Blockout profile cannot show detailed grips or rotations.",
        "videos": {
          "gpt6": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/gpt6-l1.mp4",
              "poster": "assets/media/highbar/gpt6-l1.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 50.0,
                "rubrics_passed": 7,
                "rubrics_total": 14,
                "cp_rate": 66.7,
                "cp_total": 27
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/gpt6-l2.mp4",
              "poster": "assets/media/highbar/gpt6-l2.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 76.2,
                "rubrics_passed": 15,
                "rubrics_total": 20,
                "cp_rate": 88.5,
                "cp_total": 52
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/gpt6-l3.mp4",
              "poster": "assets/media/highbar/gpt6-l3.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 27.3,
                "rubrics_passed": 3,
                "rubrics_total": 11,
                "cp_rate": 60.9,
                "cp_total": 23
              }
            }
          },
          "opus55": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/opus55-l1.mp4",
              "poster": "assets/media/highbar/opus55-l1.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 78.6,
                "rubrics_passed": 11,
                "rubrics_total": 14,
                "cp_rate": 88.9,
                "cp_total": 27
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/opus55-l2.mp4",
              "poster": "assets/media/highbar/opus55-l2.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 70.0,
                "rubrics_passed": 14,
                "rubrics_total": 20,
                "cp_rate": 78.8,
                "cp_total": 52
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/opus55-l3.mp4",
              "poster": "assets/media/highbar/opus55-l3.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 45.5,
                "rubrics_passed": 5,
                "rubrics_total": 11,
                "cp_rate": 70.8,
                "cp_total": 24
              }
            }
          },
          "gpt61sol": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/gpt61sol-l1.mp4",
              "poster": "assets/media/highbar/gpt61sol-l1.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 50.0,
                "rubrics_passed": 6,
                "rubrics_total": 13,
                "cp_rate": 61.5,
                "cp_total": 26
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/gpt61sol-l2.mp4",
              "poster": "assets/media/highbar/gpt61sol-l2.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 71.4,
                "rubrics_passed": 15,
                "rubrics_total": 21,
                "cp_rate": 81.1,
                "cp_total": 53
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/gpt61sol-l3.mp4",
              "poster": "assets/media/highbar/gpt61sol-l3.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 27.3,
                "rubrics_passed": 2,
                "rubrics_total": 10,
                "cp_rate": 47.8,
                "cp_total": 23
              }
            }
          },
          "gemini4argon": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/gemini4argon-l1.mp4",
              "poster": "assets/media/highbar/gemini4argon-l1.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 57.1,
                "rubrics_passed": 8,
                "rubrics_total": 14,
                "cp_rate": 59.3,
                "cp_total": 27
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/gemini4argon-l2.mp4",
              "poster": "assets/media/highbar/gemini4argon-l2.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 66.7,
                "rubrics_passed": 14,
                "rubrics_total": 21,
                "cp_rate": 78.8,
                "cp_total": 52
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/gemini4argon-l3.mp4",
              "poster": "assets/media/highbar/gemini4argon-l3.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 27.3,
                "rubrics_passed": 3,
                "rubrics_total": 11,
                "cp_rate": 50.0,
                "cp_total": 24
              }
            }
          },
          "kimi31": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/kimi31-l1.mp4",
              "poster": "assets/media/highbar/kimi31-l1.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 50.0,
                "rubrics_passed": 7,
                "rubrics_total": 14,
                "cp_rate": 63.0,
                "cp_total": 27
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/kimi31-l2.mp4",
              "poster": "assets/media/highbar/kimi31-l2.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 71.4,
                "rubrics_passed": 15,
                "rubrics_total": 21,
                "cp_rate": 78.8,
                "cp_total": 52
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/kimi31-l3.mp4",
              "poster": "assets/media/highbar/kimi31-l3.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 9.1,
                "rubrics_passed": 1,
                "rubrics_total": 11,
                "cp_rate": 20.8,
                "cp_total": 24
              }
            }
          },
          "deepseekflash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/deepseekflash-l1.mp4",
              "poster": "assets/media/highbar/deepseekflash-l1.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 28.6,
                "rubrics_passed": 4,
                "rubrics_total": 14,
                "cp_rate": 37.0,
                "cp_total": 27
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/deepseekflash-l2.mp4",
              "poster": "assets/media/highbar/deepseekflash-l2.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 47.6,
                "rubrics_passed": 10,
                "rubrics_total": 21,
                "cp_rate": 60.8,
                "cp_total": 51
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/deepseekflash-l3.mp4",
              "poster": "assets/media/highbar/deepseekflash-l3.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 36.4,
                "rubrics_passed": 4,
                "rubrics_total": 11,
                "cp_rate": 45.8,
                "cp_total": 24
              }
            }
          },
          "qwen38max": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/qwen38max-l1.mp4",
              "poster": "assets/media/highbar/qwen38max-l1.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 28.6,
                "rubrics_passed": 4,
                "rubrics_total": 14,
                "cp_rate": 37.0,
                "cp_total": 27
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/qwen38max-l2.mp4",
              "poster": "assets/media/highbar/qwen38max-l2.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 28.6,
                "rubrics_passed": 6,
                "rubrics_total": 21,
                "cp_rate": 34.6,
                "cp_total": 52
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/qwen38max-l3.mp4",
              "poster": "assets/media/highbar/qwen38max-l3.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 9.1,
                "rubrics_passed": 1,
                "rubrics_total": 11,
                "cp_rate": 25.0,
                "cp_total": 24
              }
            }
          },
          "glm53flash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/glm53flash-l1.mp4",
              "poster": "assets/media/highbar/glm53flash-l1.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 14.3,
                "rubrics_passed": 2,
                "rubrics_total": 14,
                "cp_rate": 22.2,
                "cp_total": 27
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/glm53flash-l2.mp4",
              "poster": "assets/media/highbar/glm53flash-l2.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 33.3,
                "rubrics_passed": 7,
                "rubrics_total": 21,
                "cp_rate": 50.9,
                "cp_total": 53
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/highbar/glm53flash-l3.mp4",
              "poster": "assets/media/highbar/glm53flash-l3.webp",
              "duration": 22.7,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 11,
                "cp_rate": 29.2,
                "cp_total": 24
              }
            }
          }
        },
        "rubric_record_id": "i2c_47f997acf5081f5ada80_L3_en",
        "checkpoints": [
          {
            "id": "CP21",
            "title": "Athlete anatomical and hair form",
            "criterion": "Keep one lean male athlete with natural head/body and limb proportions, defined shoulder and arm contours, and recognizable joint and foot shapes. Give him very short hair at the sides and a longer short swept-back top summarized by solid top and rear clumps, without individual strands.",
            "time_scope": "Entire video."
          },
          {
            "id": "CP22",
            "title": "Pose-responsive major shirt folds",
            "criterion": "Make major shirt folds respond coherently to hanging, inversion, and airborne motion rather than remaining rigid or deforming independently of the body.",
            "time_scope": "Across applicable hanging, inverted, and airborne poses."
          },
          {
            "id": "U6_11",
            "title": "Load-bearing grasp and first-turnover continuity",
            "criterion": "At intended grasps, the hands bear the hanging load or downward support force on the same front horizontal bar, rather than merely occupying positions at the rod. Maintain both load-bearing grasps continuously throughout the first inversion and tucked turnover at 1.001–3.004 seconds. Assess continuity from time-ordered contact and body-motion evidence; separated favorable poses or an unseen interval do not prove uninterrupted grasp.",
            "time_scope": "All intended grasps; continuous two-hand grasp during 1.001–3.004 seconds."
          },
          {
            "id": "C41_07",
            "title": "First large-swing airborne release and recovery",
            "criterion": "During the first large-swing turn, visibly release the hands, briefly rotate airborne without a grasp, and reach back to regrasp the same front bar. Finish the stage in a swinging hang with both arms extended overhead; do not keep both hands fixed to the bar throughout the turn.",
            "time_scope": "3.672–5.675 seconds."
          }
        ],
        "delivery_note": "Illustrative agent deliveries. The level-specific task defines permitted simplifications; no per-case scores are assigned to these displayed deliveries.",
        "references": [
          {
            "type": "image",
            "src": "assets/media/highbar/reference-1.webp",
            "alt": "Input image 1 for Swing, release, and catch"
          }
        ],
        "reference_media": {
          "kind": "image",
          "src": "assets/media/highbar/reference-1.webp",
          "caption": "Reference gymnast anchor image"
        },
        "benchmark_meta": {
          "rubric_count": 0,
          "checkpoint_count": 0,
          "sample_checkpoints": []
        }
      },
      {
        "id": "opera",
        "base_id": "human-case024_t2c",
        "modality": "T2C",
        "title": "Two performers, one choreography",
        "short_title": "Opera choreography",
        "category": "Articulation & cloth",
        "brief": "Stage a coordinated opera routine: one performer wields twin sabers, the other a spear. Preserve the timed raises, jumps, landings, turns, and weapon grips, with costumes and flexible details specified by the level.",
        "tags": [
          "Two-person choreography",
          "Weapon grips",
          "Cloth follow-through"
        ],
        "levels": [
          "Blockout performer volumes, weapon paths, and stage placement.",
          "Articulated neutral mannequins, joint motion, and simplified weapons.",
          "Layered robes, headdresses, long flexible plumes, sleeves, and weapon detail."
        ],
        "focus": "Compare the L2 mannequins with the L3 costumes and plumes, then follow the grips, landings, and delayed cloth motion through the routine.",
        "videos": {
          "gpt6": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/gpt6-l1.mp4",
              "poster": "assets/media/opera/gpt6-l1.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 13,
                "rubrics_total": 13,
                "cp_rate": 100.0,
                "cp_total": 26
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/gpt6-l2.mp4",
              "poster": "assets/media/opera/gpt6-l2.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 17,
                "rubrics_total": 17,
                "cp_rate": 100.0,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/gpt6-l3.mp4",
              "poster": "assets/media/opera/gpt6-l3.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 75.0,
                "rubrics_passed": 15,
                "rubrics_total": 20,
                "cp_rate": 88.2,
                "cp_total": 51
              }
            }
          },
          "opus55": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/opus55-l1.mp4",
              "poster": "assets/media/opera/opus55-l1.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 92.3,
                "rubrics_passed": 12,
                "rubrics_total": 13,
                "cp_rate": 96.2,
                "cp_total": 26
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/opus55-l2.mp4",
              "poster": "assets/media/opera/opus55-l2.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 88.2,
                "rubrics_passed": 15,
                "rubrics_total": 17,
                "cp_rate": 95.3,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/opus55-l3.mp4",
              "poster": "assets/media/opera/opus55-l3.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 80.0,
                "rubrics_passed": 16,
                "rubrics_total": 20,
                "cp_rate": 88.2,
                "cp_total": 51
              }
            }
          },
          "gpt61sol": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/gpt61sol-l1.mp4",
              "poster": "assets/media/opera/gpt61sol-l1.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 92.3,
                "rubrics_passed": 12,
                "rubrics_total": 13,
                "cp_rate": 96.2,
                "cp_total": 26
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/gpt61sol-l2.mp4",
              "poster": "assets/media/opera/gpt61sol-l2.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 17,
                "rubrics_total": 17,
                "cp_rate": 100.0,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/gpt61sol-l3.mp4",
              "poster": "assets/media/opera/gpt61sol-l3.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 70.0,
                "rubrics_passed": 14,
                "rubrics_total": 20,
                "cp_rate": 84.3,
                "cp_total": 51
              }
            }
          },
          "gemini4argon": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/gemini4argon-l1.mp4",
              "poster": "assets/media/opera/gemini4argon-l1.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 92.3,
                "rubrics_passed": 12,
                "rubrics_total": 13,
                "cp_rate": 96.2,
                "cp_total": 26
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/gemini4argon-l2.mp4",
              "poster": "assets/media/opera/gemini4argon-l2.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 52.9,
                "rubrics_passed": 9,
                "rubrics_total": 17,
                "cp_rate": 53.5,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/gemini4argon-l3.mp4",
              "poster": "assets/media/opera/gemini4argon-l3.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 50.0,
                "rubrics_passed": 10,
                "rubrics_total": 20,
                "cp_rate": 72.5,
                "cp_total": 51
              }
            }
          },
          "kimi31": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/kimi31-l1.mp4",
              "poster": "assets/media/opera/kimi31-l1.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 84.6,
                "rubrics_passed": 11,
                "rubrics_total": 13,
                "cp_rate": 92.3,
                "cp_total": 26
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/kimi31-l2.mp4",
              "poster": "assets/media/opera/kimi31-l2.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 64.7,
                "rubrics_passed": 11,
                "rubrics_total": 17,
                "cp_rate": 83.7,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/kimi31-l3.mp4",
              "poster": "assets/media/opera/kimi31-l3.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 50.0,
                "rubrics_passed": 10,
                "rubrics_total": 20,
                "cp_rate": 66.7,
                "cp_total": 51
              }
            }
          },
          "deepseekflash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/deepseekflash-l1.mp4",
              "poster": "assets/media/opera/deepseekflash-l1.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 76.9,
                "rubrics_passed": 10,
                "rubrics_total": 13,
                "cp_rate": 88.5,
                "cp_total": 26
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/deepseekflash-l2.mp4",
              "poster": "assets/media/opera/deepseekflash-l2.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 52.9,
                "rubrics_passed": 9,
                "rubrics_total": 17,
                "cp_rate": 58.1,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/deepseekflash-l3.mp4",
              "poster": "assets/media/opera/deepseekflash-l3.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 25.0,
                "rubrics_passed": 5,
                "rubrics_total": 20,
                "cp_rate": 37.3,
                "cp_total": 51
              }
            }
          },
          "qwen38max": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/qwen38max-l1.mp4",
              "poster": "assets/media/opera/qwen38max-l1.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 76.9,
                "rubrics_passed": 10,
                "rubrics_total": 13,
                "cp_rate": 88.5,
                "cp_total": 26
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/qwen38max-l2.mp4",
              "poster": "assets/media/opera/qwen38max-l2.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 29.4,
                "rubrics_passed": 5,
                "rubrics_total": 17,
                "cp_rate": 48.8,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/qwen38max-l3.mp4",
              "poster": "assets/media/opera/qwen38max-l3.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 55.0,
                "rubrics_passed": 11,
                "rubrics_total": 20,
                "cp_rate": 68.6,
                "cp_total": 51
              }
            }
          },
          "glm53flash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/glm53flash-l1.mp4",
              "poster": "assets/media/opera/glm53flash-l1.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 46.2,
                "rubrics_passed": 6,
                "rubrics_total": 13,
                "cp_rate": 57.7,
                "cp_total": 26
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/glm53flash-l2.mp4",
              "poster": "assets/media/opera/glm53flash-l2.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 17.6,
                "rubrics_passed": 3,
                "rubrics_total": 17,
                "cp_rate": 46.5,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/opera/glm53flash-l3.mp4",
              "poster": "assets/media/opera/glm53flash-l3.webp",
              "duration": 14.958333,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 30.0,
                "rubrics_passed": 6,
                "rubrics_total": 20,
                "cp_rate": 56.9,
                "cp_total": 51
              }
            }
          }
        },
        "rubric_record_id": "human-case024_t2c_L3_en",
        "checkpoints": [
          {
            "id": "CP02",
            "title": "Red saber performer’s flexible plumes",
            "criterion": "Through head/body motion and recovery, the red double-saber performer’s plume roots follow the head while the free lengths form changing large loops and trail or rebound.",
            "time_scope": "All prescribed plume head/body-motion and recovery phases across 0–14.967 s; root following, changing large loops and trailing or rebound remain dynamic requirements. Free tail ends may leave the frame as the query specifies; their unknown off-screen path receives only minimal continuity from adjacent states."
          },
          {
            "id": "CP05",
            "title": "Red saber performer’s layered garment",
            "criterion": "As the red double-saber performer’s long hem panels fold, open and close, their light piping, sky-blue lining and thin streamers remain distinguishable.",
            "time_scope": "All prescribed red long-panel folding, opening and closing across 0–14.967 s, including turns, jump landings and recovery; check the original piping, sky-blue lining and thin-streamer reveal requirements across those processes. The static fitted garment, sash and panel layout are checked in CP54’s fixed turn phase."
          },
          {
            "id": "CP07",
            "title": "White spear performer’s cloth follow-through",
            "criterion": "The white spear performer’s robe hems and loose red trousers move with turns, raised-leg retraction and body acceleration or deceleration, continuing or settling as the movement changes.",
            "time_scope": "All white-performer turns, raised-leg retractions and body acceleration/deceleration across 0–14.967 s; check the original hems/trouser continuation or settling at each prescribed motion change, preserving hem-hidden local detail completion."
          },
          {
            "id": "CP14",
            "title": "Red performer’s first complete jump and landing",
            "criterion": "The red double-saber performer gathers on the right leg with the left knee drawn first, then makes one complete two-foot airborne jump with the front-left leg bent and rear-right lower leg tucked and the sabers low near the chest. The left foot lands first, then the right, followed by body cushioning and recovery upward. During the first complete jump and landing around 2.500–4.433 s, the red double-saber performer’s red boots have round, slightly upturned toes and low flat black soles.",
            "time_scope": "First complete H01 jump/loading/landing/recovery 2.500–4.433 s: loading and left knee draw before last right push 3.267–3.300 s, airborne 3.333–3.567 s, left landing around 3.600 s then right 3.667–3.700 s, cushioning and rising recovery. Low sabers near chest share the flight window."
          }
        ],
        "delivery_note": "Illustrative deliveries from the supplied result bundle. T2C rollout queries differ from the current dataset revision; no per-case scores are assigned to these displayed deliveries.",
        "references": [],
        "reference_media": {
          "kind": "text",
          "caption": "Text-only specification (no visual reference supplied)"
        },
        "benchmark_meta": {
          "rubric_count": 0,
          "checkpoint_count": 0,
          "sample_checkpoints": []
        }
      },
      {
        "id": "avocado",
        "base_id": "zhouxin-case009_t2c",
        "modality": "T2C",
        "title": "A cut is an event",
        "short_title": "Robotic cutting",
        "category": "Causality & contact",
        "brief": "A robot cuts a standing avocado lengthwise. The blade makes contact, the cut opens progressively, a curved slice tilts and falls, and the tool withdraws while the main fruit stays supported.",
        "tags": [
          "Contact before effect",
          "Geometric opening",
          "Collision"
        ],
        "levels": [
          "Rigid robot and tool motion; deformable fruit is semantic-only in this delivery profile.",
          "Simplified fruit, robot components, and cutting stages.",
          "Detailed tool and fruit surfaces, opening geometry, and slice motion."
        ],
        "focus": "The Blockout delivery intentionally omits fruit geometry. Its tool motion cannot establish visible fruit contact or deformation.",
        "videos": {
          "gpt6": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/gpt6-l1.mp4",
              "poster": "assets/media/avocado/gpt6-l1.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 9,
                "rubrics_total": 9,
                "cp_rate": 100.0,
                "cp_total": 32
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/gpt6-l2.mp4",
              "poster": "assets/media/avocado/gpt6-l2.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 77.8,
                "rubrics_passed": 7,
                "rubrics_total": 9,
                "cp_rate": 95.3,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/gpt6-l3.mp4",
              "poster": "assets/media/avocado/gpt6-l3.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 54.5,
                "rubrics_passed": 6,
                "rubrics_total": 11,
                "cp_rate": 89.8,
                "cp_total": 49
              }
            }
          },
          "opus55": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/opus55-l1.mp4",
              "poster": "assets/media/avocado/opus55-l1.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 77.8,
                "rubrics_passed": 7,
                "rubrics_total": 9,
                "cp_rate": 93.8,
                "cp_total": 32
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/opus55-l2.mp4",
              "poster": "assets/media/avocado/opus55-l2.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 77.8,
                "rubrics_passed": 7,
                "rubrics_total": 9,
                "cp_rate": 88.4,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/opus55-l3.mp4",
              "poster": "assets/media/avocado/opus55-l3.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 63.6,
                "rubrics_passed": 7,
                "rubrics_total": 11,
                "cp_rate": 89.8,
                "cp_total": 49
              }
            }
          },
          "gpt61sol": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/gpt61sol-l1.mp4",
              "poster": "assets/media/avocado/gpt61sol-l1.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 9,
                "rubrics_total": 9,
                "cp_rate": 100.0,
                "cp_total": 32
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/gpt61sol-l2.mp4",
              "poster": "assets/media/avocado/gpt61sol-l2.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 77.8,
                "rubrics_passed": 7,
                "rubrics_total": 9,
                "cp_rate": 93.0,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/gpt61sol-l3.mp4",
              "poster": "assets/media/avocado/gpt61sol-l3.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 81.8,
                "rubrics_passed": 9,
                "rubrics_total": 11,
                "cp_rate": 95.9,
                "cp_total": 49
              }
            }
          },
          "gemini4argon": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/gemini4argon-l1.mp4",
              "poster": "assets/media/avocado/gemini4argon-l1.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 77.8,
                "rubrics_passed": 7,
                "rubrics_total": 9,
                "cp_rate": 93.8,
                "cp_total": 32
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/gemini4argon-l2.mp4",
              "poster": "assets/media/avocado/gemini4argon-l2.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 88.9,
                "rubrics_passed": 8,
                "rubrics_total": 9,
                "cp_rate": 97.7,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/gemini4argon-l3.mp4",
              "poster": "assets/media/avocado/gemini4argon-l3.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 90.9,
                "rubrics_passed": 10,
                "rubrics_total": 11,
                "cp_rate": 98.0,
                "cp_total": 49
              }
            }
          },
          "kimi31": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/kimi31-l1.mp4",
              "poster": "assets/media/avocado/kimi31-l1.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 100.0,
                "rubrics_passed": 9,
                "rubrics_total": 9,
                "cp_rate": 100.0,
                "cp_total": 32
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/kimi31-l2.mp4",
              "poster": "assets/media/avocado/kimi31-l2.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 66.7,
                "rubrics_passed": 6,
                "rubrics_total": 9,
                "cp_rate": 93.0,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/kimi31-l3.mp4",
              "poster": "assets/media/avocado/kimi31-l3.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 81.8,
                "rubrics_passed": 9,
                "rubrics_total": 11,
                "cp_rate": 93.9,
                "cp_total": 49
              }
            }
          },
          "deepseekflash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/deepseekflash-l1.mp4",
              "poster": "assets/media/avocado/deepseekflash-l1.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 88.9,
                "rubrics_passed": 8,
                "rubrics_total": 9,
                "cp_rate": 96.9,
                "cp_total": 32
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/deepseekflash-l2.mp4",
              "poster": "assets/media/avocado/deepseekflash-l2.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 66.7,
                "rubrics_passed": 6,
                "rubrics_total": 9,
                "cp_rate": 90.7,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/deepseekflash-l3.mp4",
              "poster": "assets/media/avocado/deepseekflash-l3.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 36.4,
                "rubrics_passed": 4,
                "rubrics_total": 11,
                "cp_rate": 83.7,
                "cp_total": 49
              }
            }
          },
          "qwen38max": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/qwen38max-l1.mp4",
              "poster": "assets/media/avocado/qwen38max-l1.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 77.8,
                "rubrics_passed": 7,
                "rubrics_total": 9,
                "cp_rate": 93.8,
                "cp_total": 32
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/qwen38max-l2.mp4",
              "poster": "assets/media/avocado/qwen38max-l2.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 55.6,
                "rubrics_passed": 5,
                "rubrics_total": 9,
                "cp_rate": 86.0,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/qwen38max-l3.mp4",
              "poster": "assets/media/avocado/qwen38max-l3.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 54.5,
                "rubrics_passed": 6,
                "rubrics_total": 11,
                "cp_rate": 89.8,
                "cp_total": 49
              }
            }
          },
          "glm53flash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/glm53flash-l1.mp4",
              "poster": "assets/media/avocado/glm53flash-l1.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 88.9,
                "rubrics_passed": 8,
                "rubrics_total": 9,
                "cp_rate": 96.9,
                "cp_total": 32
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/glm53flash-l2.mp4",
              "poster": "assets/media/avocado/glm53flash-l2.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 33.3,
                "rubrics_passed": 3,
                "rubrics_total": 9,
                "cp_rate": 69.8,
                "cp_total": 43
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/avocado/glm53flash-l3.mp4",
              "poster": "assets/media/avocado/glm53flash-l3.webp",
              "duration": 12.916667,
              "width": 720,
              "height": 720,
              "eval": {
                "rubric_rate": 27.3,
                "rubrics_passed": 3,
                "rubrics_total": 11,
                "cp_rate": 77.6,
                "cp_total": 49
              }
            }
          }
        },
        "rubric_record_id": "zhouxin-case009_t2c_L3_zh",
        "checkpoints": [
          {
            "id": "CP13",
            "title": "接触前果体完整，切缝在刀刃接触后才出现",
            "criterion": "刀刃接触果顶之前，牛油果保持完整闭合，表面没有可见预置切缝或预分离的两半；刀刃接触后才开始建立短纵切口。",
            "time_scope": "开始至首次接触后的建立短切口阶段，00:00.000–00:01.400。"
          },
          {
            "id": "CP17",
            "title": "切缝是真实的几何开口，不是画在表面的线",
            "criterion": "纵向切缝真实切开薄皮并显露内部果肉，缝边保留薄皮层断口，开口具有实际深度与遮挡；不能以表面暗线、亮线、发光线或叠加贴片替代。",
            "time_scope": "00:00.450–00:11.850；初期窄暗缝，00:04.200–00:06.800 开始清楚显露果肉。"
          },
          {
            "id": "CP50",
            "title": "切片外倾与翻落不穿过刀身或主果",
            "criterion": "切片张开、外倾、翻落及落桌时不穿入刀身或主果内部；刀刃沿原纵切路分离材料、刀面与切面表面接触及切片下部临近主果保留。",
            "time_scope": "00:04.200–00:12.917。"
          }
        ],
        "delivery_note": "Illustrative deliveries from the supplied result bundle. T2C rollout queries differ from the current dataset revision; no per-case scores are assigned to these displayed deliveries.",
        "references": [],
        "reference_media": {
          "kind": "text",
          "caption": "Text-only specification (no visual reference supplied)"
        },
        "benchmark_meta": {
          "rubric_count": 0,
          "checkpoint_count": 0,
          "sample_checkpoints": []
        }
      },
      {
        "id": "passage",
        "base_id": "scene-case003_t2c",
        "modality": "T2C",
        "title": "From car cabin to party",
        "short_title": "Across connected spaces",
        "category": "Camera & layered scenes",
        "brief": "Travel continuously from a crowded car cabin through a corridor, woodworking workshop, and garden terrace into a party. Preserve the ordered close passes, rolls, occlusions, and reveals around people, tools, furniture, and held drinks.",
        "tags": [
          "Continuous camera route",
          "Layered occlusion",
          "Body and prop contact"
        ],
        "levels": [
          "Major spaces, occupant proxies, and the camera route.",
          "Articulated figures, furniture, held objects, and spatial transitions.",
          "Anatomy, clothing, detailed props, suspended shavings, and liquid surfaces."
        ],
        "focus": "Follow the camera across the connected spaces, then inspect the grips, support, and foreground occlusions that make each close passage readable.",
        "videos": {
          "gpt6": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/gpt6-l1.mp4",
              "poster": "assets/media/passage/gpt6-l1.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 71.4,
                "rubrics_passed": 10,
                "rubrics_total": 14,
                "cp_rate": 73.7,
                "cp_total": 19
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/gpt6-l2.mp4",
              "poster": "assets/media/passage/gpt6-l2.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 63.2,
                "rubrics_passed": 12,
                "rubrics_total": 19,
                "cp_rate": 84.4,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/gpt6-l3.mp4",
              "poster": "assets/media/passage/gpt6-l3.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 45.0,
                "rubrics_passed": 9,
                "rubrics_total": 20,
                "cp_rate": 76.9,
                "cp_total": 52
              }
            }
          },
          "opus55": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/opus55-l1.mp4",
              "poster": "assets/media/passage/opus55-l1.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 78.6,
                "rubrics_passed": 11,
                "rubrics_total": 14,
                "cp_rate": 84.2,
                "cp_total": 19
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/opus55-l2.mp4",
              "poster": "assets/media/passage/opus55-l2.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 63.2,
                "rubrics_passed": 12,
                "rubrics_total": 19,
                "cp_rate": 80.0,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/opus55-l3.mp4",
              "poster": "assets/media/passage/opus55-l3.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 45.0,
                "rubrics_passed": 9,
                "rubrics_total": 20,
                "cp_rate": 67.3,
                "cp_total": 52
              }
            }
          },
          "gpt61sol": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/gpt61sol-l1.mp4",
              "poster": "assets/media/passage/gpt61sol-l1.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 78.6,
                "rubrics_passed": 11,
                "rubrics_total": 14,
                "cp_rate": 84.2,
                "cp_total": 19
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/gpt61sol-l2.mp4",
              "poster": "assets/media/passage/gpt61sol-l2.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 42.1,
                "rubrics_passed": 8,
                "rubrics_total": 19,
                "cp_rate": 62.2,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/gpt61sol-l3.mp4",
              "poster": "assets/media/passage/gpt61sol-l3.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 55.0,
                "rubrics_passed": 11,
                "rubrics_total": 20,
                "cp_rate": 78.8,
                "cp_total": 52
              }
            }
          },
          "gemini4argon": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/gemini4argon-l1.mp4",
              "poster": "assets/media/passage/gemini4argon-l1.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 78.6,
                "rubrics_passed": 11,
                "rubrics_total": 14,
                "cp_rate": 84.2,
                "cp_total": 19
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/gemini4argon-l2.mp4",
              "poster": "assets/media/passage/gemini4argon-l2.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 63.2,
                "rubrics_passed": 12,
                "rubrics_total": 19,
                "cp_rate": 77.8,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/gemini4argon-l3.mp4",
              "poster": "assets/media/passage/gemini4argon-l3.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 25.0,
                "rubrics_passed": 5,
                "rubrics_total": 20,
                "cp_rate": 48.1,
                "cp_total": 52
              }
            }
          },
          "kimi31": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/kimi31-l1.mp4",
              "poster": "assets/media/passage/kimi31-l1.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 71.4,
                "rubrics_passed": 10,
                "rubrics_total": 14,
                "cp_rate": 78.9,
                "cp_total": 19
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/kimi31-l2.mp4",
              "poster": "assets/media/passage/kimi31-l2.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 42.1,
                "rubrics_passed": 8,
                "rubrics_total": 19,
                "cp_rate": 62.2,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/kimi31-l3.mp4",
              "poster": "assets/media/passage/kimi31-l3.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 40.0,
                "rubrics_passed": 8,
                "rubrics_total": 20,
                "cp_rate": 61.5,
                "cp_total": 52
              }
            }
          },
          "deepseekflash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/deepseekflash-l1.mp4",
              "poster": "assets/media/passage/deepseekflash-l1.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 64.3,
                "rubrics_passed": 9,
                "rubrics_total": 14,
                "cp_rate": 73.7,
                "cp_total": 19
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/deepseekflash-l2.mp4",
              "poster": "assets/media/passage/deepseekflash-l2.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 36.8,
                "rubrics_passed": 7,
                "rubrics_total": 19,
                "cp_rate": 55.6,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/deepseekflash-l3.mp4",
              "poster": "assets/media/passage/deepseekflash-l3.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 15.0,
                "rubrics_passed": 3,
                "rubrics_total": 20,
                "cp_rate": 36.5,
                "cp_total": 52
              }
            }
          },
          "qwen38max": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/qwen38max-l1.mp4",
              "poster": "assets/media/passage/qwen38max-l1.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 64.3,
                "rubrics_passed": 9,
                "rubrics_total": 14,
                "cp_rate": 73.7,
                "cp_total": 19
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/qwen38max-l2.mp4",
              "poster": "assets/media/passage/qwen38max-l2.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 21.1,
                "rubrics_passed": 4,
                "rubrics_total": 19,
                "cp_rate": 46.7,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/qwen38max-l3.mp4",
              "poster": "assets/media/passage/qwen38max-l3.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 15.0,
                "rubrics_passed": 3,
                "rubrics_total": 20,
                "cp_rate": 23.1,
                "cp_total": 52
              }
            }
          },
          "glm53flash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/glm53flash-l1.mp4",
              "poster": "assets/media/passage/glm53flash-l1.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 35.7,
                "rubrics_passed": 5,
                "rubrics_total": 14,
                "cp_rate": 42.1,
                "cp_total": 19
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/glm53flash-l2.mp4",
              "poster": "assets/media/passage/glm53flash-l2.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 10.5,
                "rubrics_passed": 2,
                "rubrics_total": 19,
                "cp_rate": 28.9,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/passage/glm53flash-l3.mp4",
              "poster": "assets/media/passage/glm53flash-l3.webp",
              "duration": 17.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 5.0,
                "rubrics_passed": 1,
                "rubrics_total": 20,
                "cp_rate": 25.0,
                "cp_total": 52
              }
            }
          }
        },
        "rubric_record_id": "scene-case003_t2c_L3_en",
        "checkpoints": [
          {
            "id": "CP12",
            "title": "Woodworking man two-hand planing control",
            "criterion": "The following grip, exertion and tool-contact requirements all apply during the 3.633–5.467-second planing close-up: the woodworking man’s front and rear palms/fingers grip respectively the black tool’s round front knob and curved rear handle; his bent wrists, elbows and torso maintain an exertion pose with small changes, while the tool’s flat base stays against the long wooden edge face on the workbench.",
            "time_scope": "3.633–5.467-second"
          },
          {
            "id": "CP32",
            "title": "Middle and right sofa figures cushion support and indentation",
            "criterion": "During the 10.2–11.833-second sofa reveal, the middle copper-red-curled figure and the right very-short-haired figure remain supported over the sofa seat cushions, with localized cushion compression at their actual load-bearing body contacts. Where a foot actually rests on a cushion, its support and localized cushion compression are compatible; hanging or floor-supported feet need not contact the cushions.",
            "time_scope": "10.2–11.833-second"
          },
          {
            "id": "CP47",
            "title": "Continuous lit camera and occlusion passage",
            "criterion": "Throughout the 17-second film, one camera route joins the car cabin, corridor, woodworking workshop, garden and party room. Changes in camera speed, direction and framing follow the rising, pushing, rolling, whipping, dipping and retreating stages with continuous positions between them. Basic lighting keeps forms readable, and the camera uses the prescribed transparent areas and open gaps with clearance from opaque structures.",
            "time_scope": "Full 0–17-second camera route and readability"
          },
          {
            "id": "CP49",
            "title": "Camera roll across tools at separate depths",
            "criterion": "During 2.667–3.633 seconds, the camera advances low toward the woodworking bench past suspended long/short strips, red-brown-handled rods, frame-shaped tools and flat wooden pieces at distinct depths. A continuous large roll about the viewing axis rotates the walls, windows, lights and floor toward the image edges, while the workshop and white-shirted woodworking man retain their world orientation.",
            "time_scope": "2.667–3.633 seconds"
          }
        ],
        "delivery_note": "Illustrative deliveries from the supplied result bundle. T2C rollout queries differ from the current dataset revision; no per-case scores are assigned to these displayed deliveries.",
        "references": [],
        "reference_media": {
          "kind": "text",
          "caption": "Text-only specification (no visual reference supplied)"
        },
        "benchmark_meta": {
          "rubric_count": 0,
          "checkpoint_count": 0,
          "sample_checkpoints": []
        }
      },
      {
        "id": "spiral-cards",
        "base_id": "v2c_b2x_mgm_05",
        "modality": "V2C",
        "title": "Spiral cards fall and rise in reverse",
        "short_title": "Spiral card cascade",
        "category": "Physics & creative effects",
        "brief": "Recreate a fixed elevated shot of a dense double spiral of standing cards. Follow the falling wave inward and back outward, hold the fully fallen layout, then reverse the sequence as the cards rise.",
        "tags": [
          "Chain reaction",
          "Contact & overlap",
          "Reverse timing"
        ],
        "levels": [
          "Grouped blocks for the main layout and segment-level state changes; individual card contacts are not represented.",
          "Individual simple card proxies preserving spiral connectivity, density, contact, and falling and recovery timing.",
          "Refined card edges and corners, stable front/back distinctions, and local overlap and contact through the reversal."
        ],
        "focus": "Watch the inward fall, central turnaround, fully fallen pause, and reverse rise. Compare route connectivity, propagation timing, and card-to-card contact.",
        "videos": {
          "gpt6": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/gpt6-l1.mp4",
              "poster": "assets/media/spiral-cards/gpt6-l1.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/gpt6-l2.mp4",
              "poster": "assets/media/spiral-cards/gpt6-l2.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/gpt6-l3.mp4",
              "poster": "assets/media/spiral-cards/gpt6-l3.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            }
          },
          "opus55": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/opus55-l1.mp4",
              "poster": "assets/media/spiral-cards/opus55-l1.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/opus55-l2.mp4",
              "poster": "assets/media/spiral-cards/opus55-l2.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/opus55-l3.mp4",
              "poster": "assets/media/spiral-cards/opus55-l3.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            }
          },
          "gpt61sol": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/gpt61sol-l1.mp4",
              "poster": "assets/media/spiral-cards/gpt61sol-l1.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/gpt61sol-l2.mp4",
              "poster": "assets/media/spiral-cards/gpt61sol-l2.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/gpt61sol-l3.mp4",
              "poster": "assets/media/spiral-cards/gpt61sol-l3.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            }
          },
          "gemini4argon": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/gemini4argon-l1.mp4",
              "poster": "assets/media/spiral-cards/gemini4argon-l1.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/gemini4argon-l2.mp4",
              "poster": "assets/media/spiral-cards/gemini4argon-l2.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/gemini4argon-l3.mp4",
              "poster": "assets/media/spiral-cards/gemini4argon-l3.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            }
          },
          "kimi31": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/kimi31-l1.mp4",
              "poster": "assets/media/spiral-cards/kimi31-l1.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/kimi31-l2.mp4",
              "poster": "assets/media/spiral-cards/kimi31-l2.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/kimi31-l3.mp4",
              "poster": "assets/media/spiral-cards/kimi31-l3.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            }
          },
          "deepseekflash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/deepseekflash-l1.mp4",
              "poster": "assets/media/spiral-cards/deepseekflash-l1.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/deepseekflash-l2.mp4",
              "poster": "assets/media/spiral-cards/deepseekflash-l2.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/deepseekflash-l3.mp4",
              "poster": "assets/media/spiral-cards/deepseekflash-l3.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            }
          },
          "qwen38max": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/qwen38max-l1.mp4",
              "poster": "assets/media/spiral-cards/qwen38max-l1.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/qwen38max-l2.mp4",
              "poster": "assets/media/spiral-cards/qwen38max-l2.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/qwen38max-l3.mp4",
              "poster": "assets/media/spiral-cards/qwen38max-l3.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            }
          },
          "glm53flash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/glm53flash-l1.mp4",
              "poster": "assets/media/spiral-cards/glm53flash-l1.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/glm53flash-l2.mp4",
              "poster": "assets/media/spiral-cards/glm53flash-l2.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/glm53flash-l3.mp4",
              "poster": "assets/media/spiral-cards/glm53flash-l3.webp",
              "duration": 25.0,
              "width": 1280,
              "height": 720
            }
          }
        },
        "rubric_record_id": "v2c_b2x_mgm_05_L3",
        "checkpoints": [
          {
            "id": "CP04",
            "title": "Connected double spiral",
            "criterion": "Interleaved inward and outward spirals form one continuous route, joined by a compact curved turnaround at the center rather than separate closed concentric rings.",
            "time_scope": "Route layout and propagation through the center"
          },
          {
            "id": "CP20",
            "title": "Sequential card-to-card contact",
            "criterion": "The upper half of a falling card contacts or rests on the next card along the route. Fallen neighbors form overlapping thin layers rather than separate flat rectangles.",
            "time_scope": "The falling front and the already-fallen card trail"
          },
          {
            "id": "CP31",
            "title": "Fully fallen hold",
            "criterion": "By 15 seconds, all main loops and the rear-left tail have fallen, with no upright segments remaining. The fully fallen arrangement stays still from 15 to 17 seconds.",
            "time_scope": "15–17 seconds"
          },
          {
            "id": "CP32",
            "title": "Continuous rise in reverse order",
            "criterion": "Cards rise continuously from nearly horizontal to nearly upright, reversing the earlier falling motion. Recovery proceeds card by card from the endpoint in the opposite order along the falling route, rather than restarting at the original trigger end.",
            "time_scope": "The later reverse-rising phase"
          }
        ],
        "delivery_note": "Illustrative agent deliveries. The level-specific task defines permitted simplifications; no per-case scores are assigned to these displayed deliveries.",
        "references": [
          {
            "type": "video",
            "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/reference.mp4",
            "poster": "assets/media/spiral-cards/reference.webp",
            "duration": 25.0,
            "width": 1280,
            "height": 720
          }
        ],
        "reference_media": {
          "kind": "video",
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/spiral-cards/reference.mp4",
          "poster": "assets/media/spiral-cards/reference.webp",
          "caption": "Source card-cascade reference video"
        },
        "benchmark_meta": {
          "rubric_count": 16,
          "checkpoint_count": 46,
          "sample_checkpoints": [
            {
              "id": "CP04",
              "title": "Connected double spiral",
              "criterion": "Interleaved inward and outward spirals form one continuous route, joined by a compact curved turnaround at the center rather than separate closed concentric rings.",
              "time_scope": "Route layout and propagation through the center"
            },
            {
              "id": "CP20",
              "title": "Sequential card-to-card contact",
              "criterion": "The upper half of a falling card contacts or rests on the next card along the route. Fallen neighbors form overlapping thin layers rather than separate flat rectangles.",
              "time_scope": "The falling front and the already-fallen card trail"
            },
            {
              "id": "CP31",
              "title": "Fully fallen hold",
              "criterion": "By 15 seconds, all main loops and the rear-left tail have fallen, with no upright segments remaining. The fully fallen arrangement stays still from 15 to 17 seconds.",
              "time_scope": "15–17 seconds"
            },
            {
              "id": "CP32",
              "title": "Continuous rise in reverse order",
              "criterion": "Cards rise continuously from nearly horizontal to nearly upright, reversing the earlier falling motion. Recovery proceeds card by card from the endpoint in the opposite order along the falling route, rather than restarting at the original trigger end.",
              "time_scope": "The later reverse-rising phase"
            }
          ]
        }
      },
      {
        "id": "fpv",
        "base_id": "v2c_b2x_fpv_05",
        "modality": "V2C",
        "title": "Threading an industrial skyline",
        "short_title": "Industrial fly-through",
        "category": "Camera path & structure",
        "brief": "Reconstruct a continuous fast-moving camera flight through an industrial site. Preserve the brick buildings and steel headframes, the climbs, close passes and rolls, and the sequence of roof and lattice views.",
        "tags": [
          "Continuous camera flight",
          "Close passes",
          "Complex steel structure"
        ],
        "levels": [
          "Building and tower volumes, and the camera route.",
          "Functional headframes, building structure, and camera motion.",
          "Volumetric lattice, stairs, sheaves, cables, roof divisions, and glazing."
        ],
        "focus": "Track the camera's route and roll through the site, then inspect whether detailed structures remain coherent as their silhouettes and occlusions change.",
        "videos": {
          "gpt6": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/gpt6-l1.mp4",
              "poster": "assets/media/fpv/gpt6-l1.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 27.8,
                "rubrics_passed": 5,
                "rubrics_total": 18,
                "cp_rate": 38.5,
                "cp_total": 39
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/gpt6-l2.mp4",
              "poster": "assets/media/fpv/gpt6-l2.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 26.3,
                "rubrics_passed": 5,
                "rubrics_total": 19,
                "cp_rate": 35.6,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/gpt6-l3.mp4",
              "poster": "assets/media/fpv/gpt6-l3.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 31.6,
                "rubrics_passed": 6,
                "rubrics_total": 19,
                "cp_rate": 59.6,
                "cp_total": 47
              }
            }
          },
          "opus55": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/opus55-l1.mp4",
              "poster": "assets/media/fpv/opus55-l1.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 16.7,
                "rubrics_passed": 3,
                "rubrics_total": 18,
                "cp_rate": 25.6,
                "cp_total": 39
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/opus55-l2.mp4",
              "poster": "assets/media/fpv/opus55-l2.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 26.3,
                "rubrics_passed": 5,
                "rubrics_total": 19,
                "cp_rate": 37.8,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/opus55-l3.mp4",
              "poster": "assets/media/fpv/opus55-l3.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 21.1,
                "rubrics_passed": 4,
                "rubrics_total": 19,
                "cp_rate": 56.2,
                "cp_total": 48
              }
            }
          },
          "gpt61sol": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/gpt61sol-l1.mp4",
              "poster": "assets/media/fpv/gpt61sol-l1.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 27.8,
                "rubrics_passed": 5,
                "rubrics_total": 18,
                "cp_rate": 33.3,
                "cp_total": 39
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/gpt61sol-l2.mp4",
              "poster": "assets/media/fpv/gpt61sol-l2.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 36.8,
                "rubrics_passed": 7,
                "rubrics_total": 19,
                "cp_rate": 40.0,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/gpt61sol-l3.mp4",
              "poster": "assets/media/fpv/gpt61sol-l3.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 31.6,
                "rubrics_passed": 6,
                "rubrics_total": 19,
                "cp_rate": 45.8,
                "cp_total": 48
              }
            }
          },
          "gemini4argon": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/gemini4argon-l1.mp4",
              "poster": "assets/media/fpv/gemini4argon-l1.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 11.1,
                "rubrics_passed": 2,
                "rubrics_total": 18,
                "cp_rate": 20.5,
                "cp_total": 39
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/gemini4argon-l2.mp4",
              "poster": "assets/media/fpv/gemini4argon-l2.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 21.1,
                "rubrics_passed": 4,
                "rubrics_total": 19,
                "cp_rate": 31.1,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/gemini4argon-l3.mp4",
              "poster": "assets/media/fpv/gemini4argon-l3.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 15.8,
                "rubrics_passed": 3,
                "rubrics_total": 19,
                "cp_rate": 36.2,
                "cp_total": 47
              }
            }
          },
          "kimi31": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/kimi31-l1.mp4",
              "poster": "assets/media/fpv/kimi31-l1.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 11.1,
                "rubrics_passed": 2,
                "rubrics_total": 18,
                "cp_rate": 15.4,
                "cp_total": 39
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/kimi31-l2.mp4",
              "poster": "assets/media/fpv/kimi31-l2.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 15.8,
                "rubrics_passed": 3,
                "rubrics_total": 19,
                "cp_rate": 24.4,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/kimi31-l3.mp4",
              "poster": "assets/media/fpv/kimi31-l3.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 15.8,
                "rubrics_passed": 3,
                "rubrics_total": 19,
                "cp_rate": 27.1,
                "cp_total": 48
              }
            }
          },
          "deepseekflash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/deepseekflash-l1.mp4",
              "poster": "assets/media/fpv/deepseekflash-l1.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 11.1,
                "rubrics_passed": 2,
                "rubrics_total": 18,
                "cp_rate": 5.1,
                "cp_total": 39
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/deepseekflash-l2.mp4",
              "poster": "assets/media/fpv/deepseekflash-l2.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 10.5,
                "rubrics_passed": 2,
                "rubrics_total": 19,
                "cp_rate": 17.8,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/deepseekflash-l3.mp4",
              "poster": "assets/media/fpv/deepseekflash-l3.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 10.5,
                "rubrics_passed": 2,
                "rubrics_total": 19,
                "cp_rate": 22.9,
                "cp_total": 48
              }
            }
          },
          "qwen38max": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/qwen38max-l1.mp4",
              "poster": "assets/media/fpv/qwen38max-l1.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 16.7,
                "rubrics_passed": 3,
                "rubrics_total": 18,
                "cp_rate": 7.7,
                "cp_total": 39
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/qwen38max-l2.mp4",
              "poster": "assets/media/fpv/qwen38max-l2.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 10.5,
                "rubrics_passed": 2,
                "rubrics_total": 19,
                "cp_rate": 15.6,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/qwen38max-l3.mp4",
              "poster": "assets/media/fpv/qwen38max-l3.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 10.5,
                "rubrics_passed": 2,
                "rubrics_total": 19,
                "cp_rate": 6.2,
                "cp_total": 48
              }
            }
          },
          "glm53flash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/glm53flash-l1.mp4",
              "poster": "assets/media/fpv/glm53flash-l1.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 5.6,
                "rubrics_passed": 1,
                "rubrics_total": 18,
                "cp_rate": 7.7,
                "cp_total": 39
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/glm53flash-l2.mp4",
              "poster": "assets/media/fpv/glm53flash-l2.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 15.8,
                "rubrics_passed": 3,
                "rubrics_total": 19,
                "cp_rate": 17.8,
                "cp_total": 45
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/glm53flash-l3.mp4",
              "poster": "assets/media/fpv/glm53flash-l3.webp",
              "duration": 25.0,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 10.5,
                "rubrics_passed": 2,
                "rubrics_total": 19,
                "cp_rate": 14.6,
                "cp_total": 48
              }
            }
          }
        },
        "rubric_record_id": "v2c_b2x_fpv_05_L3_en",
        "checkpoints": [
          {
            "id": "CP01",
            "title": "Two-headframe arrangement and height hierarchy",
            "criterion": "Two distinct headframes occupy different portions of the industrial building group. Both rise several building heights above the halls and annexes, with their exposed sheaves above adjacent roofs. The farther headframe is narrower and more tapering than the closely orbited headframe. Main halls exceed low annexes in height, and connected roofs occupy stepped elevations.",
            "time_scope": "Views exposing the building group and both headframes"
          },
          {
            "id": "CP02",
            "title": "Volumetric lattice and structural connections",
            "criterion": "Each headframe has separated front and rear members defining structural depth. Substantial broad-faced principal legs support stacked open bays connected by horizontal members and repeated diagonal or X-bracing. Close junctions retain plate-like connections and readable overlapping member boundaries.",
            "time_scope": "Headframe overview and close structural passes"
          },
          {
            "id": "CP04",
            "title": "Headframe stairs, landings, and guardrails",
            "criterion": "Inclined access stair flights run within or along the headframes and retain repeated individual tread divisions. Platforms and landings project at several elevations, with visible edges carrying upright-supported horizontal guardrails.",
            "time_scope": "Readable headframe stair and platform views"
          },
          {
            "id": "CP06",
            "title": "Spoked sheaves, frame mountings, and cable runs",
            "criterion": "Multiple large sheaves occupy different headframe elevations. Readable wheels have open radial spokes, distinct central hubs, and axle or bearing assemblies carried by the surrounding frame. Thin taut cable-like runs remain visible through or beside the framework, and stationary wheel centers stay constrained to their mountings as the viewpoint changes.",
            "time_scope": "Readable sheave and cable views throughout the shot"
          }
        ],
        "delivery_note": "Illustrative agent deliveries. The level-specific task defines permitted simplifications; no per-case scores are assigned to these displayed deliveries.",
        "references": [
          {
            "type": "video",
            "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/reference.mp4",
            "poster": "assets/media/fpv/reference.webp",
            "duration": 25.0,
            "width": 960,
            "height": 540
          }
        ],
        "reference_media": {
          "kind": "video",
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/fpv/reference.mp4",
          "poster": "assets/media/fpv/reference.webp",
          "caption": "Source FPV flight video"
        },
        "benchmark_meta": {
          "rubric_count": 0,
          "checkpoint_count": 0,
          "sample_checkpoints": []
        }
      },
      {
        "id": "factory",
        "base_id": "v2c_b3x_fac_01",
        "modality": "V2C",
        "title": "Robots around a moving car body",
        "short_title": "Robotic assembly line",
        "category": "Coordination & mechanics",
        "brief": "Reconstruct a car-body assembly line with coordinated industrial robots. Match the reference's cuts, supported rail transport, panel placement, and timed arm withdrawal and re-entry around the vehicle shell.",
        "tags": [
          "Multiple robot arms",
          "Transport and clearance",
          "Shot transitions"
        ],
        "levels": [
          "Cell layout, vehicle and robot volumes, and main motion paths.",
          "Articulated arms, tools, fixtures, and rail-supported transport.",
          "Shaped housings, routed hoses, formed panels, open jaws, and layered fixtures."
        ],
        "focus": "Track when the arms clear the transport route and move back into the work area. Inspect panel alignment, mechanical support, and tool clearances across the reference's changing views.",
        "videos": {
          "gpt6": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/gpt6-l1.mp4",
              "poster": "assets/media/factory/gpt6-l1.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 38.5,
                "rubrics_passed": 5,
                "rubrics_total": 13,
                "cp_rate": 65.7,
                "cp_total": 35
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/gpt6-l2.mp4",
              "poster": "assets/media/factory/gpt6-l2.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 10.5,
                "rubrics_passed": 2,
                "rubrics_total": 19,
                "cp_rate": 34.8,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/gpt6-l3.mp4",
              "poster": "assets/media/factory/gpt6-l3.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 21.1,
                "rubrics_passed": 4,
                "rubrics_total": 19,
                "cp_rate": 52.0,
                "cp_total": 50
              }
            }
          },
          "opus55": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/opus55-l1.mp4",
              "poster": "assets/media/factory/opus55-l1.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 30.8,
                "rubrics_passed": 4,
                "rubrics_total": 13,
                "cp_rate": 57.1,
                "cp_total": 35
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/opus55-l2.mp4",
              "poster": "assets/media/factory/opus55-l2.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 5.3,
                "rubrics_passed": 1,
                "rubrics_total": 19,
                "cp_rate": 34.8,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/opus55-l3.mp4",
              "poster": "assets/media/factory/opus55-l3.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 10.5,
                "rubrics_passed": 2,
                "rubrics_total": 19,
                "cp_rate": 34.0,
                "cp_total": 50
              }
            }
          },
          "gpt61sol": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/gpt61sol-l1.mp4",
              "poster": "assets/media/factory/gpt61sol-l1.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 30.8,
                "rubrics_passed": 4,
                "rubrics_total": 13,
                "cp_rate": 54.3,
                "cp_total": 35
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/gpt61sol-l2.mp4",
              "poster": "assets/media/factory/gpt61sol-l2.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 5.3,
                "rubrics_passed": 1,
                "rubrics_total": 19,
                "cp_rate": 37.0,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/gpt61sol-l3.mp4",
              "poster": "assets/media/factory/gpt61sol-l3.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 10.5,
                "rubrics_passed": 2,
                "rubrics_total": 19,
                "cp_rate": 38.0,
                "cp_total": 50
              }
            }
          },
          "gemini4argon": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/gemini4argon-l1.mp4",
              "poster": "assets/media/factory/gemini4argon-l1.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 15.4,
                "rubrics_passed": 2,
                "rubrics_total": 13,
                "cp_rate": 23.5,
                "cp_total": 34
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/gemini4argon-l2.mp4",
              "poster": "assets/media/factory/gemini4argon-l2.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 5.3,
                "rubrics_passed": 1,
                "rubrics_total": 19,
                "cp_rate": 32.6,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/gemini4argon-l3.mp4",
              "poster": "assets/media/factory/gemini4argon-l3.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 5.3,
                "rubrics_passed": 1,
                "rubrics_total": 19,
                "cp_rate": 18.0,
                "cp_total": 50
              }
            }
          },
          "kimi31": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/kimi31-l1.mp4",
              "poster": "assets/media/factory/kimi31-l1.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 15.4,
                "rubrics_passed": 2,
                "rubrics_total": 13,
                "cp_rate": 34.3,
                "cp_total": 35
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/kimi31-l2.mp4",
              "poster": "assets/media/factory/kimi31-l2.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 19,
                "cp_rate": 23.9,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/kimi31-l3.mp4",
              "poster": "assets/media/factory/kimi31-l3.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 19,
                "cp_rate": 24.0,
                "cp_total": 50
              }
            }
          },
          "deepseekflash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/deepseekflash-l1.mp4",
              "poster": "assets/media/factory/deepseekflash-l1.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 13,
                "cp_rate": 17.1,
                "cp_total": 35
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/deepseekflash-l2.mp4",
              "poster": "assets/media/factory/deepseekflash-l2.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 19,
                "cp_rate": 15.2,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/deepseekflash-l3.mp4",
              "poster": "assets/media/factory/deepseekflash-l3.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 19,
                "cp_rate": 16.0,
                "cp_total": 50
              }
            }
          },
          "qwen38max": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/qwen38max-l1.mp4",
              "poster": "assets/media/factory/qwen38max-l1.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 13,
                "cp_rate": 11.4,
                "cp_total": 35
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/qwen38max-l2.mp4",
              "poster": "assets/media/factory/qwen38max-l2.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 5.3,
                "rubrics_passed": 1,
                "rubrics_total": 19,
                "cp_rate": 17.4,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/qwen38max-l3.mp4",
              "poster": "assets/media/factory/qwen38max-l3.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 19,
                "cp_rate": 6.0,
                "cp_total": 50
              }
            }
          },
          "glm53flash": {
            "l1": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/glm53flash-l1.mp4",
              "poster": "assets/media/factory/glm53flash-l1.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 13,
                "cp_rate": 20.0,
                "cp_total": 35
              }
            },
            "l2": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/glm53flash-l2.mp4",
              "poster": "assets/media/factory/glm53flash-l2.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 5.3,
                "rubrics_passed": 1,
                "rubrics_total": 19,
                "cp_rate": 21.7,
                "cp_total": 46
              }
            },
            "l3": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/glm53flash-l3.mp4",
              "poster": "assets/media/factory/glm53flash-l3.webp",
              "duration": 13.8,
              "width": 960,
              "height": 540,
              "eval": {
                "rubric_rate": 0.0,
                "rubrics_passed": 0,
                "rubrics_total": 19,
                "cp_rate": 8.0,
                "cp_total": 50
              }
            }
          }
        },
        "rubric_record_id": "v2c_b3x_fac_01_L3_en",
        "checkpoints": [
          {
            "id": "CP01",
            "title": "Detailed robot housings and attached mechanisms",
            "criterion": "Robot links retain tapered, stepped and curved cast-housing contours; substantial circular shoulder and elbow housings; broad circular mounting flanges; distinct wrist couplings; thick elongated forearm covers with rounded ends; and separate auxiliary cylinders and narrower mechanical members.",
            "time_scope": "Whenever prominent robot assemblies are visible"
          },
          {
            "id": "CP13",
            "title": "Separated rails, carrier support and axial travel",
            "criterion": "The central transport route has two parallel longitudinal rails with a clear gap. The shell stays carried by the transport structure during clearance and work, and its movement follows the rail axis while maintaining carrier support.",
            "time_scope": "Central transport route during clearance, work and vehicle travel"
          },
          {
            "id": "CP41",
            "title": "Coordinated work entry and lowered foreground tools",
            "criterion": "Multiple arms swing inward together during 7.00–8.00 seconds. At 8.00 seconds, the large left arm fills much of the left foreground with a bulky covered forearm descending toward the shell, while the large right arm reaches inward with its tool lowered beside the shell.",
            "time_scope": "7.00–8.00 seconds, especially the 8.00-second poses"
          },
          {
            "id": "H05",
            "title": "Horizontal roof-panel alignment during placement",
            "criterion": "During head-on roof placement, the held roof panel stays approximately horizontal and aligned with the cabin.",
            "time_scope": "Head-on roof-placement sequence, especially around 1.74 seconds"
          }
        ],
        "delivery_note": "Illustrative agent deliveries. The level-specific task defines permitted simplifications; no per-case scores are assigned to these displayed deliveries.",
        "references": [
          {
            "type": "video",
            "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/reference.mp4",
            "poster": "assets/media/factory/reference.webp",
            "duration": 13.8,
            "width": 960,
            "height": 540
          }
        ],
        "reference_media": {
          "kind": "video",
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/reference.mp4",
          "poster": "assets/media/factory/reference.webp",
          "caption": "Source assembly-line video"
        },
        "benchmark_meta": {
          "rubric_count": 0,
          "checkpoint_count": 0,
          "sample_checkpoints": []
        }
      }
    ],
    "rubric_frames": [
      {
        "id": "CP13",
        "time": 0.25,
        "src": "assets/media/rubric/cp13.webp"
      },
      {
        "id": "CP17",
        "time": 6.25,
        "src": "assets/media/rubric/cp17.webp"
      },
      {
        "id": "CP50",
        "time": 12.25,
        "src": "assets/media/rubric/cp50.webp"
      }
    ]
  },
  "cinema": {
    "default_scene": "formation",
    "default_backend": "seedance25",
    "default_level": "l1",
    "backends": [
      {
        "id": "seedance25",
        "label": "Seedance 2.5"
      },
      {
        "id": "minimax-h3",
        "label": "MiniMax H3"
      },
      {
        "id": "wan30",
        "label": "Wan 3.0"
      }
    ],
    "scenes": [
      {
        "id": "formation",
        "modality": "V2C",
        "title": "Eight dancers, shifting formations",
        "short_title": "Eight Dancers",
        "domain": "Multi-subject choreography",
        "summary": "Eight performers transition from a two-row stagger into a synchronized symmetric wedge under studio neon lighting.",
        "tradeoff_callout": "At L1, cylindrical mass proxies lock all eight dancer trajectories and spacing while Seedance 2.5 synthesizes natural streetwear, hair dynamics, and weight transfer. At L3, dense character meshes preserve exact arm timing yet induce stiffer limb mechanics and smoother CG skin shading.",
        "source_ref": {
          "kind": "video",
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/reference.mp4",
          "poster": "assets/media/formation/reference.webp"
        },
        "backends": {
          "seedance25": {
            "id": "seedance25",
            "label": "Seedance 2.5",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/gpt6-l1.mp4",
                  "poster": "assets/media/formation/gpt6-l1.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "5e3591af7bf9"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l1.mp4",
                  "poster": "assets/media/downstream/formation-l1.webp",
                  "duration": 25.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nRecreate the studio dance performance as photorealistic footage of eight women, preserving their individual identities, coordinated choreography, formation changes, and frontal photographic presentation. Begin with the central performer kneeling among standing dancers, then show her rise and join the ensemble's synchronized standing routine. Maintain the pastel pink, white, and beige wardrobe, dark hair, lavender studio lighting, and recognizable dance gestures throughout. The first frame must already show the finished real environment and real performers, not a transition from a white model.\n\n2. Reference Roles\nUse the supplied clay video only as a spatial and photographic guid…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/gpt6-l2.mp4",
                  "poster": "assets/media/formation/gpt6-l2.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "e319b571b1ca"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l2.mp4",
                  "poster": "assets/media/downstream/formation-l2.webp",
                  "duration": 25.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nRecreate the studio dance performance as photorealistic footage of eight women, preserving their individual identities, coordinated choreography, formation changes, and frontal photographic presentation. Begin with the central performer kneeling among standing dancers, then show her rise and join the ensemble's synchronized standing routine. Maintain the pastel pink, white, and beige wardrobe, dark hair, lavender studio lighting, and recognizable dance gestures throughout. The first frame must already show the finished real environment and real performers, not a transition from a white model.\n\n2. Reference Roles\nUse the supplied articulated clay video as a guide to dancer placem…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/gpt6-l3.mp4",
                  "poster": "assets/media/formation/gpt6-l3.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "94e47c7d51b5"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l3.mp4",
                  "poster": "assets/media/downstream/formation-l3.webp",
                  "duration": 25.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nRecreate the studio dance performance as photorealistic footage of eight women, preserving their individual identities, coordinated choreography, formation changes, and frontal photographic presentation. Begin with the central performer kneeling among standing dancers, then show her rise and join the ensemble's synchronized standing routine. Maintain the pastel pink, white, and beige wardrobe, dark hair, lavender studio lighting, and recognizable dance gestures throughout. The first frame must already show the finished real environment and real performers, not a transition from a white model.\n\n2. Reference Roles\nUse the supplied detailed clay video for dancer placement, formatio…"
              }
            }
          },
          "minimax-h3": {
            "id": "minimax-h3",
            "label": "MiniMax H3",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/gpt6-l1.mp4",
                  "poster": "assets/media/formation/gpt6-l1.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "5e3591af7bf9"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l1-minimax-h3.mp4",
                  "poster": "assets/media/downstream/formation-l1-minimax-h3.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "1. Film Goal\nPhotorealistic studio dance: exactly eight women with distinct identities, synchronized choreography, formation changes and frontal presentation. Central lead begins kneeling among seven standing dancers, rises and joins their standing routine. Pastel pink/white/beige clothes, dark hair, lavender lighting. First frame: real dancers in finished studio; no clay transition.\nOne continuous frontal shot, 0–15s, no cuts: tighter 0–7.133s; kneel-to-stand 7.133–10.7s; widen 10.7–14.267s; wide frontal choreography through 15s. End mid-arm phrase, not at a cut.\n\n2. Reference Roles\nClay reference governs layout, relative placement/scale, blocking/routes, entrances/exits, orientation, occlu…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/gpt6-l2.mp4",
                  "poster": "assets/media/formation/gpt6-l2.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "e319b571b1ca"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l2-minimax-h3.mp4",
                  "poster": "assets/media/downstream/formation-l2-minimax-h3.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "1. Film Goal\nPhotoreal studio dance: exactly eight women, distinct identities, synchronized choreography/formation changes, frontal presentation. Start lead kneeling among seven standing; she rises into standing routine. Dark hair, pastel pink/white/beige wardrobe, lavender light. First frame fully real; no clay transition.\nLocal 0–15s, continuous frontal shot, no cuts: tighter 0–7.133s; kneel-to-stand 7.133–10.7s; widen/raised arms 10.7–14.267s; wide frontal overhead arms 14.267–15s. Endpoint technical, not cut/hold.\n\n2. Reference Roles\nClay controls layout, relative placement/scale, blocking/routes, entrances/exits, orientation, occlusion, contact/support, camera position/height/direction/…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/gpt6-l3.mp4",
                  "poster": "assets/media/formation/gpt6-l3.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "94e47c7d51b5"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l3-minimax-h3.mp4",
                  "poster": "assets/media/downstream/formation-l3-minimax-h3.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "1. Film Goal\nPhotoreal studio dance: exactly eight distinct women, stable identities, synchronized choreography, formation changes, frontal presentation. Central lead starts kneeling among seven standing dancers, rises, joins standing routine. Pastel pink/white/beige clothes, dark hair, lavender lighting. Frame one: real performers, finished studio; no clay transition.\nOne continuous frontal shot, 0–15s, no cuts: start tight; widen 10.7–14.267s; hold wide. 15s is a technical boundary, not a cut.\n\n2. Reference Roles\nClay/reference governs layout, placement, scale, blocking/routes, entrances/exits, orientation, occlusion, contact/support, camera position/height/direction/framing/path and shot …"
              }
            }
          },
          "wan30": {
            "id": "wan30",
            "label": "Wan 3.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/gpt6-l1.mp4",
                  "poster": "assets/media/formation/gpt6-l1.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "5e3591af7bf9"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l1-wan30.mp4",
                  "poster": "assets/media/downstream/formation-l1-wan30.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "===== part_00 | source [0, 15) s | local [0, 15) s =====\nSource interval [0, 15) s; local interval [0, 15) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nRender the performance as pho…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/gpt6-l2.mp4",
                  "poster": "assets/media/formation/gpt6-l2.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "e319b571b1ca"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l2-wan30.mp4",
                  "poster": "assets/media/downstream/formation-l2-wan30.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "===== part_00 | source [0, 15) s | local [0, 15) s =====\nSource interval [0, 15) s; local interval [0, 15) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nRender a photorealistic studi…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/gpt6-l3.mp4",
                  "poster": "assets/media/formation/gpt6-l3.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "94e47c7d51b5"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l3-wan30.mp4",
                  "poster": "assets/media/downstream/formation-l3-wan30.webp",
                  "duration": 25.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "===== part_00 | source [0, 15) s | local [0, 15) s =====\nSource interval [0, 15) s; local interval [0, 15) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nRender the dance studio and i…"
              }
            }
          }
        }
      },
      {
        "id": "opera",
        "modality": "T2C",
        "title": "Classical opera martial duet",
        "short_title": "Opera Duet",
        "domain": "Articulated weapon interaction",
        "summary": "Two traditional Chinese opera performers coordinate a timed weapon exchange with twin sabers and a long spear.",
        "tradeoff_callout": "Matches Paper Figure 7(a): L1 blockouts establish dueling distance and weapon arcs, L2 introduces articulated stances and blade-spear parries, and L3 locks ornate robes and pheasant-plume headdresses while tightening kinematic constraints on the generator.",
        "source_ref": {
          "kind": "text",
          "text": "Two performers coordinate a duet with twin sabers and a spear."
        },
        "backends": {
          "seedance25": {
            "id": "seedance25",
            "label": "Seedance 2.5",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-opera-l1-c22304cf.mp4",
                  "poster": "assets/media/downstream/proxy-opera-l1-c22304cf.webp",
                  "duration": 14.958,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "c22304cfde62"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/opera-l1-seedance25.mp4",
                  "poster": "assets/media/downstream/opera-l1-seedance25.webp",
                  "duration": 15.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nCreate a photorealistic, continuous full-body recording of exactly two adult Chinese opera performers executing the specified dual-saber-versus-spear routine on a simple stage. Preserve the intricate alternating weapon raises, low evasions, grounded turning steps, four jumps by the saber performer, one earlier short jump by the spear performer, and one near-side/rear-side position exchange. Present real trained performers in physically constructed opera costumes, holding three distinct stage weapons. The performance remains in progress at the end, with a high right knee opposite a low rear-knee stance and the weapons meeting above the lowered performer.\n\n2. Reference Roles\nUse t…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-opera-l2-a99c170b.mp4",
                  "poster": "assets/media/downstream/proxy-opera-l2-a99c170b.webp",
                  "duration": 14.958,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "a99c170b18d9"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/opera-l2-seedance25.mp4",
                  "poster": "assets/media/downstream/opera-l2-seedance25.webp",
                  "duration": 15.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nCreate a photorealistic performance by exactly two adult Chinese opera performers: a slim red-costumed double-saber performer and a slightly broader silver-white-costumed spear performer. Present their intricate, continuous sparring choreography in one nearly fixed frontal full-body stage shot. Preserve the independent saber movements, grounded turning steps, low evasions, high leg actions, staggered jumps, single circling position exchange, and unfinished final high weapon meeting. Show real performers wearing constructed theatrical costumes and makeup, handling tangible stage weapons, with credible balance, safe weapon clearance, and independently trailing costume attachments.…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-opera-l3-6c51f995.mp4",
                  "poster": "assets/media/downstream/proxy-opera-l3-6c51f995.webp",
                  "duration": 14.958,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "6c51f9950daa"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/opera-l3-seedance25.mp4",
                  "poster": "assets/media/downstream/opera-l3-seedance25.webp",
                  "duration": 15.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nCreate a photorealistic, continuous full-body recording of exactly two adult Chinese opera performers executing the specified dual-saber-versus-spear routine on a simple stage. Preserve the intricate alternating weapon raises, low evasions, grounded turning steps, four jumps by the saber performer, one earlier short jump by the spear performer, and one near-side/rear-side position exchange. Present real trained performers in physically constructed opera costumes, holding three distinct stage weapons. The performance remains in progress at the end, with a high right knee opposite a low rear-knee stance and the weapons meeting above the lowered performer.\n\n2. Reference Roles\nUse t…"
              }
            }
          },
          "minimax-h3": {
            "id": "minimax-h3",
            "label": "MiniMax H3",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-opera-l1-43197fa4.mp4",
                  "poster": "assets/media/downstream/proxy-opera-l1-43197fa4.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "43197fa4b68c"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/opera-l1-minimax-h3.mp4",
                  "poster": "assets/media/downstream/opera-l1-minimax-h3.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "1. Goal\nPhotoreal Chinese opera; 2 adults, 2 sabers/1 spear. Four saber jumps, one earlier-offset spear jump; alternating raises, low evasions, grounded turns, one exchange. Source speed; end mid-action 14s.\n\n2. Reference Roles\nClay sets space/routes/contact/occlusion/camera/cuts; refine anatomy/choreography. Start red saber L, silver-white spear R. No appearance image.\n\n3. Invariants\nSimilar height: saber slim, long limbs, taller headwear; spear broad. Lock IDs/sides/attachments/ownership. Saber: black headdress, red pompoms, white curls, blue ear patches; no hair/bun. Pale face, dark brows, red eyes/lips, mouth shut. Two long flex plumes: red sleeves, black-green roots, brown-black tails. …"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-opera-l2-04ee3deb.mp4",
                  "poster": "assets/media/downstream/proxy-opera-l2-04ee3deb.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "04ee3debac84"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/opera-l2-minimax-h3.mp4",
                  "poster": "assets/media/downstream/opera-l2-minimax-h3.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "1. Film Goal\nPhotoreal Chinese opera sparring: slim red dual-saber adult vs broader silver-white spear adult. Near-fixed frontal full-body, 0–14s, uncut. End mid-overhead raise at crop; no extension/freeze/retiming.\n\n2. Reference Roles\nClay sets layout/scale, blocking/routes, orientation/occlusion, contact/support, weapon paths/camera—not appearance. Weapon IDs; continuous motion.\n\n3. Invariants\nTwo adults, three weapons despite occlusion; similar height, red taller via headdress. Anatomical sides. Start red-L/spear-R; swap once, red foreground; end spear-L/red-R.\nRed: long limbs; secured black ornate pompom headdress, two long flexible dark plumes. White face, dark brows/eyes, red eyes/lips…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-opera-l3-e1302e53.mp4",
                  "poster": "assets/media/downstream/proxy-opera-l3-e1302e53.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "e1302e53c47e"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/opera-l3-minimax-h3.mp4",
                  "poster": "assets/media/downstream/opera-l3-minimax-h3.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "1. Film Goal\n0–14s: photoreal, continuous near-fixed frontal landscape full-body; no cuts. Two adult Chinese opera actors: dual-saber S left, spear P right. S jumps 4×; P jumps before S's third; 2 left-hand spear releases; 1 swap. End mid-action.\n\n2. Reference Roles\nClay: space, blocking, contact/support, camera progression; motion only. No appearance image.\n\n3. Invariants\nSimilar height; S slim, long-limbed, taller headdress; P broad-torsoed. Preserve identities, sides, weapon ownership/attachments through occlusion.\nS: black hat, red pompoms, silver-white curls, blue ear patches; no hair/bun. Pale face, dark brows/eyes, red eyes/lips, closed mouth. Two long flexible plumes: red sleeves, bl…"
              }
            }
          },
          "wan30": {
            "id": "wan30",
            "label": "Wan 3.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-opera-l1-43197fa4.mp4",
                  "poster": "assets/media/downstream/proxy-opera-l1-43197fa4.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "43197fa4b68c"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/opera-l1-wan30.mp4",
                  "poster": "assets/media/downstream/opera-l1-wan30.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "Source interval [0, 14) s; local interval [0, 14) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nCreate a photorealistic Chinese opera martial performance on a simple, physically cons…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-opera-l2-04ee3deb.mp4",
                  "poster": "assets/media/downstream/proxy-opera-l2-04ee3deb.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "04ee3debac84"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/opera-l2-wan30.mp4",
                  "poster": "assets/media/downstream/opera-l2-wan30.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "Source interval [0, 14) s; local interval [0, 14) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nCreate a photorealistic Chinese opera stage performance with exactly two adult perform…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-opera-l3-e1302e53.mp4",
                  "poster": "assets/media/downstream/proxy-opera-l3-e1302e53.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "e1302e53c47e"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/opera-l3-wan30.mp4",
                  "poster": "assets/media/downstream/opera-l3-wan30.webp",
                  "duration": 14.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "Source interval [0, 14) s; local interval [0, 14) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nRender a photorealistic Chinese opera martial performance on a simple, physically cons…"
              }
            }
          }
        }
      },
      {
        "id": "factory",
        "modality": "V2C",
        "title": "Robotic vehicle assembly line",
        "short_title": "Robotic Assembly",
        "domain": "Industrial multi-arm coordination",
        "summary": "Multiple articulated orange robotic arms converge around a centrally advancing car chassis along a multi-station line.",
        "tradeoff_callout": "Matches Paper Figure 7(c) & Figure 11(c): L1 blockout volumes convey conveyor progression and overhead camera sweep while leaving metallic reflections and welding bay details open; L3 locks multi-joint robot arms and body-in-white framing.",
        "source_ref": {
          "kind": "video",
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/factory/reference.mp4",
          "poster": "assets/media/factory/reference.webp"
        },
        "backends": {
          "seedance25": {
            "id": "seedance25",
            "label": "Seedance 2.5",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-factory-l1-702a4404.mp4",
                  "poster": "assets/media/downstream/proxy-factory-l1-702a4404.webp",
                  "duration": 13.8,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "702a44040d5c"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/factory-l1-seedance25.mp4",
                  "poster": "assets/media/downstream/factory-l1-seedance25.webp",
                  "duration": 14.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nCreate a photorealistic industrial film of an automated automotive body assembly line: orange articulated industrial robots surround a bare silver vehicle body held on a central production fixture. Preserve the machinery's specific construction, densely layered factory setting, changing arm configurations, vehicle-body movement, and source photography. Show real manufactured equipment operating at industrial scale, not miniature machinery or textured block models.\n\n2. Reference Roles\nUse the bound clay video as the spatial and temporal guide for the central production route, separate moving equipment groups, support locations, foreground obstructions, camera compositions, and op…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-factory-l2-271d79df.mp4",
                  "poster": "assets/media/downstream/proxy-factory-l2-271d79df.webp",
                  "duration": 13.8,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "271d79df08ca"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/factory-l2-seedance25.mp4",
                  "poster": "assets/media/downstream/factory-l2-seedance25.webp",
                  "duration": 14.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nCreate a photorealistic industrial film of an automated automotive body assembly line: orange articulated industrial robots surround a bare silver vehicle body held on a central production fixture. Preserve the machinery's specific construction, densely layered factory setting, changing arm configurations, vehicle-body movement, and source photography. Show real manufactured equipment operating at industrial scale, not miniature machinery or textured block models.\n\n2. Reference Roles\nUse the bound clay video to guide the vehicle route, robot placement, articulated approach and clearance phases, carrier support, fixture relationships, camera compositions, and shot sequence. Its v…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-factory-l3-8d7f6e1b.mp4",
                  "poster": "assets/media/downstream/proxy-factory-l3-8d7f6e1b.webp",
                  "duration": 13.8,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "8d7f6e1b27f9"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/factory-l3-seedance25.mp4",
                  "poster": "assets/media/downstream/factory-l3-seedance25.webp",
                  "duration": 14.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nCreate a photorealistic industrial film of an automated automotive body assembly line: orange articulated industrial robots surround a bare silver vehicle body held on a central production fixture. Preserve the machinery's specific construction, densely layered factory setting, changing arm configurations, vehicle-body movement, and source photography. Show real manufactured equipment operating at industrial scale, not miniature machinery or textured block models.\n\n2. Reference Roles\nUse the bound detailed clay video to guide visible robot assemblies, body-shell support, fixture locations, service connections, moving-part relationships, occlusion, camera compositions, and operat…"
              }
            }
          },
          "minimax-h3": {
            "id": "minimax-h3",
            "label": "MiniMax H3",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-factory-l1-89ccab4d.mp4",
                  "poster": "assets/media/downstream/proxy-factory-l1-89ccab4d.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "89ccab4d7eca"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/factory-l1-minimax-h3.mp4",
                  "poster": "assets/media/downstream/factory-l1-minimax-h3.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "Source 0–13s; local 0–13s. Follow clay layout, blocking, contacts/occlusion, camera, cuts and event timing. Text supplies photographic appearance and natural performance. Original speed; no replay, extension or padding.\n\n\n1. Film Goal\nPhotorealistic industrial film: orange articulated robots surround a bare silver vehicle body on a central fixture in a dense, enclosed automotive assembly factory. Preserve machinery construction, changing arm poses, supported body motion and source photography. Show full-scale manufactured equipment throughout, never miniatures or textured blocks.\n\n2. Reference Roles\nBound clay video guides layout, relative placement/scale, blocking/routes, orientation, entra…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-factory-l2-dd504493.mp4",
                  "poster": "assets/media/downstream/proxy-factory-l2-dd504493.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "dd5044932221"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/factory-l2-minimax-h3.mp4",
                  "poster": "assets/media/downstream/factory-l2-minimax-h3.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "1. Film Goal\nPhotoreal industrial film: orange articulated robots surround a bare silver vehicle body on a central fixture in a dense factory. Preserve specific machinery construction, changing arm poses, supported body movement and source photography; full-scale manufactured equipment, not miniatures or blocks. Exactly 13 seconds; end at the cropped reference endpoint, no stretching, padding or late acceleration.\n\n2. Reference Roles\nClay guides layout, scale, robot positions/routes, body motion/orientation, occlusion, contact/support and camera position, height, direction, framing, movement and cuts. Preserve spatial/camera progression: side-oblique, centered-body, elevated-cell views, not …"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-factory-l3-253a6d79.mp4",
                  "poster": "assets/media/downstream/proxy-factory-l3-253a6d79.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "253a6d79423a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/factory-l3-minimax-h3.mp4",
                  "poster": "assets/media/downstream/factory-l3-minimax-h3.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "1. Film Goal\nPhotoreal industrial automotive assembly: orange articulated robots surround a bare silver body on a central fixture in a dense, enclosed factory; yellow fixtures. Preserve construction, arm changes, supported body motion and source photography. Full-scale manufactured machinery, not miniatures or textured blocks. Exactly 13 seconds at original speed; end at cropped reference state, no padding or accelerated completion.\n\n2. Reference Roles\nClay governs layout, scale, robot placement/routes/orientation, occlusion, contact/support, assemblies, fixtures, service connections, moving-part relations and phases; camera position, height, direction, framing, path and cuts. Clay guides sp…"
              }
            }
          },
          "wan30": {
            "id": "wan30",
            "label": "Wan 3.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-factory-l1-89ccab4d.mp4",
                  "poster": "assets/media/downstream/proxy-factory-l1-89ccab4d.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "89ccab4d7eca"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/factory-l1-wan30.mp4",
                  "poster": "assets/media/downstream/factory-l1-wan30.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "Source interval [0, 13) s; local interval [0, 13) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nCreate a photorealistic industrial automotive body-assembly environment with orange ar…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-factory-l2-dd504493.mp4",
                  "poster": "assets/media/downstream/proxy-factory-l2-dd504493.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "dd5044932221"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/factory-l2-wan30.mp4",
                  "poster": "assets/media/downstream/factory-l2-wan30.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "Source interval [0, 13) s; local interval [0, 13) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nCreate a photorealistic industrial film of an automated automotive body assembly line,…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-factory-l3-253a6d79.mp4",
                  "poster": "assets/media/downstream/proxy-factory-l3-253a6d79.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "253a6d79423a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/factory-l3-wan30.mp4",
                  "poster": "assets/media/downstream/factory-l3-wan30.webp",
                  "duration": 13.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "Source interval [0, 13) s; local interval [0, 13) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nCreate a photorealistic industrial automotive body-assembly film showing real manufact…"
              }
            }
          }
        }
      },
      {
        "id": "roadster",
        "modality": "I2C",
        "title": "Showroom roadster turntable",
        "short_title": "Showroom Roadster",
        "domain": "Product rotation & rigid 3D consistency",
        "summary": "A black convertible rotates smoothly on a circular showroom platform from rear three-quarter view to side profile.",
        "tradeoff_callout": "Matches Stage I Case #1: L1's rotating bounding mass lets backends synthesize realistic automotive clearcoat reflections and studio spotlights; L3 locks wheel spokes, windshield frame, and body creases.",
        "source_ref": {
          "kind": "image",
          "src": "assets/media/roadster/reference-1.webp"
        },
        "backends": {
          "seedance25": {
            "id": "seedance25",
            "label": "Seedance 2.5",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-roadster-l1-ef347b2a.mp4",
                  "poster": "assets/media/downstream/proxy-roadster-l1-ef347b2a.webp",
                  "duration": 17.8,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "ef347b2a7924"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/roadster-l1-seedance25.mp4",
                  "poster": "assets/media/downstream/roadster-l1-seedance25.webp",
                  "duration": 18.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nCreate a photorealistic vehicle-showcase film of one specific low, wide, long-wheelbase black BMW two-door convertible, with its fabric soft top fully closed, carried by a silver circular turntable in a dark gray indoor showroom. Show the complete car progressing from an initial rear three-quarter view through a centered rear view and the opposite rear three-quarter view to an almost complete side view, front left and rear right. Use one continuous shot with a completely fixed camera, realistic automotive surfaces, stable neutral studio lighting, and no people. The finished photographic appearance must exist from the first frame through the last, without a clay-to-real transitio…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-roadster-l2-2816f6b9.mp4",
                  "poster": "assets/media/downstream/proxy-roadster-l2-2816f6b9.webp",
                  "duration": 17.8,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "2816f6b9f38d"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/roadster-l2-seedance25.mp4",
                  "poster": "assets/media/downstream/roadster-l2-seedance25.webp",
                  "duration": 18.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nCreate a photorealistic vehicle-showcase film of one specific low, wide, long-wheelbase black BMW two-door convertible, with its fabric soft top fully closed, carried by a silver circular turntable in a dark gray indoor showroom. Show the complete car progressing from an initial rear three-quarter view through a centered rear view and the opposite rear three-quarter view to an almost complete side view, front left and rear right. Use one continuous shot with a completely fixed camera, realistic automotive surfaces, stable neutral studio lighting, and no people. The finished photographic appearance must exist from the first frame through the last, without a clay-to-real transitio…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-roadster-l3-86a4575b.mp4",
                  "poster": "assets/media/downstream/proxy-roadster-l3-86a4575b.webp",
                  "duration": 17.8,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "86a4575ba3bf"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/roadster-l3-seedance25.mp4",
                  "poster": "assets/media/downstream/roadster-l3-seedance25.webp",
                  "duration": 18.042,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "1. Film Goal\nCreate a photorealistic vehicle-showcase film of one specific low, wide, long-wheelbase black BMW two-door convertible, with its fabric soft top fully closed, carried by a silver circular turntable in a dark gray indoor showroom. Show the complete car progressing from an initial rear three-quarter view through a centered rear view and the opposite rear three-quarter view to an almost complete side view, front left and rear right. Use one continuous shot with a completely fixed camera, realistic automotive surfaces, stable neutral studio lighting, and no people. The finished photographic appearance must exist from the first frame through the last, without a clay-to-real transitio…"
              }
            }
          },
          "minimax-h3": {
            "id": "minimax-h3",
            "label": "MiniMax H3",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-roadster-l1-1ec57ea3.mp4",
                  "poster": "assets/media/downstream/proxy-roadster-l1-1ec57ea3.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "1ec57ea36b68"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/roadster-l1-minimax-h3.mp4",
                  "poster": "assets/media/downstream/roadster-l1-minimax-h3.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "This segment covers source 0–12s; local time is 0–12s. Strictly follow the clay reference for layout, entity count and spatial occupancy, blocking, routes and orientation, contact/support and occlusion, camera framing and movement, shot cuts and event timing. Text adds photographic appearance and local natural performance; reconstructed anatomy and materials must preserve those spatial, motion and timing relationships. Follow reference speed: no added cuts, replay or tail padding.\n\nPhotographic scene\nOne glossy black BMW two-door convertible, charcoal fabric top closed, on a silver showroom turntable. Car and showroom are photographic from frame one; geometry respects reference occupancy/cle…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-roadster-l2-3ed97105.mp4",
                  "poster": "assets/media/downstream/proxy-roadster-l2-3ed97105.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "3ed97105dc2d"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/roadster-l2-minimax-h3.mp4",
                  "poster": "assets/media/downstream/roadster-l2-minimax-h3.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "This segment covers source 0–12s; local time is 0–12s. Strictly follow the clay reference for layout, entity count and spatial occupancy, blocking, routes and orientation, contact/support and occlusion, camera framing and movement, shot cuts and event timing. Text adds photographic appearance and local natural performance; reconstructed anatomy and materials must preserve those spatial, motion and timing relationships. Follow reference speed: no added cuts, replay or tail padding.\n\nScene and camera\nPhotographic realism from the first frame: one glossy-black, low, wide-bodied, long-wheelbase BMW two-door convertible with its charcoal fabric roof closed, centered on a silver rotating turntable…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-roadster-l3-f124be53.mp4",
                  "poster": "assets/media/downstream/proxy-roadster-l3-f124be53.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "f124be53170a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/roadster-l3-minimax-h3.mp4",
                  "poster": "assets/media/downstream/roadster-l3-minimax-h3.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 548
                },
                "prompt_excerpt": "This segment covers source 0–12s; local time is 0–12s. Strictly follow the clay reference for layout, entity count and spatial occupancy, blocking, routes and orientation, contact/support and occlusion, camera framing and movement, shot cuts and event timing. Text adds photographic appearance and local natural performance; reconstructed anatomy and materials must preserve those spatial, motion and timing relationships. Follow reference speed: no added cuts, replay or tail padding.\n\nPhotographic scene\nOne glossy-black BMW two-door convertible, fabric roof closed, on a silver rotating showroom platform against a medium-dark-gray wall, near-black floor. Full photographic materials and functiona…"
              }
            }
          },
          "wan30": {
            "id": "wan30",
            "label": "Wan 3.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-roadster-l1-1ec57ea3.mp4",
                  "poster": "assets/media/downstream/proxy-roadster-l1-1ec57ea3.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "1ec57ea36b68"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/roadster-l1-wan30.mp4",
                  "poster": "assets/media/downstream/roadster-l1-wan30.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "===== part_00 | source [0, 13) s | local [0, 13) s =====\nSource interval [0, 13) s; local interval [0, 13) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nCreate a photorealistic autom…"
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-roadster-l2-3ed97105.mp4",
                  "poster": "assets/media/downstream/proxy-roadster-l2-3ed97105.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "3ed97105dc2d"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/roadster-l2-wan30.mp4",
                  "poster": "assets/media/downstream/roadster-l2-wan30.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "===== part_00 | source [0, 13) s | local [0, 13) s =====\nSource interval [0, 13) s; local interval [0, 13) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm Appearance\nCreate a photorealistic autom…"
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/proxy-roadster-l3-f124be53.mp4",
                  "poster": "assets/media/downstream/proxy-roadster-l3-f124be53.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 540,
                  "sha256_prefix": "f124be53170a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/roadster-l3-wan30.mp4",
                  "poster": "assets/media/downstream/roadster-l3-wan30.webp",
                  "duration": 17.0,
                  "width": 960,
                  "height": 540
                },
                "prompt_excerpt": "===== part_00 | source [0, 13) s | local [0, 13) s =====\nSource interval [0, 13) s; local interval [0, 13) s. Video 1 is the sole authority for layout, entity blocking and root paths, camera position/framing/movement, cuts, event order and exact event timing. Reconstruct only the current clip at original speed. The text below supplies appearance, materials, light and natural performance; it must not override the reference or add a competing shot plan. Interpret action details only where their corresponding action/state is visible in Video 1. Do not replay a full story, invent missing events, add a cut, extend, pad or speed up the discarded tail.\n\nFilm appearance\nCreate a fully photorealistic…"
              }
            }
          }
        }
      },
      {
        "id": "street-dance",
        "benchmark_scene": "i2c_case0034",
        "modality": "I2C",
        "title": "Street dance",
        "short_title": "Street dance",
        "domain": "Multi-subject choreography",
        "summary": "Multiple dancers perform synchronized street choreography along a historic pedestrian avenue.",
        "tradeoff_callout": "4-backend mean: L1→L3 shifts Proxy Fidelity R from 4.63 to 4.21 while Perceptual Realism Q3 drops sharply from 4.25 to 2.50 — L1 blockouts unlock fluid human motion without detailed character meshes, whereas L3 induces stiff CG articulation.",
        "finding_tag": "Finding 5",
        "level_summary_scores": {
          "R": [
            4.62,
            4.27,
            4.21
          ],
          "Q3": [
            4.25,
            4.0,
            2.5
          ]
        },
        "source_ref": {
          "kind": "text",
          "text": "Benchmark task i2c_case0034 (Multi-subject choreography) · 4 video backends × L1–L3"
        },
        "backends": {
          "seedance25": {
            "id": "seedance25",
            "label": "Seedance 2.5",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/8bdb24dc7065.mp4",
                  "poster": "assets/media/showcases/v2v_models/8bdb24dc7065.jpg",
                  "duration": 22.7,
                  "sha256_prefix": "8bdb24dc7065"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/3420f182bf3b.mp4",
                  "poster": "assets/media/showcases/v2v_models/3420f182bf3b.jpg",
                  "duration": 23.04,
                  "sha256_prefix": "3420f182bf3b"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 4.5,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 4.5,
                  "R": 4.93
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L1 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/68281c16dd4b.mp4",
                  "poster": "assets/media/showcases/v2v_models/68281c16dd4b.jpg",
                  "duration": 22.7,
                  "sha256_prefix": "68281c16dd4b"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/fea668350be9.mp4",
                  "poster": "assets/media/showcases/v2v_models/fea668350be9.jpg",
                  "duration": 23.04,
                  "sha256_prefix": "fea668350be9"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 4.5,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.5,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 4.5,
                  "R": 4.79
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L2 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/85f5b4364298.mp4",
                  "poster": "assets/media/showcases/v2v_models/85f5b4364298.jpg",
                  "duration": 22.7,
                  "sha256_prefix": "85f5b4364298"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/b5a0463c1ec0.mp4",
                  "poster": "assets/media/showcases/v2v_models/b5a0463c1ec0.jpg",
                  "duration": 23.04,
                  "sha256_prefix": "b5a0463c1ec0"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 4.0,
                  "R3": 4.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.0,
                  "Q1": 3.5,
                  "Q2": 5.0,
                  "Q3": 1.5,
                  "R": 4.71
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L3 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              }
            }
          },
          "kling40": {
            "id": "kling40",
            "label": "Kling 4.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/d3bac2c0fdab.mp4",
                  "poster": "assets/media/showcases/v2v_models/d3bac2c0fdab.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "d3bac2c0fdab"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/5e5309efd576.mp4",
                  "poster": "assets/media/showcases/v2v_models/5e5309efd576.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "5e5309efd576"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.5,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 5.0
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L1 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ee33ab9ea20a.mp4",
                  "poster": "assets/media/showcases/v2v_models/ee33ab9ea20a.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "ee33ab9ea20a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/9dfc82c35496.mp4",
                  "poster": "assets/media/showcases/v2v_models/9dfc82c35496.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "9dfc82c35496"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 3.5,
                  "R5": 3.5,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.5,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 3.5,
                  "R": 4.57
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L2 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/13c5a26c9daa.mp4",
                  "poster": "assets/media/showcases/v2v_models/13c5a26c9daa.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "13c5a26c9daa"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/fa1d50a1769d.mp4",
                  "poster": "assets/media/showcases/v2v_models/fa1d50a1769d.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "fa1d50a1769d"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 3.5,
                  "R3": 3.5,
                  "R4": 5.0,
                  "R5": 3.0,
                  "R6": 3.5,
                  "R7": 3.5,
                  "IF": 3.0,
                  "Q1": 3.5,
                  "Q2": 4.0,
                  "Q3": 2.5,
                  "R": 3.71
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L3 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              }
            }
          },
          "minimax-h3": {
            "id": "minimax-h3",
            "label": "MiniMax H3",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/d3bac2c0fdab.mp4",
                  "poster": "assets/media/showcases/v2v_models/d3bac2c0fdab.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "d3bac2c0fdab"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/c7d82fcc7a98.mp4",
                  "poster": "assets/media/showcases/v2v_models/c7d82fcc7a98.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "c7d82fcc7a98"
                },
                "scores": {
                  "R1": 3.5,
                  "R2": 4.0,
                  "R3": 3.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 3.0,
                  "R7": 5.0,
                  "IF": 3.5,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.07
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L1 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ee33ab9ea20a.mp4",
                  "poster": "assets/media/showcases/v2v_models/ee33ab9ea20a.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "ee33ab9ea20a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/13e7ee9dd354.mp4",
                  "poster": "assets/media/showcases/v2v_models/13e7ee9dd354.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "13e7ee9dd354"
                },
                "scores": {
                  "R1": 3.0,
                  "R2": 4.0,
                  "R3": 3.0,
                  "R4": 3.0,
                  "R5": 4.0,
                  "R6": 3.5,
                  "R7": 3.0,
                  "IF": 3.5,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 3.36
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L2 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/13c5a26c9daa.mp4",
                  "poster": "assets/media/showcases/v2v_models/13c5a26c9daa.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "13c5a26c9daa"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/2e0a0b8e8f21.mp4",
                  "poster": "assets/media/showcases/v2v_models/2e0a0b8e8f21.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "2e0a0b8e8f21"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 4.0,
                  "R3": 3.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 3.5,
                  "R7": 5.0,
                  "IF": 3.0,
                  "Q1": 4.0,
                  "Q2": 4.0,
                  "Q3": 2.0,
                  "R": 4.21
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L3 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              }
            }
          },
          "wan30": {
            "id": "wan30",
            "label": "Wan 3.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/d3bac2c0fdab.mp4",
                  "poster": "assets/media/showcases/v2v_models/d3bac2c0fdab.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "d3bac2c0fdab"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/3dbb472a49bd.mp4",
                  "poster": "assets/media/showcases/v2v_models/3dbb472a49bd.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "3dbb472a49bd"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 3.0,
                  "R3": 3.5,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.5,
                  "Q2": 5.0,
                  "Q3": 4.5,
                  "R": 4.5
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L1 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ee33ab9ea20a.mp4",
                  "poster": "assets/media/showcases/v2v_models/ee33ab9ea20a.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "ee33ab9ea20a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/1854fba8b47c.mp4",
                  "poster": "assets/media/showcases/v2v_models/1854fba8b47c.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "1854fba8b47c"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 4.0,
                  "R3": 3.5,
                  "R4": 4.5,
                  "R5": 5.0,
                  "R6": 3.5,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.5,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.36
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L2 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/13c5a26c9daa.mp4",
                  "poster": "assets/media/showcases/v2v_models/13c5a26c9daa.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "13c5a26c9daa"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/a06641def1e7.mp4",
                  "poster": "assets/media/showcases/v2v_models/a06641def1e7.jpg",
                  "duration": 22.0,
                  "sha256_prefix": "a06641def1e7"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 4.0,
                  "R3": 4.0,
                  "R4": 4.0,
                  "R5": 4.0,
                  "R6": 3.5,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.5,
                  "Q2": 4.0,
                  "Q3": 4.0,
                  "R": 4.21
                },
                "prompt_excerpt": "Benchmark case i2c_case0034 · L3 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              }
            }
          }
        }
      },
      {
        "id": "kitchen-walkthrough",
        "benchmark_scene": "i2c_case0053",
        "modality": "I2C",
        "title": "Kitchen walkthrough",
        "short_title": "Kitchen walkthrough",
        "domain": "Architectural camera trajectory",
        "summary": "Continuous first-person camera orbit walking around a sunlit modern kitchen island and cabinetry.",
        "tradeoff_callout": "4-backend mean: L1→L3 raises Proxy Fidelity R from 4.59 to 4.84 while Realism Q3 eases from 4.25 to 3.88 — rigid architectural scenes tolerate higher geometric detail much better than articulated human motion.",
        "finding_tag": "Finding 5",
        "level_summary_scores": {
          "R": [
            4.59,
            4.93,
            4.84
          ],
          "Q3": [
            4.25,
            4.12,
            3.88
          ]
        },
        "source_ref": {
          "kind": "text",
          "text": "Benchmark task i2c_case0053 (Architectural camera trajectory) · 4 video backends × L1–L3"
        },
        "backends": {
          "seedance25": {
            "id": "seedance25",
            "label": "Seedance 2.5",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/e4305c34dd3d.mp4",
                  "poster": "assets/media/showcases/v2v_models/e4305c34dd3d.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "e4305c34dd3d"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/889b788f49cb.mp4",
                  "poster": "assets/media/showcases/v2v_models/889b788f49cb.jpg",
                  "duration": 11.04,
                  "sha256_prefix": "889b788f49cb"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 4.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.57
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L1 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ac75d48f5041.mp4",
                  "poster": "assets/media/showcases/v2v_models/ac75d48f5041.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "ac75d48f5041"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/cb432b6d7194.mp4",
                  "poster": "assets/media/showcases/v2v_models/cb432b6d7194.jpg",
                  "duration": 11.04,
                  "sha256_prefix": "cb432b6d7194"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 5.0
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L2 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/95fa6b15d331.mp4",
                  "poster": "assets/media/showcases/v2v_models/95fa6b15d331.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "95fa6b15d331"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/8587872a37e9.mp4",
                  "poster": "assets/media/showcases/v2v_models/8587872a37e9.jpg",
                  "duration": 11.04,
                  "sha256_prefix": "8587872a37e9"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 4.0,
                  "Q3": 4.0,
                  "R": 5.0
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L3 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              }
            }
          },
          "kling40": {
            "id": "kling40",
            "label": "Kling 4.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/039e1757f2d6.mp4",
                  "poster": "assets/media/showcases/v2v_models/039e1757f2d6.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "039e1757f2d6"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/397fb3c403c2.mp4",
                  "poster": "assets/media/showcases/v2v_models/397fb3c403c2.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "397fb3c403c2"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 4.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 5.0,
                  "Q3": 4.5,
                  "R": 4.71
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L1 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/cc1e47f86c09.mp4",
                  "poster": "assets/media/showcases/v2v_models/cc1e47f86c09.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "cc1e47f86c09"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/b42a0957cafe.mp4",
                  "poster": "assets/media/showcases/v2v_models/b42a0957cafe.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "b42a0957cafe"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 4.5,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.79
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L2 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/5a84dff7f250.mp4",
                  "poster": "assets/media/showcases/v2v_models/5a84dff7f250.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "5a84dff7f250"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/8a6fca4128fb.mp4",
                  "poster": "assets/media/showcases/v2v_models/8a6fca4128fb.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "8a6fca4128fb"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 4.5,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.79
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L3 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              }
            }
          },
          "minimax-h3": {
            "id": "minimax-h3",
            "label": "MiniMax H3",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/039e1757f2d6.mp4",
                  "poster": "assets/media/showcases/v2v_models/039e1757f2d6.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "039e1757f2d6"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/374424f32848.mp4",
                  "poster": "assets/media/showcases/v2v_models/374424f32848.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "374424f32848"
                },
                "scores": {
                  "R1": 3.0,
                  "R2": 3.5,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.5,
                  "Q1": 5.0,
                  "Q2": 4.5,
                  "Q3": 4.0,
                  "R": 4.36
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L1 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ac75d48f5041.mp4",
                  "poster": "assets/media/showcases/v2v_models/ac75d48f5041.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "ac75d48f5041"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/609fe338f155.mp4",
                  "poster": "assets/media/showcases/v2v_models/609fe338f155.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "609fe338f155"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 4.5,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.93
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L2 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/5a84dff7f250.mp4",
                  "poster": "assets/media/showcases/v2v_models/5a84dff7f250.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "5a84dff7f250"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/65881ffd080d.mp4",
                  "poster": "assets/media/showcases/v2v_models/65881ffd080d.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "65881ffd080d"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 4.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 4.5,
                  "Q3": 3.5,
                  "R": 4.57
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L3 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              }
            }
          },
          "wan30": {
            "id": "wan30",
            "label": "Wan 3.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/e4305c34dd3d.mp4",
                  "poster": "assets/media/showcases/v2v_models/e4305c34dd3d.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "e4305c34dd3d"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/8a3fa79b1b2a.mp4",
                  "poster": "assets/media/showcases/v2v_models/8a3fa79b1b2a.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "8a3fa79b1b2a"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 4.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 4.0,
                  "Q3": 4.5,
                  "R": 4.71
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L1 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ac75d48f5041.mp4",
                  "poster": "assets/media/showcases/v2v_models/ac75d48f5041.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "ac75d48f5041"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/150d8fdd4d09.mp4",
                  "poster": "assets/media/showcases/v2v_models/150d8fdd4d09.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "150d8fdd4d09"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 4.5,
                  "Q3": 4.5,
                  "R": 5.0
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L2 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/95fa6b15d331.mp4",
                  "poster": "assets/media/showcases/v2v_models/95fa6b15d331.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "95fa6b15d331"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/6eaa7f38baa6.mp4",
                  "poster": "assets/media/showcases/v2v_models/6eaa7f38baa6.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "6eaa7f38baa6"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 5.0
                },
                "prompt_excerpt": "Benchmark case i2c_case0053 · L3 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              }
            }
          }
        }
      },
      {
        "id": "highway-crash",
        "benchmark_scene": "ed_case_0013",
        "modality": "V2C",
        "title": "Highway crash",
        "short_title": "Highway crash",
        "domain": "Rigid-body collision dynamics",
        "summary": "A detached pickup wheel triggers a multi-vehicle chain collision and rollover along a multi-lane highway.",
        "tradeoff_callout": "4-backend mean: L1→L3 keeps Trajectory & Event Fidelity R high (4.77 → 4.84) while Perceptual Realism Q3 plunges from 3.75 to 1.75 as dense rigid-body keyframes leak synthetic CG crash shading into downstream synthesis.",
        "finding_tag": "Finding 5",
        "level_summary_scores": {
          "R": [
            4.77,
            4.71,
            4.84
          ],
          "Q3": [
            3.75,
            2.75,
            1.75
          ]
        },
        "source_ref": {
          "kind": "text",
          "text": "Benchmark task ed_case_0013 (Rigid-body collision dynamics) · 4 video backends × L1–L3"
        },
        "backends": {
          "seedance25": {
            "id": "seedance25",
            "label": "Seedance 2.5",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ff880d37888a.mp4",
                  "poster": "assets/media/showcases/v2v_models/ff880d37888a.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "ff880d37888a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/acc66a57fde5.mp4",
                  "poster": "assets/media/showcases/v2v_models/acc66a57fde5.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "acc66a57fde5"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.86
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L1 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/414f130ee11b.mp4",
                  "poster": "assets/media/showcases/v2v_models/414f130ee11b.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "414f130ee11b"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ba0684c1e26d.mp4",
                  "poster": "assets/media/showcases/v2v_models/ba0684c1e26d.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "ba0684c1e26d"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 1.5,
                  "R": 5.0
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L2 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/7441646716f0.mp4",
                  "poster": "assets/media/showcases/v2v_models/7441646716f0.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "7441646716f0"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/df6132917902.mp4",
                  "poster": "assets/media/showcases/v2v_models/df6132917902.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "df6132917902"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.5,
                  "Q1": 3.5,
                  "Q2": 5.0,
                  "Q3": 2.5,
                  "R": 5.0
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L3 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              }
            }
          },
          "kling40": {
            "id": "kling40",
            "label": "Kling 4.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ff880d37888a.mp4",
                  "poster": "assets/media/showcases/v2v_models/ff880d37888a.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "ff880d37888a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/447f47c727fa.mp4",
                  "poster": "assets/media/showcases/v2v_models/447f47c727fa.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "447f47c727fa"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 3.5,
                  "R6": 3.0,
                  "R7": 5.0,
                  "IF": 3.5,
                  "Q1": 3.5,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.36
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L1 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/414f130ee11b.mp4",
                  "poster": "assets/media/showcases/v2v_models/414f130ee11b.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "414f130ee11b"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/807235c75a82.mp4",
                  "poster": "assets/media/showcases/v2v_models/807235c75a82.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "807235c75a82"
                },
                "scores": {
                  "R1": 3.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 3.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.0,
                  "Q1": 3.5,
                  "Q2": 5.0,
                  "Q3": 4.5,
                  "R": 4.29
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L2 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/7441646716f0.mp4",
                  "poster": "assets/media/showcases/v2v_models/7441646716f0.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "7441646716f0"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/c8cba193da6f.mp4",
                  "poster": "assets/media/showcases/v2v_models/c8cba193da6f.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "c8cba193da6f"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 4.5,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 4.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 1.0,
                  "R": 4.64
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L3 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              }
            }
          },
          "minimax-h3": {
            "id": "minimax-h3",
            "label": "MiniMax H3",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ff880d37888a.mp4",
                  "poster": "assets/media/showcases/v2v_models/ff880d37888a.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "ff880d37888a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/452491a9e1d7.mp4",
                  "poster": "assets/media/showcases/v2v_models/452491a9e1d7.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "452491a9e1d7"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 3.5,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.86
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L1 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/414f130ee11b.mp4",
                  "poster": "assets/media/showcases/v2v_models/414f130ee11b.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "414f130ee11b"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/a6ad1b670785.mp4",
                  "poster": "assets/media/showcases/v2v_models/a6ad1b670785.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "a6ad1b670785"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 4.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 4.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.5,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 2.0,
                  "R": 4.57
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L2 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/7441646716f0.mp4",
                  "poster": "assets/media/showcases/v2v_models/7441646716f0.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "7441646716f0"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/0a119fc54b39.mp4",
                  "poster": "assets/media/showcases/v2v_models/0a119fc54b39.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "0a119fc54b39"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 4.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 1.0,
                  "R": 4.71
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L3 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              }
            }
          },
          "wan30": {
            "id": "wan30",
            "label": "Wan 3.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ff880d37888a.mp4",
                  "poster": "assets/media/showcases/v2v_models/ff880d37888a.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "ff880d37888a"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/13fd0c85dcdc.mp4",
                  "poster": "assets/media/showcases/v2v_models/13fd0c85dcdc.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "13fd0c85dcdc"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 3.0,
                  "R": 5.0
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L1 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/414f130ee11b.mp4",
                  "poster": "assets/media/showcases/v2v_models/414f130ee11b.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "414f130ee11b"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/dccde0ec0747.mp4",
                  "poster": "assets/media/showcases/v2v_models/dccde0ec0747.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "dccde0ec0747"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 3.0,
                  "R": 5.0
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L2 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/7441646716f0.mp4",
                  "poster": "assets/media/showcases/v2v_models/7441646716f0.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "7441646716f0"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/816f5787032e.mp4",
                  "poster": "assets/media/showcases/v2v_models/816f5787032e.jpg",
                  "duration": 14.0,
                  "sha256_prefix": "816f5787032e"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.5,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 2.5,
                  "R": 5.0
                },
                "prompt_excerpt": "Benchmark case ed_case_0013 · L3 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              }
            }
          }
        }
      },
      {
        "id": "viscous-pouring",
        "benchmark_scene": "i2c_case0018",
        "modality": "V2C",
        "title": "Viscous pouring",
        "short_title": "Viscous pouring",
        "domain": "Continuum & fluid pouring",
        "summary": "Thick crimson viscous material pours steadily from above, coiling and folding onto a studio surface.",
        "tradeoff_callout": "4-backend mean: L1→L3 increases Fidelity R from 4.66 to 4.79 while Realism Q3 moves from 4.38 to 3.50 — coarse L1 volume proxies let video generators synthesize glossy, physically convincing fluid rheology.",
        "finding_tag": "Finding 5",
        "level_summary_scores": {
          "R": [
            4.66,
            4.7,
            4.79
          ],
          "Q3": [
            4.38,
            3.62,
            3.5
          ]
        },
        "source_ref": {
          "kind": "text",
          "text": "Benchmark task i2c_case0018 (Continuum & fluid pouring) · 4 video backends × L1–L3"
        },
        "backends": {
          "seedance25": {
            "id": "seedance25",
            "label": "Seedance 2.5",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/78c89fab5066.mp4",
                  "poster": "assets/media/showcases/v2v_models/78c89fab5066.jpg",
                  "duration": 11.5,
                  "sha256_prefix": "78c89fab5066"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/4fc19ef66375.mp4",
                  "poster": "assets/media/showcases/v2v_models/4fc19ef66375.jpg",
                  "duration": 12.04,
                  "sha256_prefix": "4fc19ef66375"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 5.0,
                  "Q2": 5.0,
                  "Q3": 4.5,
                  "R": 4.71
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L1 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/0fc9bbcd60ea.mp4",
                  "poster": "assets/media/showcases/v2v_models/0fc9bbcd60ea.jpg",
                  "duration": 11.5,
                  "sha256_prefix": "0fc9bbcd60ea"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/e5a3d0d41dc2.mp4",
                  "poster": "assets/media/showcases/v2v_models/e5a3d0d41dc2.jpg",
                  "duration": 12.04,
                  "sha256_prefix": "e5a3d0d41dc2"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 4.5,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 3.5,
                  "R": 4.79
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L2 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/0d10ea9b915f.mp4",
                  "poster": "assets/media/showcases/v2v_models/0d10ea9b915f.jpg",
                  "duration": 11.5,
                  "sha256_prefix": "0d10ea9b915f"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/63a31831d48c.mp4",
                  "poster": "assets/media/showcases/v2v_models/63a31831d48c.jpg",
                  "duration": 12.04,
                  "sha256_prefix": "63a31831d48c"
                },
                "scores": {
                  "R1": 4.5,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 3.0,
                  "R": 4.79
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L3 proxy by GPT-6 Astra → Seedance 2.5 (SHA-256 verified)."
              }
            }
          },
          "kling40": {
            "id": "kling40",
            "label": "Kling 4.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/bd620268baca.mp4",
                  "poster": "assets/media/showcases/v2v_models/bd620268baca.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "bd620268baca"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/f80923d016ec.mp4",
                  "poster": "assets/media/showcases/v2v_models/f80923d016ec.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "f80923d016ec"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 4.5,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.5,
                  "Q1": 4.5,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.64
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L1 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/b4e3375b9a9c.mp4",
                  "poster": "assets/media/showcases/v2v_models/b4e3375b9a9c.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "b4e3375b9a9c"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/2594ec55df27.mp4",
                  "poster": "assets/media/showcases/v2v_models/2594ec55df27.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "2594ec55df27"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 4.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 3.5,
                  "R": 4.71
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L2 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/56120f4c4705.mp4",
                  "poster": "assets/media/showcases/v2v_models/56120f4c4705.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "56120f4c4705"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/a4a355f64e58.mp4",
                  "poster": "assets/media/showcases/v2v_models/a4a355f64e58.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "a4a355f64e58"
                },
                "scores": {
                  "R1": 4.5,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 4.5,
                  "R5": 4.5,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 3.5,
                  "R": 4.79
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L3 proxy by GPT-6 Astra → Kling 4.0 (SHA-256 verified)."
              }
            }
          },
          "minimax-h3": {
            "id": "minimax-h3",
            "label": "MiniMax H3",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/bd620268baca.mp4",
                  "poster": "assets/media/showcases/v2v_models/bd620268baca.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "bd620268baca"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/96c175073b75.mp4",
                  "poster": "assets/media/showcases/v2v_models/96c175073b75.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "96c175073b75"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 4.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 4.5,
                  "R": 4.57
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L1 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/b4e3375b9a9c.mp4",
                  "poster": "assets/media/showcases/v2v_models/b4e3375b9a9c.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "b4e3375b9a9c"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/0cc05e81d738.mp4",
                  "poster": "assets/media/showcases/v2v_models/0cc05e81d738.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "0cc05e81d738"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 3.0,
                  "R5": 3.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 3.5,
                  "Q1": 3.5,
                  "Q2": 5.0,
                  "Q3": 2.5,
                  "R": 4.43
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L2 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/56120f4c4705.mp4",
                  "poster": "assets/media/showcases/v2v_models/56120f4c4705.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "56120f4c4705"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/e3c574008720.mp4",
                  "poster": "assets/media/showcases/v2v_models/e3c574008720.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "e3c574008720"
                },
                "scores": {
                  "R1": 4.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 3.5,
                  "R": 4.71
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L3 proxy by GPT-6 Astra → MiniMax H3 (SHA-256 verified)."
              }
            }
          },
          "wan30": {
            "id": "wan30",
            "label": "Wan 3.0",
            "levels": {
              "l1": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/bd620268baca.mp4",
                  "poster": "assets/media/showcases/v2v_models/bd620268baca.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "bd620268baca"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/85d414e1e27c.mp4",
                  "poster": "assets/media/showcases/v2v_models/85d414e1e27c.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "85d414e1e27c"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 4.5,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 4.5,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.0,
                  "Q2": 5.0,
                  "Q3": 4.5,
                  "R": 4.71
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L1 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              },
              "l2": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/b4e3375b9a9c.mp4",
                  "poster": "assets/media/showcases/v2v_models/b4e3375b9a9c.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "b4e3375b9a9c"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/6a425d0bcbcc.mp4",
                  "poster": "assets/media/showcases/v2v_models/6a425d0bcbcc.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "6a425d0bcbcc"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 4.0,
                  "R5": 5.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.5,
                  "Q2": 5.0,
                  "Q3": 5.0,
                  "R": 4.86
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L2 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              },
              "l3": {
                "proxy": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/56120f4c4705.mp4",
                  "poster": "assets/media/showcases/v2v_models/56120f4c4705.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "56120f4c4705"
                },
                "output": {
                  "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/v2v_models/ce0ffb888137.mp4",
                  "poster": "assets/media/showcases/v2v_models/ce0ffb888137.jpg",
                  "duration": 11.0,
                  "sha256_prefix": "ce0ffb888137"
                },
                "scores": {
                  "R1": 5.0,
                  "R2": 5.0,
                  "R3": 5.0,
                  "R4": 5.0,
                  "R5": 4.0,
                  "R6": 5.0,
                  "R7": 5.0,
                  "IF": 4.0,
                  "Q1": 4.5,
                  "Q2": 5.0,
                  "Q3": 4.0,
                  "R": 4.86
                },
                "prompt_excerpt": "Benchmark case i2c_case0018 · L3 proxy by GPT-6 Astra → Wan 3.0 (SHA-256 verified)."
              }
            }
          }
        }
      }
    ],
    "multi_agent_comparison": {
      "scene_id": "formation",
      "title": "Eight dancers · Upstream Code Agent impact on Seedance 2.5 (L2 · Structured)",
      "note": "Holding the task and video generator (Seedance 2.5 at L2) fixed while comparing proxies constructed by three code agents from the 2,016-group OSS benchmark run.",
      "entries": [
        {
          "agent_id": "gpt6",
          "agent_name": "GPT-6 Astra",
          "level": "L2",
          "backend": "Seedance 2.5",
          "proxy": {
            "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/formation/gpt6-l2.mp4",
            "poster": "assets/media/formation/gpt6-l2.webp",
            "duration": 25.0
          },
          "output": {
            "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l2.mp4",
            "poster": "assets/media/downstream/formation-l2.webp",
            "duration": 25.042
          },
          "prompt_excerpt": "1. Film Goal\nRecreate the studio dance performance as photorealistic footage of eight women, preserving their individual identities, coordinated choreography, formation changes, and frontal photographic presentation. Begin with the central performer kneeling among standing dancers, then show her rise and join the ensemble's synchronized standing routine. Maintain the pastel pink, white, and beige wardrobe, dark hair, lavender studio lighting, and recognizable dance gestures throughout. The first frame must already …"
        },
        {
          "agent_id": "opus55",
          "agent_name": "Claude Opus 5.5",
          "level": "L2",
          "backend": "Seedance 2.5",
          "proxy": {
            "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l2-opus55-proxy.mp4",
            "poster": "assets/media/downstream/formation-l2-opus55-proxy.webp",
            "duration": 25.0
          },
          "output": {
            "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l2-opus55-seedance25.mp4",
            "poster": "assets/media/downstream/formation-l2-opus55-seedance25.webp",
            "duration": 25.042
          },
          "prompt_excerpt": "1. Film Goal\nRecreate the studio dance performance as photorealistic footage of eight women, preserving their individual identities, coordinated choreography, formation changes, and frontal photographic presentation. Begin with the central performer kneeling among standing dancers, then show her rise and join the ensemble's synchronized standing routine. Maintain the pastel pink, white, and beige wardrobe, dark hair, lavender studio lighting, and recognizable dance gestures throughout. The first frame must already …"
        },
        {
          "agent_id": "qwen38max",
          "agent_name": "Qwen3.8 Max",
          "level": "L2",
          "backend": "Seedance 2.5",
          "proxy": {
            "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l2-qwen38max-proxy.mp4",
            "poster": "assets/media/downstream/formation-l2-qwen38max-proxy.webp",
            "duration": 25.0
          },
          "output": {
            "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/downstream/formation-l2-qwen38max-seedance25.mp4",
            "poster": "assets/media/downstream/formation-l2-qwen38max-seedance25.webp",
            "duration": 25.042
          },
          "prompt_excerpt": "1. Film Goal\nRecreate the studio dance performance as photorealistic footage of eight women, preserving their individual identities, coordinated choreography, formation changes, and frontal photographic presentation. Begin with the central performer kneeling among standing dancers, then show her rise and join the ensemble's synchronized standing routine. Maintain the pastel pink, white, and beige wardrobe, dark hair, lavender studio lighting, and recognizable dance gestures throughout. The first frame must already …"
        }
      ]
    },
    "all_backends": [
      {
        "id": "seedance25",
        "label": "Seedance 2.5"
      },
      {
        "id": "kling40",
        "label": "Kling 4.0"
      },
      {
        "id": "minimax-h3",
        "label": "MiniMax H3"
      },
      {
        "id": "wan30",
        "label": "Wan 3.0"
      }
    ]
  },
  "leaderboards": {
    "upstream": {
      "schema": "previsworld-leaderboard-v1",
      "updated": "2026-11-15",
      "metric": "Proxy rubric pass rate",
      "score_unit": "ratio_0_to_1",
      "display_unit": "percent",
      "display_decimals": 2,
      "higher_is_better": true,
      "level_order": [
        "L1",
        "L2",
        "L3"
      ],
      "level_counts": {
        "t2c": {
          "L1": 105,
          "L2": 105,
          "L3": 105
        },
        "i2c": {
          "L1": 50,
          "L2": 50,
          "L3": 50
        },
        "v2c": {
          "L1": 50,
          "L2": 50,
          "L3": 50
        }
      },
      "subset_weights": {
        "t2c": 315,
        "i2c": 150,
        "v2c": 150
      },
      "total_task_level_versions": 615,
      "source": {
        "t2c": {
          "name": "T2C.xlsx",
          "report_date": "2026-11-15"
        },
        "i2c": {
          "name": "I2C.html",
          "report_date": "2026-11-15"
        },
        "v2c": {
          "name": "T2C_I2C_V2C_summary_v2.html",
          "leaderboard_snapshot": "2026-11-06",
          "status": "Retained from the previous leaderboard without changing scores."
        }
      },
      "methodology": {
        "subset_overall": "T2C pools rubric counts across L1–L3. I2C uses the report's published Overall (equal-weighted levels); V2C retains its previous mean of level scores.",
        "overall": "Task-count-weighted mean: (T2C Overall × 315 + I2C Overall × 150 + V2C Overall × 150) / 615.",
        "t2c": "Rubric pass / (pass + fail + unresolved), pooling rubric counts across 105 cases per level and across levels for Overall. Unresolved is counted once as failure. XLSX cell precision is retained.",
        "i2c": "Mean of per-case rubric pass rates across 50 cases per level. The source averages L1–L3 equally for Overall. Import the HTML numeric Rubric column, including its reported Overall, at the published two-decimal percentage precision; do not recompute Overall from rounded level scores.",
        "v2c": "Filtered rubric scores transcribed from the supplied V2C image. Overall is recomputed from those reported level values; their original precision is retained.",
        "scope": "Proxy construction only. Level-specific rubrics differ. These scores do not measure downstream realism, fidelity, or final task fulfillment. No per-case scores are assigned to the displayed qualitative examples."
      },
      "rows": [
        {
          "id": "astra",
          "model": "GPT-6 Astra",
          "harness": "Codex",
          "icon": "assets/icons/openai.png",
          "subsets": {
            "t2c": {
              "levels": {
                "L1": 0.7832939322301025,
                "L2": 0.6607039815349106,
                "L3": 0.5795334040296924
              },
              "overall": 0.6612111292962357
            },
            "i2c": {
              "levels": {
                "L1": 0.7095,
                "L2": 0.6459,
                "L3": 0.5539
              },
              "overall": 0.6364
            },
            "v2c": {
              "levels": {
                "L1": 0.51,
                "L2": 0.367,
                "L3": 0.298
              },
              "overall": 0.39166666666666666
            }
          },
          "overall": 0.5894170824850637,
          "rank": 1
        },
        {
          "id": "opus",
          "model": "Claude Opus 5.5",
          "harness": "Claude Code",
          "icon": "assets/icons/claude.png",
          "subsets": {
            "t2c": {
              "levels": {
                "L1": 0.7754137115839244,
                "L2": 0.6595499134448932,
                "L3": 0.5821845174973489
              },
              "overall": 0.6597790507364976
            },
            "i2c": {
              "levels": {
                "L1": 0.7455,
                "L2": 0.64,
                "L3": 0.5816
              },
              "overall": 0.6557
            },
            "v2c": {
              "levels": {
                "L1": 0.473,
                "L2": 0.337,
                "L3": 0.285
              },
              "overall": 0.365
            }
          },
          "overall": 0.5868868308650353,
          "rank": 2
        },
        {
          "id": "sol",
          "model": "GPT-6.1 Sol",
          "harness": "Codex",
          "icon": "assets/icons/openai.png",
          "subsets": {
            "t2c": {
              "levels": {
                "L1": 0.7044917257683215,
                "L2": 0.6024235429890363,
                "L3": 0.531813361611877
              },
              "overall": 0.6016775777414075
            },
            "i2c": {
              "levels": {
                "L1": 0.7209,
                "L2": 0.5792,
                "L3": 0.5548
              },
              "overall": 0.6183
            },
            "v2c": {
              "levels": {
                "L1": 0.525,
                "L2": 0.306,
                "L3": 0.241
              },
              "overall": 0.35733333333333334
            }
          },
          "overall": 0.5461356699000705,
          "rank": 3
        },
        {
          "id": "gemini",
          "model": "Gemini-4-Argon",
          "harness": "Claude Code",
          "icon": "assets/icons/gemini.png",
          "subsets": {
            "t2c": {
              "levels": {
                "L1": 0.6572104018912529,
                "L2": 0.5060588574725908,
                "L3": 0.3849416755037116
              },
              "overall": 0.4985679214402619
            },
            "i2c": {
              "levels": {
                "L1": 0.6353,
                "L2": 0.5628,
                "L3": 0.476
              },
              "overall": 0.558
            },
            "v2c": {
              "levels": {
                "L1": 0.404,
                "L2": 0.283,
                "L3": 0.213
              },
              "overall": 0.3
            }
          },
          "overall": 0.46463235000598785,
          "rank": 4
        },
        {
          "id": "kimi",
          "model": "Kimi-K3.1-Pro",
          "harness": "Claude Code",
          "icon": "assets/icons/kimi.png",
          "subsets": {
            "t2c": {
              "levels": {
                "L1": 0.6193853427895981,
                "L2": 0.4616272360069244,
                "L3": 0.3812301166489926
              },
              "overall": 0.4715630114566285
            },
            "i2c": {
              "levels": {
                "L1": 0.5325,
                "L2": 0.475,
                "L3": 0.3715
              },
              "overall": 0.4597
            },
            "v2c": {
              "levels": {
                "L1": 0.29,
                "L2": 0.184,
                "L3": 0.121
              },
              "overall": 0.19833333333333333
            }
          },
          "overall": 0.4020282091200617,
          "rank": 5
        },
        {
          "id": "deepseek",
          "model": "DeepSeek-Flash",
          "harness": "Claude Code",
          "icon": "assets/icons/deepseek.png",
          "subsets": {
            "t2c": {
              "levels": {
                "L1": 0.5074862096138691,
                "L2": 0.3421811886901327,
                "L3": 0.2608695652173913
              },
              "overall": 0.3537234042553192
            },
            "i2c": {
              "levels": {
                "L1": 0.4788,
                "L2": 0.3762,
                "L3": 0.3664
              },
              "overall": 0.4071
            },
            "v2c": {
              "levels": {
                "L1": 0.212,
                "L2": 0.138,
                "L3": 0.097
              },
              "overall": 0.149
            }
          },
          "overall": 0.31680954852101717,
          "rank": 6
        },
        {
          "id": "qwen",
          "model": "Qwen3.8 Max",
          "harness": "Claude Code",
          "icon": "assets/icons/qwen.png",
          "subsets": {
            "t2c": {
              "levels": {
                "L1": 0.5342789598108747,
                "L2": 0.3571840738603578,
                "L3": 0.2136797454931071
              },
              "overall": 0.3477905073649755
            },
            "i2c": {
              "levels": {
                "L1": 0.5115,
                "L2": 0.4046,
                "L3": 0.234
              },
              "overall": 0.3834
            },
            "v2c": {
              "levels": {
                "L1": 0.265,
                "L2": 0.159,
                "L3": 0.095
              },
              "overall": 0.17300000000000001
            }
          },
          "overall": 0.3138439184064509,
          "rank": 7
        },
        {
          "id": "glm",
          "model": "GLM-5.3-Flash",
          "harness": "Claude Code",
          "icon": "assets/icons/zai.png",
          "subsets": {
            "t2c": {
              "levels": {
                "L1": 0.3861308116627266,
                "L2": 0.2360069244085401,
                "L3": 0.1670201484623542
              },
              "overall": 0.2483633387888707
            },
            "i2c": {
              "levels": {
                "L1": 0.4637,
                "L2": 0.3123,
                "L3": 0.1763
              },
              "overall": 0.3174
            },
            "v2c": {
              "levels": {
                "L1": 0.225,
                "L2": 0.112,
                "L3": 0.05
              },
              "overall": 0.129
            }
          },
          "overall": 0.23608853937966548,
          "rank": 8
        }
      ]
    },
    "ckpt_dimensions": [
      {
        "id": "All",
        "group": "All",
        "name": "All scored checkpoints"
      },
      {
        "id": "B-S1",
        "group": "B-S",
        "name": "Entities, categories & roles"
      },
      {
        "id": "B-S2",
        "group": "B-S",
        "name": "Required parts & key structures"
      },
      {
        "id": "B-S3",
        "group": "B-S",
        "name": "Counts & explicit parameters"
      },
      {
        "id": "B-S4",
        "group": "B-S",
        "name": "Spatial relationships & frame layout"
      },
      {
        "id": "B-S5",
        "group": "B-S",
        "name": "Geometric validity & readability"
      },
      {
        "id": "B-D1",
        "group": "B-D",
        "name": "Actions, trajectories & poses"
      },
      {
        "id": "B-D2",
        "group": "B-D",
        "name": "Interaction processes & outcomes"
      },
      {
        "id": "B-D3",
        "group": "B-D",
        "name": "Event completion, order & timing"
      },
      {
        "id": "B-D4",
        "group": "B-D",
        "name": "State & identity persistence"
      },
      {
        "id": "B-D5",
        "group": "B-D",
        "name": "Dynamic relationships & plausibility"
      },
      {
        "id": "B-D6",
        "group": "B-D",
        "name": "Camera behavior & visibility"
      },
      {
        "id": "B-D7",
        "group": "B-D",
        "name": "Shot structure & cross-shot continuity"
      },
      {
        "id": "B-P1",
        "group": "B-P",
        "name": "Inertia & response to forces"
      },
      {
        "id": "B-P2",
        "group": "B-P",
        "name": "Contact, friction & support"
      },
      {
        "id": "B-P3",
        "group": "B-P",
        "name": "Collision response & motion transfer"
      },
      {
        "id": "B-P4",
        "group": "B-P",
        "name": "Mechanical constraints & function"
      },
      {
        "id": "B-P5",
        "group": "B-P",
        "name": "Deformation response & recovery"
      },
      {
        "id": "B-P6",
        "group": "B-P",
        "name": "Flow continuity & material balance"
      },
      {
        "id": "B-P7",
        "group": "B-P",
        "name": "Fluid–solid interaction consistency"
      }
    ],
    "ckpt_heatmap": {
      "T2C": {
        "low_sample": [
          "B-P6",
          "B-P7"
        ],
        "rows": [
          {
            "agent": "GPT-6 Astra",
            "vals": [
              82,
              87,
              86,
              92,
              78,
              95,
              79,
              77,
              79,
              89,
              78,
              78,
              86,
              64,
              84,
              72,
              92,
              50,
              26,
              85
            ]
          },
          {
            "agent": "Claude Opus 5.5",
            "vals": [
              82,
              86,
              87,
              88,
              79,
              91,
              80,
              75,
              77,
              88,
              80,
              80,
              85,
              59,
              82,
              79,
              93,
              53,
              37,
              85
            ]
          },
          {
            "agent": "GPT-6.1 Sol",
            "vals": [
              78,
              81,
              83,
              89,
              71,
              92,
              76,
              72,
              71,
              85,
              79,
              70,
              81,
              64,
              82,
              70,
              89,
              43,
              16,
              77
            ]
          },
          {
            "agent": "Gemini-4-Argon",
            "vals": [
              67,
              81,
              75,
              82,
              69,
              87,
              57,
              56,
              66,
              77,
              69,
              68,
              69,
              54,
              70,
              66,
              80,
              43,
              26,
              54
            ]
          },
          {
            "agent": "Kimi-K3.1-Pro",
            "vals": [
              67,
              74,
              77,
              77,
              64,
              91,
              60,
              52,
              64,
              76,
              68,
              60,
              67,
              50,
              72,
              65,
              86,
              33,
              21,
              69
            ]
          },
          {
            "agent": "Qwen3.8 Max",
            "vals": [
              54,
              67,
              59,
              70,
              56,
              75,
              46,
              34,
              51,
              64,
              60,
              52,
              70,
              50,
              56,
              39,
              69,
              30,
              21,
              46
            ]
          },
          {
            "agent": "DeepSeek-Flash",
            "vals": [
              55,
              65,
              66,
              76,
              53,
              88,
              46,
              39,
              48,
              70,
              56,
              47,
              59,
              52,
              61,
              51,
              65,
              30,
              16,
              38
            ]
          },
          {
            "agent": "GLM-5.3-Flash",
            "vals": [
              43,
              53,
              47,
              60,
              42,
              76,
              37,
              21,
              39,
              56,
              50,
              39,
              50,
              38,
              48,
              38,
              55,
              18,
              26,
              23
            ]
          },
          {
            "agent": "Mean of 8",
            "vals": [
              66,
              74,
              72,
              79,
              64,
              87,
              60,
              53,
              62,
              76,
              68,
              62,
              71,
              54,
              69,
              60,
              79,
              38,
              24,
              60
            ]
          }
        ]
      },
      "I2C": {
        "low_sample": [
          "B-P3",
          "B-P7"
        ],
        "rows": [
          {
            "agent": "GPT-6 Astra",
            "vals": [
              78,
              80,
              78,
              83,
              72,
              83,
              76,
              70,
              78,
              86,
              73,
              82,
              100,
              43,
              78,
              67,
              74,
              21,
              56,
              75
            ]
          },
          {
            "agent": "Claude Opus 5.5",
            "vals": [
              78,
              81,
              74,
              83,
              78,
              79,
              76,
              63,
              79,
              83,
              79,
              83,
              100,
              25,
              75,
              45,
              77,
              37,
              69,
              62
            ]
          },
          {
            "agent": "GPT-6.1 Sol",
            "vals": [
              76,
              75,
              75,
              77,
              73,
              78,
              77,
              66,
              76,
              86,
              73,
              79,
              100,
              26,
              76,
              50,
              68,
              24,
              53,
              38
            ]
          },
          {
            "agent": "Gemini-4-Argon",
            "vals": [
              68,
              66,
              62,
              70,
              64,
              78,
              68,
              56,
              66,
              76,
              79,
              73,
              90,
              30,
              67,
              58,
              74,
              17,
              53,
              50
            ]
          },
          {
            "agent": "Kimi-K3.1-Pro",
            "vals": [
              62,
              63,
              61,
              66,
              53,
              55,
              58,
              50,
              53,
              71,
              67,
              68,
              93,
              23,
              60,
              42,
              65,
              14,
              45,
              25
            ]
          },
          {
            "agent": "Qwen3.8 Max",
            "vals": [
              45,
              47,
              38,
              53,
              43,
              38,
              44,
              35,
              44,
              59,
              58,
              46,
              90,
              25,
              37,
              15,
              52,
              10,
              31,
              38
            ]
          },
          {
            "agent": "DeepSeek-Flash",
            "vals": [
              60,
              63,
              60,
              66,
              48,
              63,
              58,
              52,
              48,
              69,
              58,
              64,
              93,
              33,
              61,
              40,
              61,
              17,
              50,
              50
            ]
          },
          {
            "agent": "GLM-5.3-Flash",
            "vals": [
              40,
              47,
              34,
              51,
              36,
              57,
              32,
              26,
              36,
              53,
              52,
              43,
              83,
              13,
              33,
              0,
              48,
              7,
              34,
              25
            ]
          },
          {
            "agent": "Mean of 8",
            "vals": [
              63,
              65,
              60,
              69,
              58,
              66,
              61,
              52,
              60,
              73,
              67,
              67,
              94,
              27,
              61,
              40,
              65,
              18,
              49,
              45
            ]
          }
        ]
      },
      "V2C": {
        "low_sample": [
          "B-P1",
          "B-P3",
          "B-P5",
          "B-P6",
          "B-P7"
        ],
        "rows": [
          {
            "agent": "GPT-6 Astra",
            "vals": [
              51,
              44,
              47,
              55,
              45,
              62,
              44,
              45,
              65,
              64,
              53,
              48,
              66,
              27,
              62,
              18,
              67,
              0,
              10,
              67
            ]
          },
          {
            "agent": "Claude Opus 5.5",
            "vals": [
              48,
              39,
              41,
              57,
              45,
              62,
              40,
              44,
              63,
              62,
              44,
              50,
              66,
              55,
              55,
              0,
              67,
              7,
              20,
              100
            ]
          },
          {
            "agent": "GPT-6.1 Sol",
            "vals": [
              45,
              38,
              37,
              49,
              43,
              48,
              40,
              47,
              53,
              64,
              44,
              43,
              68,
              27,
              59,
              27,
              59,
              7,
              11,
              67
            ]
          },
          {
            "agent": "Gemini-4-Argon",
            "vals": [
              40,
              30,
              31,
              47,
              39,
              46,
              34,
              42,
              60,
              57,
              38,
              40,
              62,
              27,
              43,
              18,
              59,
              7,
              10,
              100
            ]
          },
          {
            "agent": "Kimi-K3.1-Pro",
            "vals": [
              28,
              24,
              25,
              33,
              29,
              45,
              16,
              22,
              31,
              46,
              25,
              20,
              45,
              0,
              40,
              0,
              36,
              0,
              0,
              67
            ]
          },
          {
            "agent": "Qwen3.8 Max",
            "vals": [
              22,
              23,
              17,
              29,
              22,
              31,
              15,
              17,
              34,
              36,
              12,
              14,
              41,
              27,
              29,
              9,
              24,
              0,
              10,
              0
            ]
          },
          {
            "agent": "DeepSeek-Flash",
            "vals": [
              21,
              22,
              19,
              29,
              21,
              34,
              10,
              8,
              19,
              32,
              28,
              14,
              36,
              18,
              33,
              9,
              31,
              0,
              0,
              33
            ]
          },
          {
            "agent": "GLM-5.3-Flash",
            "vals": [
              16,
              18,
              9,
              22,
              18,
              36,
              9,
              9,
              17,
              35,
              22,
              12,
              36,
              9,
              25,
              0,
              17,
              0,
              10,
              0
            ]
          },
          {
            "agent": "Mean of 8",
            "vals": [
              34,
              30,
              28,
              40,
              33,
              46,
              26,
              29,
              43,
              50,
              33,
              30,
              52,
              24,
              43,
              10,
              45,
              2,
              9,
              54
            ]
          }
        ]
      }
    },
    "human_alignment": [
      {
        "score": "Rubric pass rate",
        "BT_spearman": 1.0,
        "task_mean_spearman": 0.976,
        "exact_agreement_percent": 67.49,
        "close_pair_agreement_percent": 36.57,
        "decisive_agreement_percent": 81.21
      },
      {
        "score": "Checkpoint pass rate",
        "BT_spearman": 1.0,
        "task_mean_spearman": 0.976,
        "exact_agreement_percent": 73.19,
        "close_pair_agreement_percent": 59.7,
        "decisive_agreement_percent": 82.15
      }
    ],
    "v2v": [
      {
        "model": "Seedance 2.5",
        "level": "L1",
        "R1": 4.53,
        "R2": 4.21,
        "R3": 4.31,
        "R4": 4.39,
        "R5": 4.29,
        "R6": 4.65,
        "R7": 4.82,
        "fidelity": 4.46,
        "IF": 3.44,
        "Q1": 4.35,
        "Q2": 4.91,
        "realism": 4.29,
        "quality": 4.51
      },
      {
        "model": "Seedance 2.5",
        "level": "L2",
        "R1": 4.7,
        "R2": 4.44,
        "R3": 4.48,
        "R4": 4.65,
        "R5": 4.51,
        "R6": 4.71,
        "R7": 4.84,
        "fidelity": 4.62,
        "IF": 3.65,
        "Q1": 4.29,
        "Q2": 4.9,
        "realism": 3.72,
        "quality": 4.3
      },
      {
        "model": "Seedance 2.5",
        "level": "L3",
        "R1": 4.71,
        "R2": 4.47,
        "R3": 4.45,
        "R4": 4.66,
        "R5": 4.47,
        "R6": 4.79,
        "R7": 4.91,
        "fidelity": 4.64,
        "IF": 3.53,
        "Q1": 4.04,
        "Q2": 4.83,
        "realism": 2.9,
        "quality": 3.93
      },
      {
        "model": "Kling 4.0",
        "level": "L1",
        "R1": 3.82,
        "R2": 3.64,
        "R3": 4.02,
        "R4": 3.91,
        "R5": 3.7,
        "R6": 4.45,
        "R7": 4.67,
        "fidelity": 4.03,
        "IF": 3.33,
        "Q1": 4.28,
        "Q2": 4.92,
        "realism": 4.06,
        "quality": 4.42
      },
      {
        "model": "Kling 4.0",
        "level": "L2",
        "R1": 4.13,
        "R2": 3.96,
        "R3": 4.28,
        "R4": 4.31,
        "R5": 4.01,
        "R6": 4.48,
        "R7": 4.65,
        "fidelity": 4.26,
        "IF": 3.54,
        "Q1": 4.25,
        "Q2": 4.8,
        "realism": 3.71,
        "quality": 4.25
      },
      {
        "model": "Kling 4.0",
        "level": "L3",
        "R1": 4.34,
        "R2": 4.09,
        "R3": 4.36,
        "R4": 4.43,
        "R5": 4.16,
        "R6": 4.64,
        "R7": 4.82,
        "fidelity": 4.41,
        "IF": 3.51,
        "Q1": 4.14,
        "Q2": 4.82,
        "realism": 3.29,
        "quality": 4.08
      },
      {
        "model": "Wan 3.0",
        "level": "L1",
        "R1": 4.37,
        "R2": 3.77,
        "R3": 3.55,
        "R4": 4.3,
        "R5": 3.95,
        "R6": 4.09,
        "R7": 4.45,
        "fidelity": 4.07,
        "IF": 3.44,
        "Q1": 4.21,
        "Q2": 4.5,
        "realism": 4.11,
        "quality": 4.27
      },
      {
        "model": "Wan 3.0",
        "level": "L2",
        "R1": 4.58,
        "R2": 4.14,
        "R3": 3.92,
        "R4": 4.57,
        "R5": 4.16,
        "R6": 4.06,
        "R7": 4.43,
        "fidelity": 4.27,
        "IF": 3.59,
        "Q1": 4.15,
        "Q2": 4.32,
        "realism": 3.69,
        "quality": 4.05
      },
      {
        "model": "Wan 3.0",
        "level": "L3",
        "R1": 4.5,
        "R2": 4.25,
        "R3": 3.96,
        "R4": 4.57,
        "R5": 4.2,
        "R6": 4.19,
        "R7": 4.5,
        "fidelity": 4.31,
        "IF": 3.51,
        "Q1": 4.11,
        "Q2": 4.34,
        "realism": 3.27,
        "quality": 3.9
      },
      {
        "model": "MiniMax H3",
        "level": "L1",
        "R1": 4.29,
        "R2": 3.6,
        "R3": 3.49,
        "R4": 3.96,
        "R5": 3.91,
        "R6": 4.02,
        "R7": 4.33,
        "fidelity": 3.94,
        "IF": 3.24,
        "Q1": 4.25,
        "Q2": 4.81,
        "realism": 3.84,
        "quality": 4.3
      },
      {
        "model": "MiniMax H3",
        "level": "L2",
        "R1": 4.6,
        "R2": 3.71,
        "R3": 3.65,
        "R4": 4.02,
        "R5": 3.8,
        "R6": 4.05,
        "R7": 4.33,
        "fidelity": 4.02,
        "IF": 3.36,
        "Q1": 4.19,
        "Q2": 4.7,
        "realism": 3.25,
        "quality": 4.05
      },
      {
        "model": "MiniMax H3",
        "level": "L3",
        "R1": 4.66,
        "R2": 3.74,
        "R3": 3.62,
        "R4": 4.05,
        "R5": 3.86,
        "R6": 4.3,
        "R7": 4.67,
        "fidelity": 4.13,
        "IF": 3.25,
        "Q1": 4.01,
        "Q2": 4.47,
        "realism": 2.42,
        "quality": 3.63
      },
      {
        "model": "Wan 2.7 VideoEdit",
        "level": "L1",
        "R1": 4.02,
        "R2": 3.34,
        "R3": 3.07,
        "R4": 3.89,
        "R5": 3.62,
        "R6": 3.68,
        "R7": 4.06,
        "fidelity": 3.67,
        "IF": 3.3,
        "Q1": 4.08,
        "Q2": 4.36,
        "realism": 3.55,
        "quality": 4.0
      },
      {
        "model": "Wan 2.7 VideoEdit",
        "level": "L2",
        "R1": 4.09,
        "R2": 3.79,
        "R3": 3.38,
        "R4": 4.28,
        "R5": 3.76,
        "R6": 3.59,
        "R7": 3.94,
        "fidelity": 3.83,
        "IF": 3.43,
        "Q1": 4.06,
        "Q2": 4.14,
        "realism": 3.31,
        "quality": 3.84
      },
      {
        "model": "Wan 2.7 VideoEdit",
        "level": "L3",
        "R1": 4.05,
        "R2": 3.85,
        "R3": 3.45,
        "R4": 4.26,
        "R5": 3.83,
        "R6": 3.59,
        "R7": 3.98,
        "fidelity": 3.86,
        "IF": 3.42,
        "Q1": 4.0,
        "Q2": 4.1,
        "realism": 3.2,
        "quality": 3.77
      },
      {
        "model": "LightX2V H3",
        "level": "L1",
        "R1": 3.96,
        "R2": 3.08,
        "R3": 3.12,
        "R4": 3.56,
        "R5": 3.4,
        "R6": 3.97,
        "R7": 4.36,
        "fidelity": 3.64,
        "IF": 3.15,
        "Q1": 4.13,
        "Q2": 4.53,
        "realism": 3.88,
        "quality": 4.18
      },
      {
        "model": "LightX2V H3",
        "level": "L2",
        "R1": 4.1,
        "R2": 3.19,
        "R3": 3.19,
        "R4": 3.57,
        "R5": 3.24,
        "R6": 3.91,
        "R7": 4.38,
        "fidelity": 3.65,
        "IF": 3.15,
        "Q1": 4.1,
        "Q2": 4.41,
        "realism": 3.52,
        "quality": 4.01
      },
      {
        "model": "LightX2V H3",
        "level": "L3",
        "R1": 4.14,
        "R2": 3.19,
        "R3": 3.2,
        "R4": 3.62,
        "R5": 3.26,
        "R6": 4.06,
        "R7": 4.39,
        "fidelity": 3.69,
        "IF": 3.03,
        "Q1": 3.91,
        "Q2": 4.31,
        "realism": 2.68,
        "quality": 3.64
      },
      {
        "model": "Six-backend mean",
        "level": "L1",
        "R1": 4.16,
        "R2": 3.61,
        "R3": 3.59,
        "R4": 4.0,
        "R5": 3.81,
        "R6": 4.14,
        "R7": 4.45,
        "fidelity": 3.97,
        "IF": 3.32,
        "Q1": 4.22,
        "Q2": 4.67,
        "realism": 3.95,
        "quality": 4.28
      },
      {
        "model": "Six-backend mean",
        "level": "L2",
        "R1": 4.37,
        "R2": 3.87,
        "R3": 3.82,
        "R4": 4.23,
        "R5": 3.91,
        "R6": 4.13,
        "R7": 4.43,
        "fidelity": 4.11,
        "IF": 3.45,
        "Q1": 4.17,
        "Q2": 4.55,
        "realism": 3.53,
        "quality": 4.08
      },
      {
        "model": "Six-backend mean",
        "level": "L3",
        "R1": 4.4,
        "R2": 3.93,
        "R3": 3.84,
        "R4": 4.27,
        "R5": 3.96,
        "R6": 4.26,
        "R7": 4.54,
        "fidelity": 4.17,
        "IF": 3.38,
        "Q1": 4.04,
        "Q2": 4.48,
        "realism": 2.96,
        "quality": 3.82
      }
    ],
    "e2e": [
      {
        "model": "Seedance 2.5",
        "level": "Native",
        "V1": 2.46,
        "V2": 4.0,
        "V3": 4.24,
        "V4": 4.02,
        "V5": 4.12,
        "V6": 3.72,
        "V7": 4.06,
        "mean": 3.8
      },
      {
        "model": "Seedance 2.5",
        "level": "L1",
        "V1": 2.22,
        "V2": 4.07,
        "V3": 3.82,
        "V4": 3.53,
        "V5": 3.54,
        "V6": 3.32,
        "V7": 3.65,
        "mean": 3.45
      },
      {
        "model": "Seedance 2.5",
        "level": "L2",
        "V1": 2.48,
        "V2": 4.29,
        "V3": 3.25,
        "V4": 3.13,
        "V5": 3.13,
        "V6": 3.06,
        "V7": 3.25,
        "mean": 3.23
      },
      {
        "model": "Seedance 2.5",
        "level": "L3",
        "V1": 2.49,
        "V2": 4.32,
        "V3": 2.72,
        "V4": 2.81,
        "V5": 2.87,
        "V6": 2.79,
        "V7": 2.94,
        "mean": 2.99
      },
      {
        "model": "MiniMax H3",
        "level": "Native",
        "V1": 2.31,
        "V2": 2.73,
        "V3": 3.9,
        "V4": 3.57,
        "V5": 3.31,
        "V6": 3.37,
        "V7": 3.84,
        "mean": 3.29
      },
      {
        "model": "MiniMax H3",
        "level": "L1",
        "V1": 1.95,
        "V2": 2.93,
        "V3": 3.46,
        "V4": 3.31,
        "V5": 3.24,
        "V6": 3.12,
        "V7": 3.38,
        "mean": 3.06
      },
      {
        "model": "MiniMax H3",
        "level": "L2",
        "V1": 2.14,
        "V2": 2.99,
        "V3": 2.93,
        "V4": 3.03,
        "V5": 2.94,
        "V6": 2.86,
        "V7": 2.95,
        "mean": 2.83
      },
      {
        "model": "MiniMax H3",
        "level": "L3",
        "V1": 2.19,
        "V2": 3.29,
        "V3": 2.46,
        "V4": 2.64,
        "V5": 2.6,
        "V6": 2.51,
        "V7": 2.6,
        "mean": 2.61
      },
      {
        "model": "Wan 3.0",
        "level": "Native",
        "V1": 2.57,
        "V2": 3.8,
        "V3": 4.37,
        "V4": 4.16,
        "V5": 3.96,
        "V6": 3.71,
        "V7": 4.08,
        "mean": 3.81
      },
      {
        "model": "Wan 3.0",
        "level": "L1",
        "V1": 2.09,
        "V2": 2.93,
        "V3": 3.47,
        "V4": 3.22,
        "V5": 3.23,
        "V6": 3.08,
        "V7": 3.52,
        "mean": 3.08
      },
      {
        "model": "Wan 3.0",
        "level": "L2",
        "V1": 2.42,
        "V2": 3.26,
        "V3": 3.09,
        "V4": 2.93,
        "V5": 2.89,
        "V6": 2.86,
        "V7": 3.2,
        "mean": 2.95
      },
      {
        "model": "Wan 3.0",
        "level": "L3",
        "V1": 2.48,
        "V2": 3.31,
        "V3": 2.77,
        "V4": 2.74,
        "V5": 2.74,
        "V6": 2.67,
        "V7": 2.97,
        "mean": 2.81
      },
      {
        "model": "Kling 4.0",
        "level": "Native",
        "V1": 2.62,
        "V2": 3.92,
        "V3": 3.78,
        "V4": 3.58,
        "V5": 3.68,
        "V6": 3.62,
        "V7": 4.02,
        "mean": 3.6
      },
      {
        "model": "Kling 4.0",
        "level": "L1",
        "V1": 1.95,
        "V2": 3.68,
        "V3": 3.62,
        "V4": 3.35,
        "V5": 3.48,
        "V6": 3.23,
        "V7": 3.58,
        "mean": 3.27
      },
      {
        "model": "Kling 4.0",
        "level": "L2",
        "V1": 2.38,
        "V2": 3.78,
        "V3": 3.36,
        "V4": 3.19,
        "V5": 3.25,
        "V6": 3.18,
        "V7": 3.46,
        "mean": 3.23
      },
      {
        "model": "Kling 4.0",
        "level": "L3",
        "V1": 2.4,
        "V2": 3.92,
        "V3": 3.04,
        "V4": 2.92,
        "V5": 2.94,
        "V6": 2.88,
        "V7": 3.22,
        "mean": 3.05
      }
    ],
    "e2e_modality": [
      {
        "task": "T2V",
        "model": "Seedance 2.5",
        "Native": 3.26,
        "L1": 2.98,
        "L2": 2.66,
        "L3": 2.34,
        "delta": -0.28,
        "ci": [
          -0.62,
          0.05
        ]
      },
      {
        "task": "T2V",
        "model": "MiniMax H3",
        "Native": 3.06,
        "L1": 2.5,
        "L2": 2.33,
        "L3": 2.06,
        "delta": -0.56,
        "ci": [
          -0.77,
          -0.35
        ]
      },
      {
        "task": "T2V",
        "model": "Wan 3.0",
        "Native": 3.44,
        "L1": 2.49,
        "L2": 2.41,
        "L3": 2.12,
        "delta": -0.94,
        "ci": [
          -1.23,
          -0.64
        ]
      },
      {
        "task": "T2V",
        "model": "Kling 4.0",
        "Native": 3.21,
        "L1": 2.72,
        "L2": 2.78,
        "L3": 2.38,
        "delta": -0.49,
        "ci": [
          -0.76,
          -0.23
        ]
      },
      {
        "task": "I2V",
        "model": "Seedance 2.5",
        "Native": 4.08,
        "L1": 3.86,
        "L2": 3.6,
        "L3": 3.41,
        "delta": -0.22,
        "ci": [
          -0.46,
          0.0
        ]
      },
      {
        "task": "I2V",
        "model": "MiniMax H3",
        "Native": 3.28,
        "L1": 3.38,
        "L2": 3.23,
        "L3": 2.97,
        "delta": 0.1,
        "ci": [
          -0.09,
          0.32
        ]
      },
      {
        "task": "I2V",
        "model": "Wan 3.0",
        "Native": 3.81,
        "L1": 3.47,
        "L2": 3.45,
        "L3": 3.34,
        "delta": -0.34,
        "ci": [
          -0.57,
          -0.08
        ]
      },
      {
        "task": "I2V",
        "model": "Kling 4.0",
        "Native": 3.71,
        "L1": 3.76,
        "L2": 3.68,
        "L3": 3.63,
        "delta": 0.06,
        "ci": [
          -0.21,
          0.36
        ]
      },
      {
        "task": "V2V",
        "model": "Seedance 2.5",
        "Native": 4.09,
        "L1": 3.51,
        "L2": 3.44,
        "L3": 3.24,
        "delta": -0.58,
        "ci": [
          -0.87,
          -0.29
        ]
      },
      {
        "task": "V2V",
        "model": "MiniMax H3",
        "Native": 3.53,
        "L1": 3.28,
        "L2": 2.91,
        "L3": 2.79,
        "delta": -0.25,
        "ci": [
          -0.5,
          -0.03
        ]
      },
      {
        "task": "V2V",
        "model": "Wan 3.0",
        "Native": 4.18,
        "L1": 3.25,
        "L2": 2.97,
        "L3": 2.95,
        "delta": -0.93,
        "ci": [
          -1.16,
          -0.72
        ]
      },
      {
        "task": "V2V",
        "model": "Kling 4.0",
        "Native": 3.91,
        "L1": 3.33,
        "L2": 3.23,
        "L3": 3.13,
        "delta": -0.58,
        "ci": [
          -0.83,
          -0.32
        ]
      }
    ],
    "e2e_reference": [
      {
        "model": "Seedance 2.5",
        "level": "L1",
        "I_S1": 2.77,
        "I_S2": 2.93,
        "I_S3": 3.41,
        "image_mean": 3.04,
        "V_S1": 2.42,
        "V_S2": 2.66,
        "V_S3": 2.69,
        "V_S4": 2.36,
        "V_S5": 2.6,
        "video_mean": 2.54
      },
      {
        "model": "Seedance 2.5",
        "level": "L2",
        "I_S1": 2.81,
        "I_S2": 3.33,
        "I_S3": 3.66,
        "image_mean": 3.27,
        "V_S1": 2.55,
        "V_S2": 2.96,
        "V_S3": 2.93,
        "V_S4": 2.79,
        "V_S5": 2.93,
        "video_mean": 2.83
      },
      {
        "model": "Seedance 2.5",
        "level": "L3",
        "I_S1": 3.07,
        "I_S2": 3.39,
        "I_S3": 3.68,
        "image_mean": 3.38,
        "V_S1": 2.61,
        "V_S2": 2.99,
        "V_S3": 2.89,
        "V_S4": 2.76,
        "V_S5": 2.95,
        "video_mean": 2.84
      },
      {
        "model": "MiniMax H3",
        "level": "L1",
        "I_S1": 2.54,
        "I_S2": 2.66,
        "I_S3": 2.97,
        "image_mean": 2.72,
        "V_S1": 2.32,
        "V_S2": 2.34,
        "V_S3": 2.05,
        "V_S4": 2.15,
        "V_S5": 2.15,
        "video_mean": 2.2
      },
      {
        "model": "MiniMax H3",
        "level": "L2",
        "I_S1": 2.63,
        "I_S2": 3.1,
        "I_S3": 3.2,
        "image_mean": 2.98,
        "V_S1": 2.31,
        "V_S2": 2.72,
        "V_S3": 2.18,
        "V_S4": 2.35,
        "V_S5": 2.3,
        "video_mean": 2.37
      },
      {
        "model": "MiniMax H3",
        "level": "L3",
        "I_S1": 2.83,
        "I_S2": 3.25,
        "I_S3": 3.23,
        "image_mean": 3.11,
        "V_S1": 2.46,
        "V_S2": 2.75,
        "V_S3": 2.29,
        "V_S4": 2.42,
        "V_S5": 2.3,
        "video_mean": 2.44
      },
      {
        "model": "Wan 3.0",
        "level": "L1",
        "I_S1": 2.81,
        "I_S2": 3.08,
        "I_S3": 3.49,
        "image_mean": 3.13,
        "V_S1": 2.42,
        "V_S2": 2.47,
        "V_S3": 2.31,
        "V_S4": 2.13,
        "V_S5": 2.34,
        "video_mean": 2.34
      },
      {
        "model": "Wan 3.0",
        "level": "L2",
        "I_S1": 2.88,
        "I_S2": 3.42,
        "I_S3": 3.86,
        "image_mean": 3.39,
        "V_S1": 2.47,
        "V_S2": 2.78,
        "V_S3": 2.42,
        "V_S4": 2.33,
        "V_S5": 2.68,
        "video_mean": 2.54
      },
      {
        "model": "Wan 3.0",
        "level": "L3",
        "I_S1": 3.13,
        "I_S2": 3.53,
        "I_S3": 3.9,
        "image_mean": 3.52,
        "V_S1": 2.43,
        "V_S2": 2.82,
        "V_S3": 2.59,
        "V_S4": 2.52,
        "V_S5": 2.78,
        "video_mean": 2.63
      },
      {
        "model": "Kling 4.0",
        "level": "L1",
        "I_S1": 2.54,
        "I_S2": 2.53,
        "I_S3": 2.99,
        "image_mean": 2.68,
        "V_S1": 2.23,
        "V_S2": 2.35,
        "V_S3": 2.26,
        "V_S4": 2.14,
        "V_S5": 2.24,
        "video_mean": 2.24
      },
      {
        "model": "Kling 4.0",
        "level": "L2",
        "I_S1": 2.7,
        "I_S2": 3.01,
        "I_S3": 3.34,
        "image_mean": 3.02,
        "V_S1": 2.46,
        "V_S2": 2.73,
        "V_S3": 2.69,
        "V_S4": 2.57,
        "V_S5": 2.83,
        "video_mean": 2.66
      },
      {
        "model": "Kling 4.0",
        "level": "L3",
        "I_S1": 2.92,
        "I_S2": 3.21,
        "I_S3": 3.48,
        "image_mean": 3.2,
        "V_S1": 2.58,
        "V_S2": 2.88,
        "V_S3": 2.8,
        "V_S4": 2.58,
        "V_S5": 2.71,
        "video_mean": 2.71
      }
    ],
    "notes": {
      "v2v": "GPT-6 Astra is the upstream code agent on the 205-task benchmark. Values reproduce the paper's reported table at two-decimal precision. Backends use their respective submitted proxies and prompts; these are pipeline configurations, not an identical-input backend ablation.",
      "e2e": "50 source tasks and four video backends. Native uses text only across all source modalities. Comparisons use shared evaluable tasks, averaging agents within each task before weighting tasks equally. Metric-specific valid denominators apply.",
      "reference": "Source-reference scores are separate from the seven shared end-to-end dimensions. Image-source means average three dimensions; video-source means average five. The two means are not pooled, and Native reference ratings are unavailable.",
      "human": "106 L3 tasks, 526 valid blind pairs, seven reviewers, one judgment per pair. Bradley–Terry rankings use the same pairs for human and automated scores. This study validates proxy preferences; it does not validate downstream video ratings."
    }
  },
  "findings": [
    {
      "num": 1,
      "stage": "Stage I · Proxy Construction",
      "title": "Entity interaction is hard; state persistence is reliable.",
      "metric": "B-D2 29.3–53.3% vs. B-D4 49.6–75.5%",
      "detail": "Interaction (B-D2) ranks among the four hardest dimensions in T2C (53.3%), I2C (52.2%), and V2C (29.3%), trailing State & Identity Persistence (B-D4) by ~20–22 pp across every subset."
    },
    {
      "num": 2,
      "stage": "Stage I · Proxy Construction",
      "title": "Video-to-Clay action & camera recovery is the steepest upstream bottleneck.",
      "metric": "V2C Actions 26.1% · Camera 30.1%",
      "detail": "No code agent exceeds 39.17% overall on V2C or 29.80% at V2C L3; even the leading agents pass under half of V2C action (44.3%) and camera staging (49.8%) checkpoints."
    },
    {
      "num": 3,
      "stage": "Stage I · Proxy Construction",
      "title": "Physical deformation is the weakest well-sampled capability.",
      "metric": "T2C 37.6% · I2C 18.3% · 0% cloth/soft-body",
      "detail": "Deformation response (B-P5) sits below every agent's overall pass rate. Across 36 T2C L3 deformation tasks, 59% of scripts used shape keys and none invoked Blender cloth or soft-body solvers."
    },
    {
      "num": 4,
      "stage": "Stage I · Proxy Construction",
      "title": "Higher detail stresses local interaction in I2C/V2C and timeline pacing in T2C.",
      "metric": "I2C B-D2 −41.0 pp · T2C B-D3 −25.1 pp",
      "detail": "Moving from L1 to L3 drops every single one of the 24 agent–subset cells (by 11.24 pp to 32.06 pp), concentrating in required parts, geometric validity, and multi-entity contact."
    },
    {
      "num": 5,
      "stage": "Stage II · Proxy-to-Video",
      "title": "L1 blockouts maximize photorealism; L3 exposes a fundamental control–realism trade-off.",
      "metric": "Fidelity 3.97→4.17 vs. Realism 3.95→2.96",
      "detail": "Across six video backends on 205 tasks, L1→L2→L3 adds +0.20 mean proxy fidelity (3.97 → 4.11 → 4.17) at the cost of −0.99 Perceptual Realism (3.95 → 3.53 → 2.96), with L1 > L2 > L3 on every backend."
    },
    {
      "num": 6,
      "stage": "Stage II · Proxy-to-Video",
      "title": "Text prompts and 3D proxies compete for directorial control.",
      "metric": "Orthogonal division of labor",
      "detail": "Verbose kinematic prompts clash with the proxy's locked spatiotemporal plan. Effective prompting delegates layout, camera paths, and timing to the 3D proxy while restricting text to materials, lighting, and identity."
    },
    {
      "num": 7,
      "stage": "Stage II · Proxy-to-Video",
      "title": "Seedance 2.5 leads L1 control & realism; Kling 4.0 best preserves realism at L3.",
      "metric": "Seedance L1 (4.46 / 4.29) · Kling L3 Realism 3.29",
      "detail": "Seedance 2.5 leads both fidelity and realism at L1, and stays the strictest follower at L3 (4.64 fidelity, 2.90 realism), whereas Kling 4.0 retains higher L3 realism (3.29) by slightly relaxing stiff proxy kinematics."
    },
    {
      "num": 8,
      "stage": "Stage III · End-to-End",
      "title": "L1 leads all proxy tiers end-to-end, while text-only Native still leads overall visual quality.",
      "metric": "L1 > L2 > L3 on all 4 backends",
      "detail": "Because general-purpose code agents author mechanical camera moves and keyframe interpolations, dense proxies pull video models away from their natural priors; on I2V, however, L1 matches or slightly exceeds Native on MiniMax (+0.10) and Kling (+0.06)."
    },
    {
      "num": 9,
      "stage": "Stage III · End-to-End",
      "title": "Finer proxies raise Instruction Following & Temporal Consistency while taxing Motion Naturalness.",
      "metric": "L1 beats L3 in Motion Naturalness by +0.48 to +0.67",
      "detail": "Current omni-reference generators treat dense conditioning as a rigid pixel template rather than a semantic guide, motivating adaptive proxy degradation and local motion reconstruction."
    },
    {
      "num": 10,
      "stage": "Stage III · End-to-End",
      "title": "L3 uniquely boosts fidelity to original image and video references.",
      "metric": "I2V Source +0.34..+0.52 · V2V Source +0.24..+0.46",
      "detail": "Detailed L3 proxies preserve image spatial layout and video event ordering significantly better than L1, demonstrating why structural detail should be allocated selectively where source constraints require it."
    }
  ],
  "bibtex": "@misc{jiang2026previsworldbenchmarkingagenticvideo,\n  title={PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization},\n  author={Chenxing Jiang and Zihao Yang and Zhaohai Li and Xinyu Fang and Shifeng Liu and Songtao Jiang and Shuming Liu and Xin Zhou and Zongchuang Zhao and Zichao Nie and Sibo Song and Sirui Zhao and Bang Zhang and Yawen Zeng and Shaofeng Zhang and Dayiheng Liu and Fei Huang and Yu Cheng and Bo Zheng and Xiaoyong Zhu and Houwen Peng and Zhibo Yang},\n  year={2026},\n  eprint={2612.02018},\n  archivePrefix={arXiv},\n  primaryClass={cs.CV},\n  url={https://arxiv.org/abs/2612.02018},\n}",
  "showcases": {
    "l1_spotlight": [
      {
        "id": "downhill-skiing",
        "benchmark_scene": "i2c_case0043",
        "title": "Downhill skiing",
        "category": "FPV Sports & Camera",
        "blurb": "Minimal L1 slope and gate blockouts guide high-speed FPV carving turns, snow spray, and mountain lighting (R = 5.00, Q3 = 5.0).",
        "backend": "Seedance 2.5",
        "agent": "GPT-6 Astra",
        "level": "L1",
        "proxy": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/5c2be93a574c.mp4",
          "poster": "assets/media/showcases/l1_spotlight/5c2be93a574c.jpg",
          "duration": 16.0,
          "sha256_prefix": "5c2be93a574c"
        },
        "output": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/bc213cf1ea81.mp4",
          "poster": "assets/media/showcases/l1_spotlight/bc213cf1ea81.jpg",
          "duration": 16.04,
          "sha256_prefix": "bc213cf1ea81"
        },
        "scores": {
          "R1": 5.0,
          "R2": 5.0,
          "R3": 5.0,
          "R4": 5.0,
          "R5": 5.0,
          "R6": 5.0,
          "R7": 5.0,
          "IF": 4.0,
          "Q1": 5.0,
          "Q2": 5.0,
          "Q3": 5.0,
          "R": 5.0
        }
      },
      {
        "id": "flower-blooming",
        "benchmark_scene": "i2c_case0072",
        "title": "Flower blooming",
        "category": "Organic Growth",
        "blurb": "Coarse L1 petal massing drives smooth botanical unfolding with natural dewdrops and subsurface scattering (R = 4.86, Q3 = 4.5).",
        "backend": "Seedance 2.5",
        "agent": "GPT-6 Astra",
        "level": "L1",
        "proxy": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/dde460c3617d.mp4",
          "poster": "assets/media/showcases/l1_spotlight/dde460c3617d.jpg",
          "duration": 18.0,
          "sha256_prefix": "dde460c3617d"
        },
        "output": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/df1457608756.mp4",
          "poster": "assets/media/showcases/l1_spotlight/df1457608756.jpg",
          "duration": 18.04,
          "sha256_prefix": "df1457608756"
        },
        "scores": {
          "R1": 4.0,
          "R2": 5.0,
          "R3": 5.0,
          "R4": 5.0,
          "R5": 5.0,
          "R6": 5.0,
          "R7": 5.0,
          "IF": 4.0,
          "Q1": 5.0,
          "Q2": 5.0,
          "Q3": 4.5,
          "R": 4.86
        }
      },
      {
        "id": "robotic-welding",
        "benchmark_scene": "v2c_b2x_rob_02",
        "title": "Robotic welding",
        "category": "Industrial Robotics",
        "blurb": "L1 kinematic arm volumes lock multi-station timing while Seedance 2.5 renders realistic arc sparks and metallic reflections (R = 4.86, Q3 = 5.0).",
        "backend": "Seedance 2.5",
        "agent": "GPT-6 Astra",
        "level": "L1",
        "proxy": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/5ea19fe2b402.mp4",
          "poster": "assets/media/showcases/l1_spotlight/5ea19fe2b402.jpg",
          "duration": 25.0,
          "sha256_prefix": "5ea19fe2b402"
        },
        "output": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/db3e27c793c9.mp4",
          "poster": "assets/media/showcases/l1_spotlight/db3e27c793c9.jpg",
          "duration": 25.04,
          "sha256_prefix": "db3e27c793c9"
        },
        "scores": {
          "R1": 5.0,
          "R2": 5.0,
          "R3": 4.5,
          "R4": 4.5,
          "R5": 5.0,
          "R6": 5.0,
          "R7": 5.0,
          "IF": 4.0,
          "Q1": 5.0,
          "Q2": 5.0,
          "Q3": 5.0,
          "R": 4.86
        }
      },
      {
        "id": "forest-chase",
        "benchmark_scene": "v2c_hb2_film_041",
        "title": "Forest chase",
        "category": "Dynamic Tracking",
        "blurb": "Cylindrical tree trunks and runner proxy enforce exact slalom occlusions through dense woodland foliage (R = 4.79, Q3 = 5.0).",
        "backend": "Seedance 2.5",
        "agent": "GPT-6 Astra",
        "level": "L1",
        "proxy": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/b5f3aef1ca94.mp4",
          "poster": "assets/media/showcases/l1_spotlight/b5f3aef1ca94.jpg",
          "duration": 18.03,
          "sha256_prefix": "b5f3aef1ca94"
        },
        "output": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/e764d2cb7524.mp4",
          "poster": "assets/media/showcases/l1_spotlight/e764d2cb7524.jpg",
          "duration": 19.04,
          "sha256_prefix": "e764d2cb7524"
        },
        "scores": {
          "R1": 5.0,
          "R2": 5.0,
          "R3": 3.5,
          "R4": 5.0,
          "R5": 5.0,
          "R6": 5.0,
          "R7": 5.0,
          "IF": 4.0,
          "Q1": 4.5,
          "Q2": 5.0,
          "Q3": 5.0,
          "R": 4.79
        }
      },
      {
        "id": "highway-choreography",
        "benchmark_scene": "t2c_scene-case0006",
        "title": "Highway choreography",
        "category": "Multi-Subject Action",
        "blurb": "L1 vehicle grid and performer capsules coordinate ensemble dance and skateboarding across an elevated overpass (R = 4.29, Q3 = 5.0).",
        "backend": "Seedance 2.5",
        "agent": "GPT-6 Astra",
        "level": "L1",
        "proxy": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/238efe4612f6.mp4",
          "poster": "assets/media/showcases/l1_spotlight/238efe4612f6.jpg",
          "duration": 30.04,
          "sha256_prefix": "238efe4612f6"
        },
        "output": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/599561e17e75.mp4",
          "poster": "assets/media/showcases/l1_spotlight/599561e17e75.jpg",
          "duration": 31.08,
          "sha256_prefix": "599561e17e75"
        },
        "scores": {
          "R1": 5.0,
          "R2": 3.5,
          "R3": 3.0,
          "R4": 4.0,
          "R5": 4.5,
          "R6": 5.0,
          "R7": 5.0,
          "Q1": 4.0,
          "Q2": 5.0,
          "Q3": 5.0,
          "IF": 3.5,
          "R": 4.29
        }
      },
      {
        "id": "giant-pinball",
        "benchmark_scene": "t2c_scene-case0044",
        "title": "Inside a giant pinball machine",
        "category": "Surreal Worldbuilding",
        "blurb": "Simple geometric bumpers and ball trajectories anchor a complex miniature-city pinball adventure (R = 4.71, Q3 = 4.0).",
        "backend": "Seedance 2.5",
        "agent": "GPT-6 Astra",
        "level": "L1",
        "proxy": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/091ecbd54b03.mp4",
          "poster": "assets/media/showcases/l1_spotlight/091ecbd54b03.jpg",
          "duration": 30.0,
          "sha256_prefix": "091ecbd54b03"
        },
        "output": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/d503a98b8e27.mp4",
          "poster": "assets/media/showcases/l1_spotlight/d503a98b8e27.jpg",
          "duration": 30.04,
          "sha256_prefix": "d503a98b8e27"
        },
        "scores": {
          "R1": 5.0,
          "R2": 4.0,
          "R3": 4.0,
          "R4": 5.0,
          "R5": 5.0,
          "R6": 5.0,
          "R7": 5.0,
          "Q1": 3.5,
          "Q2": 5.0,
          "Q3": 4.0,
          "IF": 3.5,
          "R": 4.71
        }
      },
      {
        "id": "liquid-and-light",
        "benchmark_scene": "i2c_case0005",
        "title": "Liquid and light",
        "category": "Fluid & Refraction",
        "blurb": "L1 glassware and pour cylinders guide crisp liquid meniscus rise and caustic glass refraction (R = 4.86, Q3 = 4.5).",
        "backend": "Seedance 2.5",
        "agent": "GPT-6 Astra",
        "level": "L1",
        "proxy": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/a84984bc5f1d.mp4",
          "poster": "assets/media/showcases/l1_spotlight/a84984bc5f1d.jpg",
          "duration": 7.2,
          "sha256_prefix": "a84984bc5f1d"
        },
        "output": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/307c19e9e563.mp4",
          "poster": "assets/media/showcases/l1_spotlight/307c19e9e563.jpg",
          "duration": 8.04,
          "sha256_prefix": "307c19e9e563"
        },
        "scores": {
          "R1": 5.0,
          "R2": 4.0,
          "R3": 5.0,
          "R4": 5.0,
          "R5": 5.0,
          "R6": 5.0,
          "R7": 5.0,
          "Q1": 5.0,
          "Q2": 5.0,
          "Q3": 4.5,
          "IF": 4.0,
          "R": 4.86
        }
      },
      {
        "id": "sunlit-home",
        "benchmark_scene": "i2c_case0052",
        "title": "Into the sunlit home",
        "category": "Architectural Walkthrough",
        "blurb": "Room-scale L1 massing locks doorway transitions and parallax while preserving warm daylight interior realism (R = 4.86, Q3 = 5.0).",
        "backend": "Seedance 2.5",
        "agent": "GPT-6 Astra",
        "level": "L1",
        "proxy": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/d08969822ea1.mp4",
          "poster": "assets/media/showcases/l1_spotlight/d08969822ea1.jpg",
          "duration": 7.0,
          "sha256_prefix": "d08969822ea1"
        },
        "output": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/l1_spotlight/5dfc3080a914.mp4",
          "poster": "assets/media/showcases/l1_spotlight/5dfc3080a914.jpg",
          "duration": 7.04,
          "sha256_prefix": "5dfc3080a914"
        },
        "scores": {
          "R1": 5.0,
          "R2": 4.0,
          "R3": 5.0,
          "R4": 5.0,
          "R5": 5.0,
          "R6": 5.0,
          "R7": 5.0,
          "Q1": 5.0,
          "Q2": 5.0,
          "Q3": 5.0,
          "IF": 4.0,
          "R": 4.86
        }
      }
    ],
    "e2e_code_agents": [
      {
        "id": "stage-combat",
        "benchmark_scene": "T2C_human-case0022",
        "modality": "T2C",
        "title": "Stage combat",
        "domain": "Articulated martial duet",
        "level": "L2",
        "focus": "Hold downstream Seedance 2.5 fixed at L2 and compare how 8 frontier code agents stage weapon parries, dueling distance, and cross-shot continuity.",
        "prompt_excerpt": "A 20-second, silent, continuous stage martial-arts performance featuring exactly two adult costumed performers, one with a spear and one with a curved knife. Landscape 1280×720 composition at 24 fps. Present the richly patterned stage costumes, painted faces, reflective weapons, fabric folds and fast, coordinated choreography in full visible detail. No cuts, skipped action or noticeable zoom. The time ranges below ar…",
        "entries": [
          {
            "agent_id": "gpt6",
            "agent_name": "GPT-6 Astra",
            "harness": "Codex",
            "icon": "assets/icons/openai.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/7b73b83db7e6.mp4",
              "poster": "assets/media/showcases/e2e_agents/7b73b83db7e6.jpg",
              "duration": 20.0,
              "sha256_prefix": "7b73b83db7e6"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/74f9a502d503.mp4",
              "poster": "assets/media/showcases/e2e_agents/74f9a502d503.jpg",
              "duration": 20.04,
              "sha256_prefix": "74f9a502d503"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 5.0,
              "V4": 5.0,
              "V5": 5.0,
              "V6": 5.0,
              "V7": 4.0,
              "mean": 4.57
            }
          },
          {
            "agent_id": "opus55",
            "agent_name": "Claude Opus 5.5",
            "harness": "Claude Code",
            "icon": "assets/icons/claude.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/e8b9c405cf85.mp4",
              "poster": "assets/media/showcases/e2e_agents/e8b9c405cf85.jpg",
              "duration": 20.0,
              "sha256_prefix": "e8b9c405cf85"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/f77428d3a2ea.mp4",
              "poster": "assets/media/showcases/e2e_agents/f77428d3a2ea.jpg",
              "duration": 20.04,
              "sha256_prefix": "f77428d3a2ea"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 4.0,
              "V4": 3.0,
              "V5": 2.0,
              "V6": 3.0,
              "V7": 3.0,
              "mean": 3.29
            }
          },
          {
            "agent_id": "gpt61sol",
            "agent_name": "GPT-6.1 Sol",
            "harness": "Codex",
            "icon": "assets/icons/openai.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/0b090d3fde93.mp4",
              "poster": "assets/media/showcases/e2e_agents/0b090d3fde93.jpg",
              "duration": 20.0,
              "sha256_prefix": "0b090d3fde93"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/917ff5a6adcb.mp4",
              "poster": "assets/media/showcases/e2e_agents/917ff5a6adcb.jpg",
              "duration": 20.0,
              "sha256_prefix": "917ff5a6adcb"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 5.0,
              "V4": 5.0,
              "V5": 5.0,
              "V6": 4.0,
              "V7": 3.0,
              "mean": 4.29
            }
          },
          {
            "agent_id": "gemini4argon",
            "agent_name": "Gemini-4-Argon",
            "harness": "Codex",
            "icon": "assets/icons/gemini.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/ce65e85736e0.mp4",
              "poster": "assets/media/showcases/e2e_agents/ce65e85736e0.jpg",
              "duration": 20.0,
              "sha256_prefix": "ce65e85736e0"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/93abc44ed9ee.mp4",
              "poster": "assets/media/showcases/e2e_agents/93abc44ed9ee.jpg",
              "duration": 20.0,
              "sha256_prefix": "93abc44ed9ee"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 5.0,
              "V4": 5.0,
              "V5": 5.0,
              "V6": 5.0,
              "V7": 4.0,
              "mean": 4.57
            }
          },
          {
            "agent_id": "qwen38max",
            "agent_name": "Qwen3.8 Max",
            "harness": "Claude Code",
            "icon": "assets/icons/qwen.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/faa001e63d83.mp4",
              "poster": "assets/media/showcases/e2e_agents/faa001e63d83.jpg",
              "duration": 20.0,
              "sha256_prefix": "faa001e63d83"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/4dcf6fbc7e0d.mp4",
              "poster": "assets/media/showcases/e2e_agents/4dcf6fbc7e0d.jpg",
              "duration": 20.04,
              "sha256_prefix": "4dcf6fbc7e0d"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 4.0,
              "V4": 1.0,
              "V5": 1.0,
              "V6": 2.0,
              "V7": 3.0,
              "mean": 2.71
            }
          },
          {
            "agent_id": "deepseekflash",
            "agent_name": "DeepSeek-Flash",
            "harness": "Claude Code",
            "icon": "assets/icons/deepseek.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/6477ed64b9cd.mp4",
              "poster": "assets/media/showcases/e2e_agents/6477ed64b9cd.jpg",
              "duration": 20.0,
              "sha256_prefix": "6477ed64b9cd"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/a7bf40fdcbe6.mp4",
              "poster": "assets/media/showcases/e2e_agents/a7bf40fdcbe6.jpg",
              "duration": 20.0,
              "sha256_prefix": "a7bf40fdcbe6"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 3.0,
              "V4": 1.0,
              "V5": 1.0,
              "V6": 2.0,
              "V7": 3.0,
              "mean": 2.57
            }
          },
          {
            "agent_id": "glm53flash",
            "agent_name": "GLM-5.3-Flash",
            "harness": "Claude Code",
            "icon": "assets/icons/zai.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/e6acb36912fc.mp4",
              "poster": "assets/media/showcases/e2e_agents/e6acb36912fc.jpg",
              "duration": 20.0,
              "sha256_prefix": "e6acb36912fc"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/840856d08c75.mp4",
              "poster": "assets/media/showcases/e2e_agents/840856d08c75.jpg",
              "duration": 20.0,
              "sha256_prefix": "840856d08c75"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 2.0,
              "V4": 1.0,
              "V5": 1.0,
              "V6": 2.0,
              "V7": 3.0,
              "mean": 2.43
            }
          }
        ]
      },
      {
        "id": "basketball-freestyle",
        "benchmark_scene": "T2C_human-case0014",
        "modality": "T2C",
        "title": "Basketball freestyle",
        "domain": "Ball-body contact & rhythm",
        "level": "L2",
        "focus": "Compare dribble contact timing, spin transfers, and court camera framing across all 8 upstream code agents driving Seedance 2.5 at L2.",
        "prompt_excerpt": "A 15-second, 1280 × 720, 24 fps silent video of one adult male performer doing continuous basketball manipulation with exactly one basketball. One uninterrupted shot, no cuts, replays, freeze frames, or audio. Preserve the detailed sports-performance appearance, fabric and ball textures, stadium illumination, perspective, and directional motion blur described below. No unrelated overlays, subtitles, watermarks, or st…",
        "entries": [
          {
            "agent_id": "gpt6",
            "agent_name": "GPT-6 Astra",
            "harness": "Codex",
            "icon": "assets/icons/openai.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/ef9be3a95233.mp4",
              "poster": "assets/media/showcases/e2e_agents/ef9be3a95233.jpg",
              "duration": 15.0,
              "sha256_prefix": "ef9be3a95233"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/92df7fd300fe.mp4",
              "poster": "assets/media/showcases/e2e_agents/92df7fd300fe.jpg",
              "duration": 15.04,
              "sha256_prefix": "92df7fd300fe"
            },
            "scores": {
              "V1": 3.0,
              "V2": 4.0,
              "V3": 4.0,
              "V4": 2.0,
              "V5": 2.0,
              "V6": 4.0,
              "V7": 4.0,
              "mean": 3.29
            }
          },
          {
            "agent_id": "opus55",
            "agent_name": "Claude Opus 5.5",
            "harness": "Claude Code",
            "icon": "assets/icons/claude.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/6a14833ab081.mp4",
              "poster": "assets/media/showcases/e2e_agents/6a14833ab081.jpg",
              "duration": 15.0,
              "sha256_prefix": "6a14833ab081"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/5c72db19905a.mp4",
              "poster": "assets/media/showcases/e2e_agents/5c72db19905a.jpg",
              "duration": 15.04,
              "sha256_prefix": "5c72db19905a"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 4.0,
              "V4": 4.0,
              "V5": 4.0,
              "V6": 4.0,
              "V7": 3.0,
              "mean": 3.86
            }
          },
          {
            "agent_id": "gpt61sol",
            "agent_name": "GPT-6.1 Sol",
            "harness": "Codex",
            "icon": "assets/icons/openai.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/2d21265f9eaa.mp4",
              "poster": "assets/media/showcases/e2e_agents/2d21265f9eaa.jpg",
              "duration": 15.0,
              "sha256_prefix": "2d21265f9eaa"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/3a6bcd35bc87.mp4",
              "poster": "assets/media/showcases/e2e_agents/3a6bcd35bc87.jpg",
              "duration": 15.0,
              "sha256_prefix": "3a6bcd35bc87"
            },
            "scores": {
              "V1": 2.0,
              "V2": 4.0,
              "V3": 3.0,
              "V4": 1.0,
              "V5": 1.0,
              "V6": 2.0,
              "V7": 4.0,
              "mean": 2.43
            }
          },
          {
            "agent_id": "gemini4argon",
            "agent_name": "Gemini-4-Argon",
            "harness": "Codex",
            "icon": "assets/icons/gemini.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/283ed90025da.mp4",
              "poster": "assets/media/showcases/e2e_agents/283ed90025da.jpg",
              "duration": 15.0,
              "sha256_prefix": "283ed90025da"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/82ccc38053b4.mp4",
              "poster": "assets/media/showcases/e2e_agents/82ccc38053b4.jpg",
              "duration": 15.0,
              "sha256_prefix": "82ccc38053b4"
            },
            "scores": {
              "V1": 2.0,
              "V2": 5.0,
              "V3": 4.0,
              "V4": 2.0,
              "V5": 2.0,
              "V6": 3.0,
              "V7": 3.0,
              "mean": 3.0
            }
          },
          {
            "agent_id": "qwen38max",
            "agent_name": "Qwen3.8 Max",
            "harness": "Claude Code",
            "icon": "assets/icons/qwen.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/8cbf77d78795.mp4",
              "poster": "assets/media/showcases/e2e_agents/8cbf77d78795.jpg",
              "duration": 15.0,
              "sha256_prefix": "8cbf77d78795"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/3d4eedfa90cb.mp4",
              "poster": "assets/media/showcases/e2e_agents/3d4eedfa90cb.jpg",
              "duration": 15.04,
              "sha256_prefix": "3d4eedfa90cb"
            },
            "scores": {
              "V1": 2.0,
              "V2": 4.0,
              "V3": 4.0,
              "V4": 3.0,
              "V5": 3.0,
              "V6": 3.0,
              "V7": 4.0,
              "mean": 3.29
            }
          },
          {
            "agent_id": "deepseekflash",
            "agent_name": "DeepSeek-Flash",
            "harness": "Claude Code",
            "icon": "assets/icons/deepseek.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/386ad3e248f7.mp4",
              "poster": "assets/media/showcases/e2e_agents/386ad3e248f7.jpg",
              "duration": 15.0,
              "sha256_prefix": "386ad3e248f7"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/b427a182d77b.mp4",
              "poster": "assets/media/showcases/e2e_agents/b427a182d77b.jpg",
              "duration": 15.0,
              "sha256_prefix": "b427a182d77b"
            },
            "scores": {
              "V1": 2.0,
              "V2": 5.0,
              "V3": 3.0,
              "V4": 1.0,
              "V5": 1.0,
              "V6": 2.0,
              "V7": 3.0,
              "mean": 2.43
            }
          },
          {
            "agent_id": "glm53flash",
            "agent_name": "GLM-5.3-Flash",
            "harness": "Claude Code",
            "icon": "assets/icons/zai.png",
            "level": "L2",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/82ff4eccbbcb.mp4",
              "poster": "assets/media/showcases/e2e_agents/82ff4eccbbcb.jpg",
              "duration": 15.0,
              "sha256_prefix": "82ff4eccbbcb"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/133d0db542d8.mp4",
              "poster": "assets/media/showcases/e2e_agents/133d0db542d8.jpg",
              "duration": 15.0,
              "sha256_prefix": "133d0db542d8"
            },
            "scores": {
              "V1": 2.0,
              "V2": 2.0,
              "V3": 2.0,
              "V4": 1.0,
              "V5": 1.0,
              "V6": 1.0,
              "V7": 2.0,
              "mean": 1.57
            }
          }
        ]
      },
      {
        "id": "ruby-ring",
        "benchmark_scene": "I2C_case0011",
        "modality": "I2C",
        "title": "Ruby ring",
        "domain": "Fine jewelry geometry (L3)",
        "level": "L3",
        "focus": "Inspect L3 detailed prong setting, gemstone facets, and 360° turntable stability constructed by all 8 code agents from the same reference image.",
        "prompt_excerpt": "制作一段15.4秒的横屏珠宝棚拍产品展示视频，画面1280×720、30 fps。全片只有一个连续固定镜头，以写实的产品摄影质感展示一枚银色红宝石戒指在鲜红色丝绒展示块上缓慢自转约一整圈。保持黑、亮银、深红与鲜红的鲜明对比，突出抛光金属和厚实弧面宝石上的棚灯反射。全片静音，无音乐、对白、音效、字幕、社交图标或推广叠加内容。\n\n【场景、主体数量与构图】\n画面中只有一枚完整戒指、一个红色丝绒展示块和接近全黑的背景，没有人物、手、其他珠宝或其他产品。灯光只通过照明和反射体现，画内不出现灯架、相机、支撑杆、转台或驱动机构。\n\n开场戒指斜立在展示块上，位于画面下半部偏右，整体宽度约占画面三成、高度约占画面四成半。戒指上缘约在画面中部以下，下缘贴近展示块顶面；周围尤其上方和左方保留大面积黑色负空间。不将主体放大到占满画面，不把产品整体重新居中。\n\n开场宝石朝向画面右侧，主要显露深红色厚弧面的狭窄侧缘；银色镂空肩部与戒圈内孔朝向镜头。高起的宝…",
        "entries": [
          {
            "agent_id": "gpt6",
            "agent_name": "GPT-6 Astra",
            "harness": "Codex",
            "icon": "assets/icons/openai.png",
            "level": "L3",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/abb0e9c3a9e7.mp4",
              "poster": "assets/media/showcases/e2e_agents/abb0e9c3a9e7.jpg",
              "duration": 15.4,
              "sha256_prefix": "abb0e9c3a9e7"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/c2e30a4a92b9.mp4",
              "poster": "assets/media/showcases/e2e_agents/c2e30a4a92b9.jpg",
              "duration": 16.04,
              "sha256_prefix": "c2e30a4a92b9"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 4.0,
              "V4": 5.0,
              "V5": 5.0,
              "V6": 4.0,
              "V7": 4.0,
              "mean": 4.29,
              "S1": 3.0,
              "S2": 2.0,
              "S3": 3.0
            }
          },
          {
            "agent_id": "opus55",
            "agent_name": "Claude Opus 5.5",
            "harness": "Claude Code",
            "icon": "assets/icons/claude.png",
            "level": "L3",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/68d752afbeb3.mp4",
              "poster": "assets/media/showcases/e2e_agents/68d752afbeb3.jpg",
              "duration": 15.4,
              "sha256_prefix": "68d752afbeb3"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/8a382262339a.mp4",
              "poster": "assets/media/showcases/e2e_agents/8a382262339a.jpg",
              "duration": 16.04,
              "sha256_prefix": "8a382262339a"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 4.0,
              "V4": 5.0,
              "V5": 5.0,
              "V6": 4.0,
              "V7": 4.0,
              "mean": 4.29,
              "S1": 4.0,
              "S2": 3.0,
              "S3": 4.0
            }
          },
          {
            "agent_id": "gpt61sol",
            "agent_name": "GPT-6.1 Sol",
            "harness": "Codex",
            "icon": "assets/icons/openai.png",
            "level": "L3",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/c0cc31c283da.mp4",
              "poster": "assets/media/showcases/e2e_agents/c0cc31c283da.jpg",
              "duration": 15.0,
              "sha256_prefix": "c0cc31c283da"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/bbfe2744d07b.mp4",
              "poster": "assets/media/showcases/e2e_agents/bbfe2744d07b.jpg",
              "duration": 15.0,
              "sha256_prefix": "bbfe2744d07b"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 4.0,
              "V4": 5.0,
              "V5": 5.0,
              "V6": 4.0,
              "V7": 4.0,
              "mean": 4.29,
              "S1": 2.0,
              "S2": 3.0,
              "S3": 4.0
            }
          },
          {
            "agent_id": "gemini4argon",
            "agent_name": "Gemini-4-Argon",
            "harness": "Codex",
            "icon": "assets/icons/gemini.png",
            "level": "L3",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/d677dcad033c.mp4",
              "poster": "assets/media/showcases/e2e_agents/d677dcad033c.jpg",
              "duration": 15.0,
              "sha256_prefix": "d677dcad033c"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/42b003d147ed.mp4",
              "poster": "assets/media/showcases/e2e_agents/42b003d147ed.jpg",
              "duration": 15.0,
              "sha256_prefix": "42b003d147ed"
            },
            "scores": {
              "V1": 3.0,
              "V2": 5.0,
              "V3": 3.0,
              "V4": 5.0,
              "V5": 5.0,
              "V6": 4.0,
              "V7": 4.0,
              "mean": 4.14,
              "S1": 3.0,
              "S2": 3.0,
              "S3": 5.0
            }
          },
          {
            "agent_id": "qwen38max",
            "agent_name": "Qwen3.8 Max",
            "harness": "Claude Code",
            "icon": "assets/icons/qwen.png",
            "level": "L3",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/7a3ac6fd88ae.mp4",
              "poster": "assets/media/showcases/e2e_agents/7a3ac6fd88ae.jpg",
              "duration": 15.4,
              "sha256_prefix": "7a3ac6fd88ae"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/b7314133452c.mp4",
              "poster": "assets/media/showcases/e2e_agents/b7314133452c.jpg",
              "duration": 16.04,
              "sha256_prefix": "b7314133452c"
            },
            "scores": {
              "V1": 2.0,
              "V2": 5.0,
              "V3": 4.0,
              "V4": 5.0,
              "V5": 5.0,
              "V6": 4.0,
              "V7": 4.0,
              "mean": 4.14,
              "S1": 2.0,
              "S2": 2.0,
              "S3": 3.0
            }
          },
          {
            "agent_id": "deepseekflash",
            "agent_name": "DeepSeek-Flash",
            "harness": "Claude Code",
            "icon": "assets/icons/deepseek.png",
            "level": "L3",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/559406d8c87c.mp4",
              "poster": "assets/media/showcases/e2e_agents/559406d8c87c.jpg",
              "duration": 15.0,
              "sha256_prefix": "559406d8c87c"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/4e2ce00e18a8.mp4",
              "poster": "assets/media/showcases/e2e_agents/4e2ce00e18a8.jpg",
              "duration": 15.0,
              "sha256_prefix": "4e2ce00e18a8"
            },
            "scores": {
              "V1": 3.0,
              "V2": 4.0,
              "V3": 4.0,
              "V4": 4.0,
              "V5": 4.0,
              "V6": 4.0,
              "V7": 4.0,
              "mean": 3.86,
              "S1": 3.0,
              "S2": 2.0,
              "S3": 4.0
            }
          },
          {
            "agent_id": "glm53flash",
            "agent_name": "GLM-5.3-Flash",
            "harness": "Claude Code",
            "icon": "assets/icons/zai.png",
            "level": "L3",
            "backend": "Seedance 2.5",
            "proxy": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/b16e12c49c78.mp4",
              "poster": "assets/media/showcases/e2e_agents/b16e12c49c78.jpg",
              "duration": 15.0,
              "sha256_prefix": "b16e12c49c78"
            },
            "output": {
              "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/2d9bb15d69aa10049c8005c97bccf479cc33bb6d/assets/media/showcases/e2e_agents/944078febf71.mp4",
              "poster": "assets/media/showcases/e2e_agents/944078febf71.jpg",
              "duration": 15.0,
              "sha256_prefix": "944078febf71"
            },
            "scores": {
              "V1": 2.0,
              "V2": 4.0,
              "V3": 3.0,
              "V4": 4.0,
              "V5": 4.0,
              "V6": 3.0,
              "V7": 4.0,
              "mean": 3.43,
              "S1": 2.0,
              "S2": 2.0,
              "S3": 5.0
            }
          }
        ]
      }
    ],
    "e2e_native_vs_proxy": [
      {
        "id": "lathe-machining-l2",
        "benchmark_scene": "I2C_case0008",
        "modality": "I2V",
        "title": "Lathe machining",
        "verdict": "improved",
        "verdict_label": "Proxy Gain (+1.14)",
        "level": "L2",
        "agent_id": "gpt6",
        "agent_name": "GPT-6 Astra",
        "agent_icon": "assets/icons/openai.png",
        "backend": "Seedance 2.5",
        "focus": "Task fulfillment (V1: 2→4), temporal consistency (V2: 3→5), and motion naturalness (V5: 3→5) improve together.",
        "watch": "Watch ordered feed cutting, stepped shaft turning, and end-face drilling transitions — Native drifts out of sequence.",
        "prompt_excerpt": "Create a 30-second, silent, landscape 1280×720 video at 30 fps: a high-fidelity, realistic three-dimensional industrial macro close-up of machining inside a lathe. Show one continuously clamped workpiece undergoing turning, finish turning, a tool change, narrow-groove machining, and centered end-face drilling. Maintain a single essentially locked side-view shot throughout. The time intervals below…",
        "native_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/d7c03e78b304.mp4",
          "poster": "assets/media/showcases/e2e_native/d7c03e78b304.jpg",
          "duration": 30.0,
          "sha256_prefix": "d7c03e78b304"
        },
        "proxy_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/4351ca9771e1.mp4",
          "poster": "assets/media/showcases/e2e_native/4351ca9771e1.jpg",
          "duration": 30.0,
          "sha256_prefix": "4351ca9771e1"
        },
        "conditioned_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/418e775d8c12.mp4",
          "poster": "assets/media/showcases/e2e_native/418e775d8c12.jpg",
          "duration": 30.04,
          "sha256_prefix": "418e775d8c12"
        },
        "native_scores": {
          "V1": 2.0,
          "V2": 3.0,
          "V3": 4.0,
          "V4": 3.0,
          "V5": 3.0,
          "V6": 4.0,
          "V7": 4.0,
          "mean": 3.29
        },
        "proxy_scores": {
          "V1": 4.0,
          "V2": 5.0,
          "V3": 4.0,
          "V4": 5.0,
          "V5": 5.0,
          "V6": 4.0,
          "V7": 4.0,
          "mean": 4.43,
          "S1": 3.0,
          "S2": 5.0,
          "S3": 4.0
        },
        "mean_delta": 1.14,
        "highlights": [
          {
            "key": "V1",
            "label": "Instruction Following",
            "native": 2.0,
            "proxy": 4.0,
            "delta": 2.0
          },
          {
            "key": "V2",
            "label": "Temporal Consistency",
            "native": 3.0,
            "proxy": 5.0,
            "delta": 2.0
          },
          {
            "key": "V5",
            "label": "Motion Naturalness",
            "native": 3.0,
            "proxy": 5.0,
            "delta": 2.0
          }
        ]
      },
      {
        "id": "stage-combat-l2",
        "benchmark_scene": "T2C_human-case0022",
        "modality": "T2V",
        "title": "Stage combat",
        "verdict": "improved",
        "verdict_label": "Proxy Gain (+1.14)",
        "level": "L2",
        "agent_id": "gpt6",
        "agent_name": "GPT-6 Astra",
        "agent_icon": "assets/icons/openai.png",
        "backend": "Seedance 2.5",
        "focus": "Dual-performer temporal consistency (V2: 3→5), visual quality (V3: 3→5), and instruction following (V1: 2→3) advance markedly.",
        "watch": "Watch spear-blade exchanges, advancing/retreating footwork, and persistent actor identities across cuts.",
        "prompt_excerpt": "A 20-second, silent, continuous stage martial-arts performance featuring exactly two adult costumed performers, one with a spear and one with a curved knife. Landscape 1280×720 composition at 24 fps. Present the richly patterned stage costumes, painted faces, reflective weapons, fabric folds and fast, coordinated choreography in full visible detail. No cuts, skipped action or noticeable zoom. The …",
        "native_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/42a7909e1984.mp4",
          "poster": "assets/media/showcases/e2e_native/42a7909e1984.jpg",
          "duration": 20.0,
          "sha256_prefix": "42a7909e1984"
        },
        "proxy_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/7b73b83db7e6.mp4",
          "poster": "assets/media/showcases/e2e_native/7b73b83db7e6.jpg",
          "duration": 20.0,
          "sha256_prefix": "7b73b83db7e6"
        },
        "conditioned_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/74f9a502d503.mp4",
          "poster": "assets/media/showcases/e2e_native/74f9a502d503.jpg",
          "duration": 20.04,
          "sha256_prefix": "74f9a502d503"
        },
        "native_scores": {
          "V1": 2.0,
          "V2": 3.0,
          "V3": 3.0,
          "V4": 4.0,
          "V5": 4.0,
          "V6": 4.0,
          "V7": 4.0,
          "mean": 3.43
        },
        "proxy_scores": {
          "V1": 3.0,
          "V2": 5.0,
          "V3": 5.0,
          "V4": 5.0,
          "V5": 5.0,
          "V6": 5.0,
          "V7": 4.0,
          "mean": 4.57
        },
        "mean_delta": 1.14,
        "highlights": [
          {
            "key": "V1",
            "label": "Instruction Following",
            "native": 2.0,
            "proxy": 3.0,
            "delta": 1.0
          },
          {
            "key": "V2",
            "label": "Temporal Consistency",
            "native": 3.0,
            "proxy": 5.0,
            "delta": 2.0
          },
          {
            "key": "V3",
            "label": "Visual Quality",
            "native": 3.0,
            "proxy": 5.0,
            "delta": 2.0
          }
        ]
      },
      {
        "id": "convertible-turntable-l2",
        "benchmark_scene": "I2C_case0001",
        "modality": "I2V",
        "title": "Convertible turntable",
        "verdict": "improved",
        "verdict_label": "Proxy Gain (+0.57)",
        "level": "L2",
        "agent_id": "gpt6",
        "agent_name": "GPT-6 Astra",
        "agent_icon": "assets/icons/openai.png",
        "backend": "Seedance 2.5",
        "focus": "Rigid 3D turntable proxy elevates visual quality (V3: 4→5), expressiveness (V6: 3→5), and aesthetics (V7: 4→5).",
        "watch": "Watch body-proportion stability, wheel rim geometry, and studio reflections throughout the rotation.",
        "prompt_excerpt": "Create a 17.8-second, silent, landscape 1280×720 vehicle showcase at 30 fps, in one continuous fixed-camera shot. Use the realistic photographic appearance of a high-fidelity three-dimensional luxury-car showroom presentation: detailed surfaces, authentic materials, fine textures, and physically coherent reflections. Show exactly one glossy black BMW two-door convertible sports car with its black …",
        "native_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/520427bf1966.mp4",
          "poster": "assets/media/showcases/e2e_native/520427bf1966.jpg",
          "duration": 17.83,
          "sha256_prefix": "520427bf1966"
        },
        "proxy_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/ea5ec24d5cbe.mp4",
          "poster": "assets/media/showcases/e2e_native/ea5ec24d5cbe.jpg",
          "duration": 17.8,
          "sha256_prefix": "ea5ec24d5cbe"
        },
        "conditioned_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/fd82d6fed75d.mp4",
          "poster": "assets/media/showcases/e2e_native/fd82d6fed75d.jpg",
          "duration": 18.04,
          "sha256_prefix": "fd82d6fed75d"
        },
        "native_scores": {
          "V1": 3.0,
          "V2": 5.0,
          "V3": 4.0,
          "V4": 5.0,
          "V5": 5.0,
          "V6": 3.0,
          "V7": 4.0,
          "mean": 4.14
        },
        "proxy_scores": {
          "V1": 3.0,
          "V2": 5.0,
          "V3": 5.0,
          "V4": 5.0,
          "V5": 5.0,
          "V6": 5.0,
          "V7": 5.0,
          "mean": 4.71,
          "S1": 3.0,
          "S2": 5.0,
          "S3": 4.0
        },
        "mean_delta": 0.57,
        "highlights": [
          {
            "key": "V3",
            "label": "Visual Quality",
            "native": 4.0,
            "proxy": 5.0,
            "delta": 1.0
          },
          {
            "key": "V6",
            "label": "Expressiveness",
            "native": 3.0,
            "proxy": 5.0,
            "delta": 2.0
          },
          {
            "key": "V7",
            "label": "Aesthetic Quality",
            "native": 4.0,
            "proxy": 5.0,
            "delta": 1.0
          }
        ]
      },
      {
        "id": "surreal-campus-l1",
        "benchmark_scene": "T2C_scene-case0037",
        "modality": "T2V",
        "title": "Surreal campus tracking shot",
        "verdict": "improved",
        "verdict_label": "L1 Proxy Gain (+1.29)",
        "level": "L1",
        "agent_id": "opus55",
        "agent_name": "Claude Opus 5.5",
        "agent_icon": "assets/icons/claude.png",
        "backend": "Seedance 2.5",
        "focus": "Claude Opus 5.5 L1 blockout boosts 7-dim mean from 2.71 to 4.00 (V1: 2→3, V2: 3→5, V3: 3→5).",
        "watch": "Watch long-take corridor undulations, subject pursuit, and spatial continuity passing through glass doors.",
        "prompt_excerpt": "A 30-second, full-frame horizontal 16:9 video, completely silent, presented as one visually continuous wide-angle tracking shot without cuts, inserts, fades, or an appended ending. A slender teenage-looking schoolgirl moves through a crowded school corridor, turns back toward the camera, chases it over three surreal undulations in the corridor, opens double glass doors with both hands, and runs in…",
        "native_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/447a3a10dbcf.mp4",
          "poster": "assets/media/showcases/e2e_native/447a3a10dbcf.jpg",
          "duration": 30.0,
          "sha256_prefix": "447a3a10dbcf"
        },
        "proxy_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/5a69e56cc3db.mp4",
          "poster": "assets/media/showcases/e2e_native/5a69e56cc3db.jpg",
          "duration": 30.0,
          "sha256_prefix": "5a69e56cc3db"
        },
        "conditioned_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/af99f2040b68.mp4",
          "poster": "assets/media/showcases/e2e_native/af99f2040b68.jpg",
          "duration": 30.04,
          "sha256_prefix": "af99f2040b68"
        },
        "native_scores": {
          "V1": 2.0,
          "V2": 3.0,
          "V3": 3.0,
          "V4": 2.0,
          "V5": 2.0,
          "V6": 3.0,
          "V7": 4.0,
          "mean": 2.71
        },
        "proxy_scores": {
          "V1": 3.0,
          "V2": 5.0,
          "V3": 5.0,
          "V4": 3.0,
          "V5": 3.0,
          "V6": 4.0,
          "V7": 5.0,
          "mean": 4.0
        },
        "mean_delta": 1.29,
        "highlights": [
          {
            "key": "V1",
            "label": "Instruction Following",
            "native": 2.0,
            "proxy": 3.0,
            "delta": 1.0
          },
          {
            "key": "V2",
            "label": "Temporal Consistency",
            "native": 3.0,
            "proxy": 5.0,
            "delta": 2.0
          },
          {
            "key": "V3",
            "label": "Visual Quality",
            "native": 3.0,
            "proxy": 5.0,
            "delta": 2.0
          }
        ]
      },
      {
        "id": "desktop-engine-orbit-l1",
        "benchmark_scene": "I2C_case0062",
        "modality": "I2V",
        "title": "Desktop engine orbit",
        "verdict": "improved",
        "verdict_label": "L1 Proxy Gain (+0.86)",
        "level": "L1",
        "agent_id": "opus55",
        "agent_name": "Claude Opus 5.5",
        "agent_icon": "assets/icons/claude.png",
        "backend": "Seedance 2.5",
        "focus": "Claude Opus 5.5 L1 blockout raises mechanical physics (V4: 3→5), expressiveness (V6: 3→5), and task execution (V1: 2→3).",
        "watch": "Watch flywheel, connecting rod, and cylinder phase lock during the 360° camera orbit.",
        "prompt_excerpt": "一段16秒、横向16:9、1280×720、30 fps的真实桌面金属机械近距离绕拍视频。全片只有一个连续镜头，不切镜。整体呈暖色、近距离实拍质感，不做成玩具、卡通或统一灰白外观。全片静音，没有音乐、对白、机械声或其他音效；没有字幕、片尾文字、水印、贴纸、标注线或其他画面叠加元素。\n\n【主体、空间与首帧】\n场景中没有人物。只有一台安装在矩形抛光银色金属底板上的小型桌面机械装置，以及独立放在底板左侧的一个黄铜色小油壶。机器包含一个横卧的密集散热片气缸、一个竖立的厚缘大型银色飞轮、外露轴端、偏心曲柄、连杆和金属承托支架。底板放在较厚的暖棕色矩形木质承托块上，装置后方是近距离的橙棕色木质表面。不增加操作人员、工具、额外容器、另一台设备或其他活动主体。\n\n首帧是紧凑的近距离斜俯视构图：黄铜油壶完整立于画面左侧；厚缘飞轮占据右前方的大面积区域，接近并局部受到画面右侧和下侧边缘裁切；横卧气缸位于上部后…",
        "native_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/a8e0a6400e0b.mp4",
          "poster": "assets/media/showcases/e2e_native/a8e0a6400e0b.jpg",
          "duration": 16.0,
          "sha256_prefix": "a8e0a6400e0b"
        },
        "proxy_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/912bbae3d57c.mp4",
          "poster": "assets/media/showcases/e2e_native/912bbae3d57c.jpg",
          "duration": 16.0,
          "sha256_prefix": "912bbae3d57c"
        },
        "conditioned_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/95b1c82fb6a2.mp4",
          "poster": "assets/media/showcases/e2e_native/95b1c82fb6a2.jpg",
          "duration": 16.04,
          "sha256_prefix": "95b1c82fb6a2"
        },
        "native_scores": {
          "V1": 2.0,
          "V2": 5.0,
          "V3": 5.0,
          "V4": 3.0,
          "V5": 4.0,
          "V6": 3.0,
          "V7": 5.0,
          "mean": 3.86
        },
        "proxy_scores": {
          "V1": 3.0,
          "V2": 5.0,
          "V3": 5.0,
          "V4": 5.0,
          "V5": 5.0,
          "V6": 5.0,
          "V7": 5.0,
          "mean": 4.71,
          "S1": 3.0,
          "S2": 5.0,
          "S3": 4.0
        },
        "mean_delta": 0.85,
        "highlights": [
          {
            "key": "V1",
            "label": "Instruction Following",
            "native": 2.0,
            "proxy": 3.0,
            "delta": 1.0
          },
          {
            "key": "V4",
            "label": "Physical Plausibility",
            "native": 3.0,
            "proxy": 5.0,
            "delta": 2.0
          },
          {
            "key": "V6",
            "label": "Expressiveness",
            "native": 3.0,
            "proxy": 5.0,
            "delta": 2.0
          }
        ]
      },
      {
        "id": "four-person-dance-l3",
        "benchmark_scene": "v2c_b3x_dch_01",
        "modality": "V2V",
        "title": "Four-person choreography",
        "verdict": "degraded",
        "verdict_label": "L3 Realism Tax (−2.29)",
        "level": "L3",
        "agent_id": "gpt6",
        "agent_name": "GPT-6 Astra",
        "agent_icon": "assets/icons/openai.png",
        "backend": "Seedance 2.5",
        "focus": "Task score holds steady, but dense L3 humanoid rigs severely degrade physics (V4: 5→1) and motion naturalness (V5: 5→1).",
        "watch": "Watch mechanical joint interpolation and weightless foot contacts inherited from over-specified L3 keyframing.",
        "prompt_excerpt": "四名长发舞者在室内共同跳舞，注重自然的身形、四肢比例和服装轮廓，姿态流畅，不呈现僵硬的人偶感。四人穿短款上衣、黑色或白色短裤及高筒靴，其中一名白短裤舞者在舞蹈过程中先后来到队形前方。表现头发、皮肤、衣料、靴子及地板各自的质感和表面纹理，服装带有图案和印字。\n\n舞者身后是灰色分块墙，前方留有大片浅色地板。场地左侧放置设备架，右侧墙边放置黑色箱状物，上方可见深色天花和蓝色灯带。整体照明明亮、均匀。\n\n整段采用正面全身拍摄，以一个连续镜头完成，不切镜。开头构图稍紧，随后逐渐拉开视野，露出更多天花和地板，后续构图保持稳定。\n\n舞蹈动作按以下顺序连续展开：开头，四人中有两人明显背对镜头；转身后，四人展开成横排，伸腿、迈步向前走。接着，白短裤舞者上前并抬臂，四人交错转身、交换位置，随后做举臂、分腿和摆胯动作。之后四人收紧队形、屈膝，手臂在胸前和头旁摆动。最后，四人重新展开并换位，让白短裤舞者回到前方。…",
        "native_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/13834eee6b8a.mp4",
          "poster": "assets/media/showcases/e2e_native/13834eee6b8a.jpg",
          "duration": 25.0,
          "sha256_prefix": "13834eee6b8a"
        },
        "proxy_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/a14985ef55ee.mp4",
          "poster": "assets/media/showcases/e2e_native/a14985ef55ee.jpg",
          "duration": 25.0,
          "sha256_prefix": "a14985ef55ee"
        },
        "conditioned_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/a2049c10119e.mp4",
          "poster": "assets/media/showcases/e2e_native/a2049c10119e.jpg",
          "duration": 25.04,
          "sha256_prefix": "a2049c10119e"
        },
        "native_scores": {
          "V1": 3.0,
          "V2": 5.0,
          "V3": 5.0,
          "V4": 5.0,
          "V5": 5.0,
          "V6": 5.0,
          "V7": 4.0,
          "mean": 4.57
        },
        "proxy_scores": {
          "V1": 3.0,
          "V2": 5.0,
          "V3": 2.0,
          "V4": 1.0,
          "V5": 1.0,
          "V6": 1.0,
          "V7": 3.0,
          "mean": 2.29,
          "S1": 2.0,
          "S2": 3.0,
          "S3": 3.0,
          "S4": 3.0,
          "S5": 4.0
        },
        "mean_delta": -2.28,
        "highlights": [
          {
            "key": "V4",
            "label": "Physical Plausibility",
            "native": 5.0,
            "proxy": 1.0,
            "delta": -4.0
          },
          {
            "key": "V5",
            "label": "Motion Naturalness",
            "native": 5.0,
            "proxy": 1.0,
            "delta": -4.0
          },
          {
            "key": "V6",
            "label": "Expressiveness",
            "native": 5.0,
            "proxy": 1.0,
            "delta": -4.0
          }
        ]
      },
      {
        "id": "latin-dance-l3",
        "benchmark_scene": "I2C_case0030",
        "modality": "I2V",
        "title": "Latin dance",
        "verdict": "degraded",
        "verdict_label": "L3 Realism Tax (−1.43)",
        "level": "L3",
        "agent_id": "gpt6",
        "agent_name": "GPT-6 Astra",
        "agent_icon": "assets/icons/openai.png",
        "backend": "Seedance 2.5",
        "focus": "Instruction following stays locked, while L3 articulated mesh conditioning penalizes motion naturalness (V5: 5→2) and physics (V4: 5→2).",
        "watch": "Watch hip-shoulder coordination and turn dynamics where Native uses natural human motion priors.",
        "prompt_excerpt": "制作一段25秒、横屏1280×720、恒定30帧/秒的三维人物舞蹈动画。全片只有一个连续镜头，没有切镜，以自然人体比例、细致人物外观、可信的服装与材质响应呈现明亮白墙舞蹈室中的成年女子独舞，不采用夸张卡通比例。全程静音，无对白、音乐、音效、后加字幕、水印、账号文字、弹幕、贴纸或片尾字卡；不以空白条或色块替代这些画外附加内容。女子可有自然张嘴、闭唇、眼神与表情变化，但不形成可辨对白。\n\n【主体、空间与构图】\n场景只有一名成年女子和一台真实落地音箱。女子空手，在紫色墙标前方的小范围舞区内，以拉丁舞式步法、屈膝摆胯、绕腕挥臂和转身完成独舞。她不触碰墙面、镜面或音箱，也不拿取物品。后段镜中出现的音箱、局部墙标和相应动作、阴影均为同一空间的反射，不是新增舞者、第二台音箱或另一个房间。\n\n舞蹈室简洁，背景为宽阔白墙，画左有向前延伸的白色侧墙和清楚的内墙角，不见天花。墙面为暖白至浅灰白，底部有窄白踢脚线…",
        "native_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/e754fe1e34ee.mp4",
          "poster": "assets/media/showcases/e2e_native/e754fe1e34ee.jpg",
          "duration": 25.0,
          "sha256_prefix": "e754fe1e34ee"
        },
        "proxy_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/5521fbfafa7d.mp4",
          "poster": "assets/media/showcases/e2e_native/5521fbfafa7d.jpg",
          "duration": 25.0,
          "sha256_prefix": "5521fbfafa7d"
        },
        "conditioned_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/1545cd127dae.mp4",
          "poster": "assets/media/showcases/e2e_native/1545cd127dae.jpg",
          "duration": 25.04,
          "sha256_prefix": "1545cd127dae"
        },
        "native_scores": {
          "V1": 3.0,
          "V2": 5.0,
          "V3": 5.0,
          "V4": 5.0,
          "V5": 5.0,
          "V6": 4.0,
          "V7": 4.0,
          "mean": 4.43
        },
        "proxy_scores": {
          "V1": 3.0,
          "V2": 5.0,
          "V3": 3.0,
          "V4": 2.0,
          "V5": 2.0,
          "V6": 2.0,
          "V7": 4.0,
          "mean": 3.0,
          "S1": 3.0,
          "S2": 4.0,
          "S3": 5.0
        },
        "mean_delta": -1.43,
        "highlights": [
          {
            "key": "V3",
            "label": "Visual Quality",
            "native": 5.0,
            "proxy": 3.0,
            "delta": -2.0
          },
          {
            "key": "V4",
            "label": "Physical Plausibility",
            "native": 5.0,
            "proxy": 2.0,
            "delta": -3.0
          },
          {
            "key": "V5",
            "label": "Motion Naturalness",
            "native": 5.0,
            "proxy": 2.0,
            "delta": -3.0
          }
        ]
      },
      {
        "id": "mountain-pullback-l2",
        "benchmark_scene": "I2C_case0048",
        "modality": "I2V",
        "title": "Mountain pullback",
        "verdict": "degraded",
        "verdict_label": "Proxy Tax (−2.00)",
        "level": "L2",
        "agent_id": "gpt6",
        "agent_name": "GPT-6 Astra",
        "agent_icon": "assets/icons/openai.png",
        "backend": "Seedance 2.5",
        "focus": "Coarse terrain and rigid figure proxies pull aerial landscape visuals away from Native photorealistic priors (V3/V4/V5: 4→1).",
        "watch": "Compare open-world mountain atmosphere and hiker gait during the long aerial pullback.",
        "prompt_excerpt": "Create a 25-second, 1280×720 landscape aerial video at a constant 30 fps: one uninterrupted, silent drone shot of a rocky mountaintop under overcast skies. Begin from a relatively high, wide viewpoint, descend gradually while orbiting a man standing on the central rocky ridge, pass through a lower side and rear view, then rise while continuing the same orbital direction to reveal a high, wide view…",
        "native_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/8e3f9a340003.mp4",
          "poster": "assets/media/showcases/e2e_native/8e3f9a340003.jpg",
          "duration": 25.0,
          "sha256_prefix": "8e3f9a340003"
        },
        "proxy_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/6e83e4cded9c.mp4",
          "poster": "assets/media/showcases/e2e_native/6e83e4cded9c.jpg",
          "duration": 25.0,
          "sha256_prefix": "6e83e4cded9c"
        },
        "conditioned_video": {
          "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/showcases/e2e_native/be69f906567a.mp4",
          "poster": "assets/media/showcases/e2e_native/be69f906567a.jpg",
          "duration": 25.04,
          "sha256_prefix": "be69f906567a"
        },
        "native_scores": {
          "V1": 2.0,
          "V2": 5.0,
          "V3": 4.0,
          "V4": 4.0,
          "V5": 4.0,
          "V6": 3.0,
          "V7": 4.0,
          "mean": 3.71
        },
        "proxy_scores": {
          "V1": 2.0,
          "V2": 3.0,
          "V3": 1.0,
          "V4": 1.0,
          "V5": 1.0,
          "V6": 2.0,
          "V7": 2.0,
          "mean": 1.71,
          "S1": 2.0,
          "S2": 3.0,
          "S3": 3.0
        },
        "mean_delta": -2.0,
        "highlights": [
          {
            "key": "V3",
            "label": "Visual Quality",
            "native": 4.0,
            "proxy": 1.0,
            "delta": -3.0
          },
          {
            "key": "V4",
            "label": "Physical Plausibility",
            "native": 4.0,
            "proxy": 1.0,
            "delta": -3.0
          },
          {
            "key": "V5",
            "label": "Motion Naturalness",
            "native": 4.0,
            "proxy": 1.0,
            "delta": -3.0
          }
        ]
      }
    ]
  },
  "intro_video": {
    "src": "https://raw.githubusercontent.com/PrevisWorld/PrevisWorld.github.io/233ef38a08562c3986e08aa63ba65288170e6b5b/assets/media/intro/previsworld-intro.mp4",
    "poster": "assets/media/intro/previsworld-intro-poster.webp",
    "captions": "assets/media/intro/previsworld-intro.vtt",
    "duration": 52.0
  },
  "v3_figures": {
    "taxonomy": {
      "src": "assets/figures/taxonomy-coverage.webp",
      "width": 2600,
      "height": 932
    },
    "v2v_harness": {
      "src": "assets/figures/v2v-harness.webp",
      "width": 2600,
      "height": 1266
    },
    "eval_pipeline": {
      "src": "assets/figures/eval-pipeline.webp",
      "width": 2400,
      "height": 1168
    },
    "overview": {
      "src": "assets/figures/overview.webp",
      "width": 2500,
      "height": 1434
    }
  }
};
