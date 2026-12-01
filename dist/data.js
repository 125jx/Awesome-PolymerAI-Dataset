window.POLYMER_DATA = {
  "categories": [
    {
      "id": 1,
      "slug": "01-properties",
      "name": "General Polymer Property Databases",
      "question": "What physical, chemical, and functional properties does a given polymer have?",
      "english": "properties",
      "i18n": {
        "zh-CN": {
          "name": "综合性聚合物性质数据库",
          "question": "已知一种聚合物，它具有哪些物理、化学及功能性质？"
        }
      }
    },
    {
      "id": 2,
      "slug": "02-virtual-structures",
      "name": "Virtual Polymer Structure Libraries",
      "question": "Which new polymer structures can be constructed in principle?",
      "english": "virtual structures",
      "i18n": {
        "zh-CN": {
          "name": "虚拟聚合物结构库",
          "question": "理论上能够构建哪些新的聚合物？"
        }
      }
    },
    {
      "id": 3,
      "slug": "03-simulation-3d",
      "name": "Computational Simulation and 3D Structure Databases",
      "question": "How do polymers arrange, move, and interact at atomic and molecular scales to produce macroscopic properties?",
      "english": "simulation 3d",
      "i18n": {
        "zh-CN": {
          "name": "计算模拟与三维结构数据库",
          "question": "聚合物在原子及分子尺度下如何排列、运动、相互作用并产生宏观性质？"
        }
      }
    },
    {
      "id": 4,
      "slug": "04-solubility-phases",
      "name": "Solubility and Phase Behavior Databases",
      "question": "Are polymers compatible with solvents or other polymers, and which phase structures do they form?",
      "english": "solubility phases",
      "i18n": {
        "zh-CN": {
          "name": "溶解性与相行为数据库",
          "question": "聚合物与溶剂或其他聚合物能否相容，以及会形成什么相结构？"
        }
      }
    },
    {
      "id": 5,
      "slug": "05-functional-materials",
      "name": "Functional Polymer Property Databases",
      "question": "Can polymers meet the performance requirements of batteries, photovoltaics, membrane separation, and other applications?",
      "english": "functional materials",
      "i18n": {
        "zh-CN": {
          "name": "功能聚合物性质数据库",
          "question": "聚合物能否满足电池、光伏、膜分离等特定应用的性能要求？"
        }
      }
    },
    {
      "id": 6,
      "slug": "06-synthesis-processing",
      "name": "Synthesis and Processing Databases",
      "question": "Which feedstocks, reaction conditions, and processing parameters produce the desired materials and microstructures?",
      "english": "synthesis processing",
      "i18n": {
        "zh-CN": {
          "name": "合成与加工工艺数据库",
          "question": "使用哪些原料、反应条件和加工参数，能够得到所需材料及微观结构？"
        }
      }
    },
    {
      "id": 7,
      "slug": "07-sustainability",
      "name": "Sustainable and Biodegradable Polymer Databases",
      "question": "Are the materials biodegradable, recyclable, or associated with lower environmental risks?",
      "english": "sustainability",
      "i18n": {
        "zh-CN": {
          "name": "可持续与可降解聚合物数据库",
          "question": "材料是否具有可降解、可回收、低环境风险等特征？"
        }
      }
    },
    {
      "id": 8,
      "slug": "08-characterization",
      "name": "Experimental Characterization Databases",
      "question": "Can spectra, images, and other experimental signals identify polymer types or microstructures?",
      "english": "characterization",
      "i18n": {
        "zh-CN": {
          "name": "实验表征数据库",
          "question": "能否通过光谱、图像及实验信号识别聚合物种类或微观结构？"
        }
      }
    },
    {
      "id": 9,
      "slug": "09-ai-benchmarks",
      "name": "AI Evaluation Benchmarks",
      "question": "How accurately can AI models perform polymer research tasks?",
      "english": "ai benchmarks",
      "i18n": {
        "zh-CN": {
          "name": "AI 评估基准",
          "question": "人工智能模型能否准确完成聚合物科研相关任务？"
        }
      }
    }
  ],
  "datasets": [
    {
      "id": "ds-05a8db51ed9c",
      "category": 1,
      "date": "2026.06",
      "journal": "Digital Discovery",
      "name": "ADEPT-PolyGraphMT",
      "notes": "Approximately 61,730 records across 28 properties; multi-fidelity polymer property prediction.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/sobinalosious/PolyGraphMT",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d6dd00206d",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 0,
      "record": [
        "2026.06",
        "Digital Discovery",
        "[ADEPT\\-PolyGraphMT](https://doi.org/10.1039/d6dd00206d)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/sobinalosious/PolyGraphMT)",
        "Approximately 61,730 records across 28 properties; multi-fidelity polymer property prediction."
      ],
      "i18n": {
        "zh-CN": {
          "name": "ADEPT-PolyGraphMT",
          "notes": "约61,730条记录、28项性质；多保真度聚合物性质预测。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      },
      "detail": {
        "en": {
          "summary": "An integrated resource for generating polymer properties with simulation and learning across properties and data fidelities.",
          "metrics": [
            {
              "value": "≈61,730",
              "label": "property records"
            },
            {
              "value": "28",
              "label": "target properties"
            },
            {
              "value": "4",
              "label": "data fidelity types"
            }
          ],
          "paper": {
            "background": "Polymer discovery needs consistent property data across a vast chemical space.",
            "problem": "How can sparse experimental measurements and heterogeneous calculations jointly support multi-property prediction?",
            "method": "ADEPT generates MD and DFT data. PolyGraphMT combines these with experiments and group-contribution estimates in a shared graph encoder with task-specific heads.",
            "experiments": "The study compares single-task and multi-task learning as training data decrease, evaluates fidelity-aware prediction, and screens PoLyInfo and PI1M. Benefits depend on task relatedness and data availability."
          },
          "workflow": [
            "SMILES",
            "MD / DFT / EXP / GC",
            "Molecular graphs",
            "Multi-task prediction"
          ],
          "dataset": {
            "scale": "Approximately 61,730 property records across 28 targets; records are not unique polymers.",
            "unit": "Polymer–property observations",
            "format": "CSV; model checkpoints and reproduction scripts",
            "representation": "Polymer repeat-unit SMILES",
            "labels": "Experimental measurements, DFT, MD and group-contribution estimates",
            "provenance": "Automated simulation combined with curated experimental and estimated properties.",
            "access": "Public repository",
            "accessDescription": "Data are included in data/raw/. Consult data/README.md for units and conditions.",
            "license": "Check the upstream repository and individual data sources before reuse.",
            "fields": [
              {
                "name": "smiles",
                "description": "Structure input"
              },
              {
                "name": "property value",
                "description": "Target value with its documented units"
              },
              {
                "name": "fidelity",
                "description": "EXP / DFT / MD / GC, identified by the source file"
              }
            ],
            "properties": [
              "Thermal",
              "Mechanical",
              "Transport",
              "Electronic",
              "Optical",
              "Structural"
            ],
            "tasks": [
              "Multi-property regression",
              "Multi-fidelity prediction",
              "Low-data learning"
            ],
            "applications": [
              "Compare joint and single-task learning.",
              "Screen virtual polymers against several property targets.",
              "Study transfer between computed and experimental labels."
            ],
            "limitations": [
              "Split by unique SMILES to prevent leakage across fidelities.",
              "Check units and simulation conditions; DFT monomer gaps are not bulk polymer band gaps.",
              "Dataset size comes from the catalog; published totals are rounded to approximately 62,000."
            ]
          },
          "sources": [
            {
              "label": "Paper: method and experiments",
              "url": "https://doi.org/10.1039/d6dd00206d"
            },
            {
              "label": "Repository: data and reproduction",
              "url": "https://github.com/sobinalosious/PolyGraphMT"
            },
            {
              "label": "Data dictionary: units and conditions",
              "url": "https://github.com/sobinalosious/PolyGraphMT/blob/main/data/README.md"
            }
          ]
        },
        "zh-CN": {
          "summary": "将自动化分子模拟与多任务、多保真度学习衔接起来，支持聚合物性质生成、联合预测与候选材料筛选。",
          "metrics": [
            {
              "value": "≈61,730",
              "label": "性质记录"
            },
            {
              "value": "28",
              "label": "目标性质"
            },
            {
              "value": "4",
              "label": "数据保真度类型"
            }
          ],
          "paper": {
            "background": "聚合物化学空间庞大，材料发现需要覆盖多种性质且条件一致的数据。",
            "problem": "如何联合利用稀缺的实验测量和来源异质的计算结果，实现多种聚合物性质的协同预测？",
            "method": "ADEPT 自动生成 MD 与 DFT 数据；PolyGraphMT 将其与实验、基团贡献估算结果整合，用共享图编码器和任务专属预测头学习结构与性质的关系。",
            "experiments": "论文比较不同训练数据量下的单任务与多任务学习，评估保真度感知预测，并在 PoLyInfo 和 PI1M 上开展筛选。收益与任务相关性和可用数据量有关。"
          },
          "workflow": [
            "SMILES 结构",
            "MD / DFT / 实验 / 估算",
            "分子图表示",
            "多性质联合预测"
          ],
          "dataset": {
            "scale": "约 61,730 条性质记录，覆盖 28 项目标；记录数不等于独立聚合物数量。",
            "unit": "聚合物—性质观测记录",
            "format": "CSV；配套模型权重与复现脚本",
            "representation": "聚合物重复单元 SMILES",
            "labels": "实验测量、DFT、分子动力学与基团贡献估算",
            "provenance": "自动化模拟结果与整理的实验、估算性质共同构建。",
            "access": "公开仓库",
            "accessDescription": "数据位于 data/raw/；单位、条件与字段解释见 data/README.md。",
            "license": "复用前请核对上游仓库及各来源数据的授权条款。",
            "fields": [
              {
                "name": "smiles",
                "description": "结构输入"
              },
              {
                "name": "property value",
                "description": "带有文档单位说明的目标性质值"
              },
              {
                "name": "fidelity",
                "description": "EXP / DFT / MD / GC，由来源文件标识"
              }
            ],
            "properties": [
              "热学",
              "力学",
              "输运",
              "电子",
              "光学",
              "结构"
            ],
            "tasks": [
              "多性质回归",
              "多保真度预测",
              "小样本学习"
            ],
            "applications": [
              "比较联合学习与单任务模型的数据效率。",
              "在虚拟聚合物空间中筛选满足多项性质目标的候选。",
              "研究计算标签到实验标签的迁移。"
            ],
            "limitations": [
              "按唯一 SMILES 划分训练与测试集，避免不同保真度之间的数据泄漏。",
              "核对单位及模拟条件；DFT 单体能隙不等于体相聚合物带隙。",
              "规模沿用目录记录；论文将总量概述为约 62,000 条。"
            ]
          },
          "sources": [
            {
              "label": "论文：研究方法与实验",
              "url": "https://doi.org/10.1039/d6dd00206d"
            },
            {
              "label": "作者仓库：数据与复现",
              "url": "https://github.com/sobinalosious/PolyGraphMT"
            },
            {
              "label": "数据字典：单位与模拟条件",
              "url": "https://github.com/sobinalosious/PolyGraphMT/blob/main/data/README.md"
            }
          ]
        }
      }
    },
    {
      "id": "ds-d8ba5825fbda",
      "category": 1,
      "date": "2025.11",
      "journal": "arXiv",
      "name": "PolyOmics",
      "notes": "100,000+ polymers, 20 system classes, and 62 computed properties; MD-based polymer property data.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://huggingface.co/datasets/yhayashi1986/PolyOmics",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://arxiv.org/abs/2511.11626",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 1,
      "record": [
        "2025.11",
        "arXiv",
        "[PolyOmics](https://arxiv.org/abs/2511.11626)",
        "[![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/datasets/yhayashi1986/PolyOmics)",
        "100,000+ polymers, 20 system classes, and 62 computed properties; MD-based polymer property data."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolyOmics",
          "notes": "10万余种聚合物、20类体系、62项计算性质；分子动力学聚合物性质数据。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-3060d306cdb3",
      "category": 1,
      "date": "2025.10",
      "journal": "Computational Materials",
      "name": "PolyMetriX",
      "notes": "8,992 source records, yielding 7,367 unique PSMILES–Tg pairs; polymer glass transition temperatures.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://lamalab-org.github.io/PolyMetriX/datasets/",
          "label": "数据集 / 仓库"
        },
        {
          "url": "https://zenodo.org/records/14980914",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41524-025-01823-y",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 2,
      "record": [
        "2025.10",
        "Computational Materials",
        "[PolyMetriX](https://www.nature.com/articles/s41524-025-01823-y)",
        "[Website](https://lamalab-org.github.io/PolyMetriX/datasets/)<br>[Zenodo](https://zenodo.org/records/14980914)",
        "8,992 source records, yielding 7,367 unique PSMILES–Tg pairs; polymer glass transition temperatures."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolyMetriX",
          "notes": "8,992条来源记录、清洗后7,367组唯一PSMILES–Tg配对；聚合物玻璃化转变温度。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-c78df715d4a0",
      "category": 1,
      "date": "2025.02",
      "journal": "Chemical Science",
      "name": "OMG_PhysicalProperties",
      "notes": "Approximately 12 million repeating units and 25 computed properties; monomer-level polymer chemical and physical properties.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/13863778",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d4sc08617a",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 3,
      "record": [
        "2025.02",
        "Chemical Science",
        "[OMG\\_PhysicalProperties](https://doi.org/10.1039/d4sc08617a)",
        "[Zenodo](https://zenodo.org/records/13863778)",
        "Approximately 12 million repeating units and 25 computed properties; monomer-level polymer chemical and physical properties."
      ],
      "i18n": {
        "zh-CN": {
          "name": "OMG_PhysicalProperties",
          "notes": "约1,200万种重复单元、25项计算性质；聚合物单体级化学与物理性质。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-cee7d7abb703",
      "category": 1,
      "date": "2024.12",
      "journal": "Computations Materials",
      "name": "MaterialsBERT",
      "notes": "Over one million records for 106,000+ polymers and 24 properties; literature-derived polymer property data.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://huggingface.co/pranav-s/MaterialsBERT",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s43246-024-00708-9",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 4,
      "record": [
        "2024.12",
        "Computations Materials",
        "[MaterialsBERT](https://www.nature.com/articles/s43246-024-00708-9)",
        "[![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/pranav-s/MaterialsBERT)",
        "Over one million records for 106,000+ polymers and 24 properties; literature-derived polymer property data."
      ],
      "i18n": {
        "zh-CN": {
          "name": "MaterialsBERT",
          "notes": "超过100万条记录、10.6万种聚合物、24项性质；文献挖掘的聚合物性质数据。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-ebbe17e29325",
      "category": 1,
      "date": "2024.11",
      "journal": "Angew. Chem. Int. Ed.",
      "name": "PolyAGM",
      "notes": "91 bio-based ABA triblock copolymers; thermal and mechanical properties of thermoplastic elastomers.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/davidkmarzagao/polyAGM",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1002/anie.202411097",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 5,
      "record": [
        "2024.11",
        "Angew\\. Chem\\. Int\\. Ed\\.",
        "[PolyAGM](https://doi.org/10.1002/anie.202411097)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/davidkmarzagao/polyAGM)",
        "91 bio-based ABA triblock copolymers; thermal and mechanical properties of thermoplastic elastomers."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolyAGM",
          "notes": "91种生物基ABA三嵌段共聚物；热塑性弹性体的热学与力学性质。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-63a489832ee0",
      "category": 1,
      "date": "2024.08",
      "journal": "-",
      "name": "polyVERSE",
      "notes": "Size varies by subdataset; virtual structures and experimental, simulated, and predicted polymer properties.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/13352644",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://zenodo.org/records/13352644",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 6,
      "record": [
        "2024.08",
        "\\-",
        "[polyVERSE](https://zenodo.org/records/13352644)",
        "[Zenodo](https://zenodo.org/records/13352644)",
        "Size varies by subdataset; virtual structures and experimental, simulated, and predicted polymer properties."
      ],
      "i18n": {
        "zh-CN": {
          "name": "polyVERSE",
          "notes": "规模因子数据集而异；虚拟聚合物结构及实验、模拟与预测性质。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-374844ba99db",
      "category": 1,
      "date": "2024.07",
      "journal": "Sci. technol. adv. material, Meth.",
      "name": "PoLyInfo",
      "notes": "Over 500,000 records; polymer structures, processing, and physical properties.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://polymer.nims.go.jp/en/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1080/27660400.2024.2354649",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 7,
      "record": [
        "2024.07",
        "Sci\\. technol\\. adv\\. material, Meth\\.",
        "[PoLyInfo](https://doi.org/10.1080/27660400.2024.2354649)",
        "[Website](https://polymer.nims.go.jp/en/)",
        "Over 500,000 records; polymer structures, processing, and physical properties."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PoLyInfo",
          "notes": "超过50万条记录；聚合物结构、加工与物理性质。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-87624dedf446",
      "category": 1,
      "date": "2023.10",
      "journal": "Macromolecules",
      "name": "PolyID",
      "notes": "1,791 experimental polymers and approximately 1.4 million candidates; eight polymer properties and sustainable materials design.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/NatLabRockies/polyID",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.macromol.3c00994",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 8,
      "record": [
        "2023.10",
        "Macromolecules",
        "[PolyID](https://doi.org/10.1021/acs.macromol.3c00994)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/NatLabRockies/polyID)",
        "1,791 experimental polymers and approximately 1.4 million candidates; eight polymer properties and sustainable materials design."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolyID",
          "notes": "1,791种实验聚合物及约140万种候选结构；8项性质与可持续材料设计。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-1e937e05d305",
      "category": 1,
      "date": "2018.11",
      "journal": "APL Materials",
      "name": "NanoMine schema",
      "notes": "Size not specified; standardized composition, processing, microstructure, and property data for polymer nanocomposites.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/Duke-MatSci/nanomine-schema",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1063/1.5046839",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 9,
      "record": [
        "2018.11",
        "APL Materials",
        "[NanoMine schema](https://doi.org/10.1063/1.5046839)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/Duke-MatSci/nanomine-schema)",
        "Size not specified; standardized composition, processing, microstructure, and property data for polymer nanocomposites."
      ],
      "i18n": {
        "zh-CN": {
          "name": "NanoMine schema",
          "notes": "规模未注明；聚合物纳米复合材料的组成、加工、微观结构与性质数据标准。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-3ff50ea0f6be",
      "category": 1,
      "date": "2018.07",
      "journal": "J. Phys. Chem. C",
      "name": "Polymer Genome",
      "notes": "Size not specified; polymer property prediction and materials screening.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://www.polymergenome.org/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.jpcc.8b02913",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 10,
      "record": [
        "2018.07",
        "J\\. Phys\\. Chem\\. C",
        "[Polymer Genome](https://doi.org/10.1021/acs.jpcc.8b02913)",
        "[Website](https://www.polymergenome.org/)",
        "Size not specified; polymer property prediction and materials screening."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Polymer Genome",
          "notes": "规模未注明；聚合物性质预测与材料筛选。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-079e44cb6a68",
      "category": 1,
      "date": "2011.09",
      "journal": "IEEE EIDWT",
      "name": "PolyInfo",
      "notes": "Approximately 100 property types; experimental thermal, electrical, mechanical, and optical polymer data.",
      "tags": [
        "General Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://polymer.nims.go.jp/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://ieeexplore.ieee.org/document/6076416",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 11,
      "record": [
        "2011.09",
        "IEEE EIDWT",
        "[PolyInfo](https://ieeexplore.ieee.org/document/6076416)",
        "[Website](https://polymer.nims.go.jp/)",
        "Approximately 100 property types; experimental thermal, electrical, mechanical, and optical polymer data."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolyInfo",
          "notes": "约100种性质；聚合物热学、电学、力学与光学实验数据。",
          "resourceNote": "",
          "tags": [
            "综合性聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-d8394bd1fde2",
      "category": 2,
      "date": "2026.05",
      "journal": "preprints",
      "name": "Exploring the Reaction-Guided",
      "notes": "Over 289 million generated repeating units, with an approximately 10-million-structure public subset; reaction-guided polymer generation.",
      "tags": [
        "Virtual Polymer Structure Libraries"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/21878520",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.preprints.org/manuscript/202605.0977",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 12,
      "record": [
        "2026.05",
        "preprints",
        "[Exploring the Reaction\\-Guided](https://www.preprints.org/manuscript/202605.0977)",
        "[Zenodo](https://zenodo.org/records/21878520)",
        "Over 289 million generated repeating units, with an approximately 10-million-structure public subset; reaction-guided polymer generation."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Exploring the Reaction-Guided",
          "notes": "生成超过2.89亿种重复单元，公开子集约1,000万种；反应引导的聚合物生成。",
          "resourceNote": "",
          "tags": [
            "虚拟聚合物结构库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-7751420cda6f",
      "category": 2,
      "date": "2025.06",
      "journal": "npj computational materials",
      "name": "An informatics framework for the design",
      "notes": "Over seven million hypothetical polymers across nine classes; synthesizable and recyclable polymer design.",
      "tags": [
        "Virtual Polymer Structure Libraries"
      ],
      "resources": [
        {
          "url": "https://github.com/Ramprasad-Group/polyVERSE",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41524-025-01683-6",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 13,
      "record": [
        "2025.06",
        "npj computational materials",
        "[An informatics framework for the design](https://www.nature.com/articles/s41524-025-01683-6)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/Ramprasad-Group/polyVERSE)",
        "Over seven million hypothetical polymers across nine classes; synthesizable and recyclable polymer design."
      ],
      "i18n": {
        "zh-CN": {
          "name": "An informatics framework for the design",
          "notes": "超过700万种假想聚合物、9类结构；可合成与可回收聚合物设计。",
          "resourceNote": "",
          "tags": [
            "虚拟聚合物结构库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-96f59388567c",
      "category": 2,
      "date": "2024.10",
      "journal": "Digital Discovery",
      "name": "PolyUniverse",
      "notes": "Nine polymer classes: eight with over one million structures each and 10,000 PBI structures; virtual polymer design.",
      "tags": [
        "Virtual Polymer Structure Libraries"
      ],
      "resources": [
        {
          "url": "https://github.com/ytl0410/PolyUniverse",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d4dd00196f",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 14,
      "record": [
        "2024.10",
        "Digital Discovery",
        "[PolyUniverse](https://doi.org/10.1039/d4dd00196f)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/ytl0410/PolyUniverse)",
        "Nine polymer classes: eight with over one million structures each and 10,000 PBI structures; virtual polymer design."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolyUniverse",
          "notes": "9类聚合物：8类各超过100万种，PBI为1万种；虚拟聚合物设计。",
          "resourceNote": "",
          "tags": [
            "虚拟聚合物结构库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-3b47ce38248c",
      "category": 2,
      "date": "2023.09",
      "journal": "JCIM",
      "name": "SMiPoly",
      "notes": "169,347 virtual structures across seven polymer classes; rule-based polymer structure generation.",
      "tags": [
        "Virtual Polymer Structure Libraries"
      ],
      "resources": [
        {
          "url": "https://github.com/PEJpOhno/SMiPoly",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.jcim.3c00329",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 15,
      "record": [
        "2023.09",
        "JCIM",
        "[SMiPoly](https://doi.org/10.1021/acs.jcim.3c00329)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/PEJpOhno/SMiPoly)",
        "169,347 virtual structures across seven polymer classes; rule-based polymer structure generation."
      ],
      "i18n": {
        "zh-CN": {
          "name": "SMiPoly",
          "notes": "169,347种虚拟结构、7类聚合物；基于规则的聚合物结构生成。",
          "resourceNote": "",
          "tags": [
            "虚拟聚合物结构库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-8c1659057791",
      "category": 2,
      "date": "2023.08",
      "journal": "ACS Polymers Au",
      "name": "Open Macromolecular Genome (OMG)",
      "notes": "Nearly 12 million repeating units from 77,281 monomers; synthetically accessible polymer structures and reaction pathways.",
      "tags": [
        "Virtual Polymer Structure Libraries"
      ],
      "resources": [
        {
          "url": "https://github.com/TheJacksonLab/OpenMacromolecularGenome",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acspolymersau.3c00003",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 16,
      "record": [
        "2023.08",
        "ACS Polymers Au",
        "[Open Macromolecular Genome \\(OMG\\)](https://doi.org/10.1021/acspolymersau.3c00003)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/TheJacksonLab/OpenMacromolecularGenome)",
        "Nearly 12 million repeating units from 77,281 monomers; synthetically accessible polymer structures and reaction pathways."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Open Macromolecular Genome (OMG)",
          "notes": "由77,281种单体生成近1,200万种重复单元；可合成聚合物结构与反应路径。",
          "resourceNote": "",
          "tags": [
            "虚拟聚合物结构库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-826305c0b78f",
      "category": 2,
      "date": "2023.07",
      "journal": "Nature Communication",
      "name": "polyBert / PolyOne Data",
      "notes": "100 million hypothetical polymer structures with 29 predicted properties; polymer representations and structure–property modeling.",
      "tags": [
        "Virtual Polymer Structure Libraries"
      ],
      "resources": [
        {
          "url": "https://github.com/menghaoyoung/polyBERT",
          "label": "数据集 / 仓库"
        },
        {
          "url": "https://zenodo.org/records/7766806",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41467-023-39868-6",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 17,
      "record": [
        "2023.07",
        "Nature Communication",
        "[polyBert](https://www.nature.com/articles/s41467-023-39868-6) / PolyOne Data",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/menghaoyoung/polyBERT)<br>[Zenodo](https://zenodo.org/records/7766806)",
        "100 million hypothetical polymer structures with 29 predicted properties; polymer representations and structure–property modeling."
      ],
      "i18n": {
        "zh-CN": {
          "name": "polyBert / PolyOne Data",
          "notes": "1亿种假想聚合物结构、29项预测性质；聚合物表征与结构–性质建模。",
          "resourceNote": "",
          "tags": [
            "虚拟聚合物结构库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-a3c0cc092d3d",
      "category": 2,
      "date": "2020.10",
      "journal": "JCIM",
      "name": "PI1M v1/v2",
      "notes": "Over one million virtual polymer structures; p-SMILES-based polymer chemical space.",
      "tags": [
        "Virtual Polymer Structure Libraries"
      ],
      "resources": [
        {
          "url": "https://github.com/RUIMINMA1996/PI1M",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://acs.figshare.com/articles/journal_contribution/PI1M_A_Benchmark_Database_for_Polymer_Informatics/13067572?file=25002061",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 18,
      "record": [
        "2020.10",
        "JCIM",
        "[PI1M v1/v2](https://acs.figshare.com/articles/journal_contribution/PI1M_A_Benchmark_Database_for_Polymer_Informatics/13067572?file=25002061)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/RUIMINMA1996/PI1M)",
        "Over one million virtual polymer structures; p-SMILES-based polymer chemical space."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PI1M v1/v2",
          "notes": "超过100万种虚拟聚合物结构；基于p-SMILES的聚合物化学空间。",
          "resourceNote": "",
          "tags": [
            "虚拟聚合物结构库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-c420eb1243ce",
      "category": 3,
      "date": "2026.11",
      "journal": "NC",
      "name": "SimPoly",
      "notes": "130-polymer experimental benchmark with associated quantum calculations; polymer interatomic potentials and physical properties.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/microsoft/simpoly",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1038/s41467-026-78736-x",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 19,
      "record": [
        "2026.11",
        "NC",
        "[SimPoly](https://doi.org/10.1038/s41467-026-78736-x)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/microsoft/simpoly)",
        "130-polymer experimental benchmark with associated quantum calculations; polymer interatomic potentials and physical properties."
      ],
      "i18n": {
        "zh-CN": {
          "name": "SimPoly",
          "notes": "130种聚合物实验基准及配套量子计算；聚合物原子间势与物理性质。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-46f849e9d3de",
      "category": 3,
      "date": "2026.08",
      "journal": "Scientific Data",
      "name": "Polymer MD",
      "notes": "1,095 records from 198 papers across six properties; literature-derived polymer MD property data.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/apaudelx/PolyMD",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41597-026-08045-x",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 20,
      "record": [
        "2026.08",
        "Scientific Data",
        "[Polymer MD](https://www.nature.com/articles/s41597-026-08045-x)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/apaudelx/PolyMD)",
        "1,095 records from 198 papers across six properties; literature-derived polymer MD property data."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Polymer MD",
          "notes": "来自198篇论文的1,095条记录、6项性质；文献整理的聚合物分子动力学性质。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-3efea218cb5b",
      "category": 3,
      "date": "2026.04",
      "journal": "arXiv",
      "name": "OPoly26",
      "notes": "Over 6.57 million structures and 1.2 billion atoms; DFT energies and forces for polymer interatomic potentials.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://huggingface.co/facebook/OMol25",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://arxiv.org/abs/2512.23117",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 21,
      "record": [
        "2026.04",
        "arXiv",
        "[OPoly26](https://arxiv.org/abs/2512.23117)",
        "[![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/facebook/OMol25)",
        "Over 6.57 million structures and 1.2 billion atoms; DFT energies and forces for polymer interatomic potentials."
      ],
      "i18n": {
        "zh-CN": {
          "name": "OPoly26",
          "notes": "超过657万种结构、12亿个原子；聚合物原子间势的DFT能量与原子力数据。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-880f0c92f2a2",
      "category": 3,
      "date": "2025.10",
      "journal": "Soft Matter",
      "name": "Effect of shear flow and precursor",
      "notes": "10,800 MD simulations and 216,000 snapshots; shear-dependent single-chain nanoparticle morphology.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/17203738",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d5sm00729a",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 22,
      "record": [
        "2025.10",
        "Soft Matter",
        "[Effect of shear flow and precursor](https://doi.org/10.1039/d5sm00729a)",
        "[Zenodo](https://zenodo.org/records/17203738)",
        "10,800 MD simulations and 216,000 snapshots; shear-dependent single-chain nanoparticle morphology."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Effect of shear flow and precursor",
          "notes": "10,800次分子动力学模拟、216,000个快照；剪切条件下的单链纳米粒子形貌。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-e67244e1ab90",
      "category": 3,
      "date": "2025.09",
      "journal": "Chemistry of Materials",
      "name": "polyChainStructures",
      "notes": "3,855 DFT-optimized periodic polymer chains, up to 208 atoms each; atomic structures and band gaps.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://khazana.gatech.edu/dataset/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.chemmater.5c01644",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 23,
      "record": [
        "2025.09",
        "Chemistry of Materials",
        "[polyChainStructures](https://doi.org/10.1021/acs.chemmater.5c01644)",
        "[Website](https://khazana.gatech.edu/dataset/)",
        "3,855 DFT-optimized periodic polymer chains, up to 208 atoms each; atomic structures and band gaps."
      ],
      "i18n": {
        "zh-CN": {
          "name": "polyChainStructures",
          "notes": "3,855种DFT优化的周期聚合物链，每种最多208个原子；原子结构与带隙。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-646f0521b828",
      "category": 3,
      "date": "2025.05",
      "journal": "Macromolecules",
      "name": "ToPoRg-18k",
      "notes": "18,450 polymer structures; topology-dependent conformations and radius-of-gyration distributions.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/13619701",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://pubs.acs.org/mamobx/article-abstract/58/10/4971/3748053/Physics-Guided-Neural-Networks-for-Transferable?redirectedFrom=fulltext",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 24,
      "record": [
        "2025.05",
        "Macromolecules",
        "[ToPoRg\\-18k](https://pubs.acs.org/mamobx/article-abstract/58/10/4971/3748053/Physics-Guided-Neural-Networks-for-Transferable?redirectedFrom=fulltext)",
        "[Zenodo](https://zenodo.org/records/13619701)",
        "18,450 polymer structures; topology-dependent conformations and radius-of-gyration distributions."
      ],
      "i18n": {
        "zh-CN": {
          "name": "ToPoRg-18k",
          "notes": "18,450种聚合物结构；拓扑相关构象与回转半径分布。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-540fc5bf34a3",
      "category": 3,
      "date": "2025.04",
      "journal": "ICML2025",
      "name": "PolyConf",
      "notes": "Over 50,000 conformations, averaging approximately 2,000 atoms each; 3D polymer structure generation.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://huggingface.co/datasets/liuganghuggingface/polyconf",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://arxiv.org/abs/2504.08859",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 25,
      "record": [
        "2025.04",
        "ICML2025",
        "[PolyConf](https://arxiv.org/abs/2504.08859)",
        "[![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/datasets/liuganghuggingface/polyconf)",
        "Over 50,000 conformations, averaging approximately 2,000 atoms each; 3D polymer structure generation."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolyConf",
          "notes": "超过5万种构象，平均每种约2,000个原子；聚合物三维结构生成。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-a3a36572668a",
      "category": 3,
      "date": "2024.06",
      "journal": "computational materials",
      "name": "ToPoRg-1342",
      "notes": "1,342 polymer chains across six topologies; coarse-grained conformations and radii of gyration.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/10672434",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41524-024-01328-0",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 26,
      "record": [
        "2024.06",
        "computational materials",
        "[ToPoRg\\-1342](https://www.nature.com/articles/s41524-024-01328-0)",
        "[Zenodo](https://zenodo.org/records/10672434)",
        "1,342 polymer chains across six topologies; coarse-grained conformations and radii of gyration."
      ],
      "i18n": {
        "zh-CN": {
          "name": "ToPoRg-1342",
          "notes": "1,342条聚合物链、6类拓扑；粗粒化构象与回转半径。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-d51a24bb06db",
      "category": 3,
      "date": "2023.11",
      "journal": "APL Machine Learning",
      "name": "A cloud platform for sharing ",
      "notes": "5,962 polymer–lithium salt systems; MD trajectories and ion transport properties of polymer electrolytes.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://data.matr.io/htp/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1063/5.0160937",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 27,
      "record": [
        "2023.11",
        "APL Machine Learning",
        "[A cloud platform for sharing ](https://doi.org/10.1063/5.0160937)",
        "[Website](https://data.matr.io/htp/)",
        "5,962 polymer–lithium salt systems; MD trajectories and ion transport properties of polymer electrolytes."
      ],
      "i18n": {
        "zh-CN": {
          "name": "A cloud platform for sharing ",
          "notes": "5,962种聚合物–锂盐体系；聚合物电解质的分子动力学轨迹与离子传输性质。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-c2606cdde1ca",
      "category": 3,
      "date": "2023.06",
      "journal": "ACS Polymers Au",
      "name": "Sequence Patterning, Morphology",
      "notes": "7,680 single-chain nanoparticles; polymer sequence, topology, and morphology from coarse-grained simulations.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/webbtheosim/scnp_public",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acspolymersau.3c00007",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 28,
      "record": [
        "2023.06",
        "ACS Polymers Au",
        "[Sequence Patterning, Morphology](https://doi.org/10.1021/acspolymersau.3c00007)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/webbtheosim/scnp_public)",
        "7,680 single-chain nanoparticles; polymer sequence, topology, and morphology from coarse-grained simulations."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Sequence Patterning, Morphology",
          "notes": "7,680个单链纳米粒子；粗粒化模拟的聚合物序列、拓扑与形貌。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-deb1a05ec9d4",
      "category": 3,
      "date": "2022.11",
      "journal": "computational materials",
      "name": "RadonPy",
      "notes": "1,138 homopolymers and 15 computed properties in the 2022 study; automated polymer molecular dynamics.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/RadonPy/RadonPy",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41524-022-00906-4",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 29,
      "record": [
        "2022.11",
        "computational materials",
        "[RadonPy](https://www.nature.com/articles/s41524-022-00906-4)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/RadonPy/RadonPy)",
        "1,138 homopolymers and 15 computed properties in the 2022 study; automated polymer molecular dynamics."
      ],
      "i18n": {
        "zh-CN": {
          "name": "RadonPy",
          "notes": "2022年研究包含1,138种均聚物、15项计算性质；自动化聚合物分子动力学。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-44604e4eb66b",
      "category": 3,
      "date": "2016.04",
      "journal": "Scientific Data",
      "name": "A polymer dataset for accelerated",
      "notes": "1,073 polymers and related materials, with 4,292 DFT calculations; crystal structures, dielectric properties, and band gaps.",
      "tags": [
        "Computational Simulation and 3D Structure Databases"
      ],
      "resources": [
        {
          "url": "https://khazana.gatech.edu/dataset/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/sdata201612",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 30,
      "record": [
        "2016.04",
        "Scientific Data",
        "[A polymer dataset for accelerated](https://www.nature.com/articles/sdata201612)",
        "[Website](https://khazana.gatech.edu/dataset/)",
        "1,073 polymers and related materials, with 4,292 DFT calculations; crystal structures, dielectric properties, and band gaps."
      ],
      "i18n": {
        "zh-CN": {
          "name": "A polymer dataset for accelerated",
          "notes": "1,073种聚合物及相关材料、4,292项DFT计算；晶体结构、介电性质与带隙。",
          "resourceNote": "",
          "tags": [
            "计算模拟与三维结构数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-657b97aef852",
      "category": 4,
      "date": "2025.01",
      "journal": "Digital Discovery",
      "name": "PolySol",
      "notes": "1,818 homopolymer–solvent and 270 copolymer–solvent combinations; polymer solubility classification.",
      "tags": [
        "Solubility and Phase Behavior Databases"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/14376749",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d4dd00290c",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 31,
      "record": [
        "2025.01",
        "Digital Discovery",
        "[PolySol](https://doi.org/10.1039/d4dd00290c)",
        "[Zenodo](https://zenodo.org/records/14376749)",
        "1,818 homopolymer–solvent and 270 copolymer–solvent combinations; polymer solubility classification."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolySol",
          "notes": "1,818组均聚物–溶剂组合、270组共聚物–溶剂组合；聚合物溶解性分类。",
          "resourceNote": "",
          "tags": [
            "溶解性与相行为数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-64542c33dd00",
      "category": 4,
      "date": "2025.01",
      "journal": "Polymer Science",
      "name": "Diblock SAXS phase-identification data",
      "notes": "364 SAXS curves across four polymer classes and six nanophases; diblock copolymer phase identification.",
      "tags": [
        "Solubility and Phase Behavior Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/UncertaintyQuantification/automated_polymer_phase_identification",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/pol.20241063",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 32,
      "record": [
        "2025.01",
        "Polymer Science",
        "[Diblock SAXS phase\\-identification data](https://onlinelibrary.wiley.com/doi/full/10.1002/pol.20241063)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/UncertaintyQuantification/automated_polymer_phase_identification)",
        "364 SAXS curves across four polymer classes and six nanophases; diblock copolymer phase identification."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Diblock SAXS phase-identification data",
          "notes": "364条SAXS曲线、4类聚合物、6种纳米相；二嵌段共聚物相结构识别。",
          "resourceNote": "",
          "tags": [
            "溶解性与相行为数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-405ff21664b9",
      "category": 4,
      "date": "2024.12",
      "journal": "The Journal of Physical Chemistry B",
      "name": "Polymer-Solubility-Data_Crystal",
      "notes": "30 polymers and 45 solvents; experimental solubility, turbidity, and solution-processing data.",
      "tags": [
        "Solubility and Phase Behavior Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/mona2442/Polymer-Solubility-Data_Crystal16",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.jpcb.4c06500",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 33,
      "record": [
        "2024.12",
        "The Journal of Physical Chemistry B",
        "[Polymer\\-Solubility\\-Data\\_Crystal](https://doi.org/10.1021/acs.jpcb.4c06500)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/mona2442/Polymer-Solubility-Data_Crystal16)",
        "30 polymers and 45 solvents; experimental solubility, turbidity, and solution-processing data."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Polymer-Solubility-Data_Crystal",
          "notes": "30种聚合物、45种溶剂；实验溶解性、浊度与溶液加工数据。",
          "resourceNote": "",
          "tags": [
            "溶解性与相行为数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-6e21ed1374b5",
      "category": 4,
      "date": "2024.08",
      "journal": "JCIM",
      "name": "BCDB",
      "notes": "Over 5,400 experimental records, plus SCFT phase diagrams; block copolymer self-assembly and phase behavior.",
      "tags": [
        "Solubility and Phase Behavior Databases"
      ],
      "resources": [
        {
          "url": "https://acdc.alcf.anl.gov/mdf/detail/bcdb_v1.3/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.jcim.4c00242",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 34,
      "record": [
        "2024.08",
        "JCIM",
        "[BCDB](https://doi.org/10.1021/acs.jcim.4c00242)",
        "[Website](https://acdc.alcf.anl.gov/mdf/detail/bcdb_v1.3/)",
        "Over 5,400 experimental records, plus SCFT phase diagrams; block copolymer self-assembly and phase behavior."
      ],
      "i18n": {
        "zh-CN": {
          "name": "BCDB",
          "notes": "超过5,400条实验记录及SCFT相图；嵌段共聚物自组装与相行为。",
          "resourceNote": "",
          "tags": [
            "溶解性与相行为数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-022e1c84e51b",
      "category": 4,
      "date": "2023.07",
      "journal": "Macromolecules / Figshare",
      "name": "MTL_ChiParameter",
      "notes": "9,575 computed polymer–solvent pairs, plus experimental data; Flory–Huggins interaction parameters and solubility.",
      "tags": [
        "Solubility and Phase Behavior Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/yoshida-lab/MTL_ChiParameter",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.macromol.2c02600",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 35,
      "record": [
        "2023.07",
        "Macromolecules / Figshare",
        "[MTL\\_ChiParameter](https://doi.org/10.1021/acs.macromol.2c02600)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/yoshida-lab/MTL_ChiParameter)",
        "9,575 computed polymer–solvent pairs, plus experimental data; Flory–Huggins interaction parameters and solubility."
      ],
      "i18n": {
        "zh-CN": {
          "name": "MTL_ChiParameter",
          "notes": "9,575组计算聚合物–溶剂配对及实验数据；Flory–Huggins相互作用参数与溶解性。",
          "resourceNote": "",
          "tags": [
            "溶解性与相行为数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-123147bf075b",
      "category": 4,
      "date": "2022.03",
      "journal": "Macromolecules",
      "name": "Predicting Phase Behavior of Linear",
      "notes": "6,524 cloud-point observations for 97 polymer–solvent pairs; binary polymer solution phase behavior.",
      "tags": [
        "Solubility and Phase Behavior Databases"
      ],
      "resources": [
        {
          "url": "https://doi.org/10.1021/acs.macromol.2c00245",
          "label": "数据集 / 仓库"
        },
        {
          "url": "https://pppdb.uchicago.edu/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.macromol.2c00245",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 36,
      "record": [
        "2022.03",
        "Macromolecules",
        "[Predicting Phase Behavior of Linear](https://doi.org/10.1021/acs.macromol.2c00245)",
        "[DOI](https://doi.org/10.1021/acs.macromol.2c00245)<br>[Website](https://pppdb.uchicago.edu/)",
        "6,524 cloud-point observations for 97 polymer–solvent pairs; binary polymer solution phase behavior."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Predicting Phase Behavior of Linear",
          "notes": "97组聚合物–溶剂配对、6,524个浊点观测值；二元聚合物溶液相行为。",
          "resourceNote": "",
          "tags": [
            "溶解性与相行为数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-d943877738a2",
      "category": 4,
      "date": "2016.05",
      "journal": "Procedia Computer Science",
      "name": "PPPDB",
      "notes": "Early χDB: 388 interaction parameters for 120 polymers and 30 solvents; polymer solution thermodynamics. Other subdatabases differ in size.",
      "tags": [
        "Solubility and Phase Behavior Databases"
      ],
      "resources": [
        {
          "url": "https://pppdb.uchicago.edu/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1016/j.procs.2016.05.338",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 37,
      "record": [
        "2016.05",
        "Procedia Computer Science",
        "[PPPDB](https://doi.org/10.1016/j.procs.2016.05.338)",
        "[Website](https://pppdb.uchicago.edu/)",
        "Early χDB: 388 interaction parameters for 120 polymers and 30 solvents; polymer solution thermodynamics. Other subdatabases differ in size."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PPPDB",
          "notes": "早期χDB含388个相互作用参数、120种聚合物、30种溶剂；聚合物溶液热力学，其他子库规模另计。",
          "resourceNote": "",
          "tags": [
            "溶解性与相行为数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-b0e683a11fa3",
      "category": 5,
      "date": "2026.09",
      "journal": "Membrane Science",
      "name": "polymer membrane",
      "notes": "Repository version: 860 spectra from 204 membranes; ATR-FTIR characterization and gas permeability of polymer membranes.",
      "tags": [
        "Functional Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://researchportal.bath.ac.uk/en/datasets/dataset-for-from-ftir-spectra-to-gas-permeability-machine-learnin/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.sciencedirect.com/science/article/pii/S0376738826010653",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 38,
      "record": [
        "2026.09",
        "Membrane Science",
        "[polymer membrane](https://www.sciencedirect.com/science/article/pii/S0376738826010653)",
        "[Website](https://researchportal.bath.ac.uk/en/datasets/dataset-for-from-ftir-spectra-to-gas-permeability-machine-learnin/)",
        "Repository version: 860 spectra from 204 membranes; ATR-FTIR characterization and gas permeability of polymer membranes."
      ],
      "i18n": {
        "zh-CN": {
          "name": "polymer membrane",
          "notes": "仓库版本含204种膜、860条光谱；聚合物膜的ATR-FTIR表征与气体渗透率。",
          "resourceNote": "",
          "tags": [
            "功能聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-27dd4b97d0fb",
      "category": 5,
      "date": "2024.08",
      "journal": "Computational materials",
      "name": "Gas permeability",
      "notes": "820 polymers and 5,007 experimental records for six gases; polymer gas permeability, diffusivity, and solubility.",
      "tags": [
        "Functional Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/Ramprasad-Group/polyVERSE/tree/main/Other/Gas_permeability_solubility_diffusivity",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41524-024-01373-9",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 39,
      "record": [
        "2024.08",
        "Computational materials",
        "[Gas permeability](https://www.nature.com/articles/s41524-024-01373-9)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/Ramprasad-Group/polyVERSE/tree/main/Other/Gas_permeability_solubility_diffusivity)",
        "820 polymers and 5,007 experimental records for six gases; polymer gas permeability, diffusivity, and solubility."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Gas permeability",
          "notes": "820种聚合物、5,007条实验记录、6种气体；气体渗透率、扩散系数与溶解度。",
          "resourceNote": "",
          "tags": [
            "功能聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-0a848be12df0",
      "category": 5,
      "date": "2022.08",
      "journal": "Chemical Science",
      "name": "VIPEA",
      "notes": "42,966 hypothetical copolymers; computed electron affinities and ionization potentials across chain architectures.",
      "tags": [
        "Functional Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/coleygroup/polymer-chemprop-data",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d2sc02839e",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 40,
      "record": [
        "2022.08",
        "Chemical Science",
        "[VIPEA](https://doi.org/10.1039/d2sc02839e)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/coleygroup/polymer-chemprop-data)",
        "42,966 hypothetical copolymers; computed electron affinities and ionization potentials across chain architectures."
      ],
      "i18n": {
        "zh-CN": {
          "name": "VIPEA",
          "notes": "42,966种假想共聚物；不同链架构的计算电子亲和能与电离能。",
          "resourceNote": "",
          "tags": [
            "功能聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-0baa143eef3b",
      "category": 5,
      "date": "2022.07",
      "journal": "Science Advancs",
      "name": "PolymerGasMembraneML",
      "notes": "778 experimental records for 353 polymers and nearly 10 million screening candidates; gas-separation membrane permeability.",
      "tags": [
        "Functional Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/jsunn-y/PolymerGasMembraneML",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.science.org/doi/10.1126/sciadv.abn9545?referrer=https%3A%2F%2Fwww.google.com.hk%2F",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 41,
      "record": [
        "2022.07",
        "Science Advancs",
        "[PolymerGasMembraneML](https://www.science.org/doi/10.1126/sciadv.abn9545?referrer=https%3A%2F%2Fwww.google.com.hk%2F)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/jsunn-y/PolymerGasMembraneML)",
        "778 experimental records for 353 polymers and nearly 10 million screening candidates; gas-separation membrane permeability."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolymerGasMembraneML",
          "notes": "353种聚合物、778条实验记录及近千万种筛选候选结构；气体分离膜渗透率。",
          "resourceNote": "",
          "tags": [
            "功能聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-b3c506749123",
      "category": 5,
      "date": "2022.01",
      "journal": "Journal of Membrane Science",
      "name": "Open Membrane Database",
      "notes": "Size varies by subdatabase; reverse-osmosis and solvent-resistant nanofiltration membrane properties.",
      "tags": [
        "Functional Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://www.openmembranedatabase.org/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1016/j.memsci.2021.119927",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 42,
      "record": [
        "2022.01",
        "Journal of Membrane Science",
        "[Open Membrane Database](https://doi.org/10.1016/j.memsci.2021.119927)",
        "[Website](https://www.openmembranedatabase.org/)",
        "Size varies by subdatabase; reverse-osmosis and solvent-resistant nanofiltration membrane properties."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Open Membrane Database",
          "notes": "规模因子库而异；反渗透与耐溶剂纳滤膜性质。",
          "resourceNote": "",
          "tags": [
            "功能聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-1f676f6c37f5",
      "category": 5,
      "date": "2021.06",
      "journal": "Chemistry of Materials",
      "name": "PolymerElectrolyte",
      "notes": "5,225 conductivity measurements for 78 polymers and 655 compositions; dry solid polymer electrolytes.",
      "tags": [
        "Functional Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/nschauser/PolymerElectrolyte",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.chemmater.0c04767",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 43,
      "record": [
        "2021.06",
        "Chemistry of Materials",
        "[PolymerElectrolyte](https://doi.org/10.1021/acs.chemmater.0c04767)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/nschauser/PolymerElectrolyte)",
        "5,225 conductivity measurements for 78 polymers and 655 compositions; dry solid polymer electrolytes."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolymerElectrolyte",
          "notes": "78种聚合物、655种组成、5,225个电导率测量值；干态固体聚合物电解质。",
          "resourceNote": "",
          "tags": [
            "功能聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-31120d5bf780",
      "category": 5,
      "date": "2020.01",
      "journal": "JACS",
      "name": "PE-I conductivity data",
      "notes": "Approximately 10,000 records covering 2,000+ polymer and composite systems; lithium-ion conductivity in solid polymer electrolytes.",
      "tags": [
        "Functional Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://www.appchem.waseda.ac.jp/~polymer/PolymerDatabase/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/jacs.9b11442",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 44,
      "record": [
        "2020.01",
        "JACS",
        "[PE\\-I conductivity data](https://doi.org/10.1021/jacs.9b11442)",
        "[Website](https://www.appchem.waseda.ac.jp/~polymer/PolymerDatabase/)",
        "Approximately 10,000 records covering 2,000+ polymer and composite systems; lithium-ion conductivity in solid polymer electrolytes."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PE-I conductivity data",
          "notes": "约1万条记录、2,000余种聚合物及复合体系；固态聚合物电解质的锂离子电导率。",
          "resourceNote": "",
          "tags": [
            "功能聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-d7b6c89eeb7c",
      "category": 5,
      "date": "2019.04",
      "journal": "Chemical Science",
      "name": "Mapping binary copolymer property",
      "notes": "Approximately 350,000 copolymer candidates from 586 monomers; electronic properties and optical band gaps.",
      "tags": [
        "Functional Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/ZwijnenburgGroup/2019-polymer-neural-network",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/C8SC05710A",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 45,
      "record": [
        "2019.04",
        "Chemical Science",
        "[Mapping binary copolymer property](https://doi.org/10.1039/C8SC05710A)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/ZwijnenburgGroup/2019-polymer-neural-network)",
        "Approximately 350,000 copolymer candidates from 586 monomers; electronic properties and optical band gaps."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Mapping binary copolymer property",
          "notes": "由586种单体构建约35万种共聚物候选结构；电子性质与光学带隙。",
          "resourceNote": "",
          "tags": [
            "功能聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-05abe00352d3",
      "category": 5,
      "date": "2018.05",
      "journal": "JPCL",
      "name": "Conjugated-polymer OPV data",
      "notes": "Approximately 1,000 experimental records; conjugated-polymer structures and organic photovoltaic performance.",
      "tags": [
        "Functional Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://pubs.acs.org/jpclcd/article-supplement/1471206/txt/jz8b00635_si_002/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.jpclett.8b00635",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 46,
      "record": [
        "2018.05",
        "JPCL",
        "[Conjugated\\-polymer OPV data](https://doi.org/10.1021/acs.jpclett.8b00635)",
        "[Supplement](https://pubs.acs.org/jpclcd/article-supplement/1471206/txt/jz8b00635_si_002/)",
        "Approximately 1,000 experimental records; conjugated-polymer structures and organic photovoltaic performance."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Conjugated-polymer OPV data",
          "notes": "约1,000条实验记录；共轭聚合物结构与有机光伏性能。",
          "resourceNote": "",
          "tags": [
            "功能聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-ecc72b88cff5",
      "category": 5,
      "date": "2016.09",
      "journal": "Scientific Data",
      "name": "The Harvard organic photovoltaic dataset",
      "notes": "350 donor materials, including small molecules and a polymer subset; organic photovoltaic performance and electronic properties.",
      "tags": [
        "Functional Polymer Property Databases"
      ],
      "resources": [
        {
          "url": "https://figshare.com/articles/HOPV15_Dataset/1610063/4",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1038/sdata.2016.86",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 47,
      "record": [
        "2016.09",
        "Scientific Data",
        "[The Harvard organic photovoltaic dataset](https://doi.org/10.1038/sdata.2016.86)",
        "[Figshare](https://figshare.com/articles/HOPV15_Dataset/1610063/4)",
        "350 donor materials, including small molecules and a polymer subset; organic photovoltaic performance and electronic properties."
      ],
      "i18n": {
        "zh-CN": {
          "name": "The Harvard organic photovoltaic dataset",
          "notes": "350种给体材料，包含小分子与聚合物子集；有机光伏性能与电子性质。",
          "resourceNote": "",
          "tags": [
            "功能聚合物性质数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-eb78677ba8dd",
      "category": 6,
      "date": "2026.01",
      "journal": "Scientifc Data",
      "name": "Cogni-e-SpinDB 1.0",
      "notes": "809 experiments covering 12 materials and 57 sources; electrospinning parameters and fiber morphology.",
      "tags": [
        "Synthesis and Processing Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/taltechloc/Cogni-e-SpinDB",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41597-025-06520-5",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 48,
      "record": [
        "2026.01",
        "Scientifc Data",
        "[Cogni\\-e\\-SpinDB 1\\.0](https://www.nature.com/articles/s41597-025-06520-5)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/taltechloc/Cogni-e-SpinDB)",
        "809 experiments covering 12 materials and 57 sources; electrospinning parameters and fiber morphology."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Cogni-e-SpinDB 1.0",
          "notes": "809条实验记录、12种材料、57个来源；静电纺丝参数与纤维形貌。",
          "resourceNote": "",
          "tags": [
            "合成与加工工艺数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-5b8da3064a0e",
      "category": 6,
      "date": "2026.01",
      "journal": "Faraday Discussions",
      "name": "TROPIC",
      "notes": "Size not specified; ring-opening polymerization thermodynamics of polar cyclic monomers.",
      "tags": [
        "Synthesis and Processing Databases"
      ],
      "resources": [
        {
          "url": "https://polytropic.org/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d5fd00098j",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 49,
      "record": [
        "2026.01",
        "Faraday Discussions",
        "[TROPIC](https://doi.org/10.1039/d5fd00098j)",
        "[Website](https://polytropic.org/)",
        "Size not specified; ring-opening polymerization thermodynamics of polar cyclic monomers."
      ],
      "i18n": {
        "zh-CN": {
          "name": "TROPIC",
          "notes": "规模未注明；极性环状单体开环聚合热力学。",
          "resourceNote": "",
          "tags": [
            "合成与加工工艺数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-78d2dd078e0d",
      "category": 6,
      "date": "2025.08",
      "journal": "Applied Engineering Materials",
      "name": "Multi-objective Bayesian Optimization",
      "notes": "Size not specified; styrene–MMA copolymerization experiments for multi-objective Bayesian optimization.",
      "tags": [
        "Synthesis and Processing Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/MI-Lab-NAIST/Multi-objective_Bayesian_optimization_for_experimental_design_in_copolymerization",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acsaenm.5c00309",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 50,
      "record": [
        "2025.08",
        "Applied Engineering Materials",
        "[Multi\\-objective Bayesian Optimization](https://doi.org/10.1021/acsaenm.5c00309)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/MI-Lab-NAIST/Multi-objective_Bayesian_optimization_for_experimental_design_in_copolymerization)",
        "Size not specified; styrene–MMA copolymerization experiments for multi-objective Bayesian optimization."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Multi-objective Bayesian Optimization",
          "notes": "规模未注明；苯乙烯–MMA共聚实验与多目标贝叶斯优化。",
          "resourceNote": "",
          "tags": [
            "合成与加工工艺数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-3661374b9a9a",
      "category": 6,
      "date": "2025.01",
      "journal": "Digital Discovery",
      "name": "CopDDB",
      "notes": "2,500 radical–monomer combinations from 50 monomers, with 24 descriptors; free-radical copolymerization.",
      "tags": [
        "Synthesis and Processing Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/hatanaka-lab/CopDDB",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d4dd00266k",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 51,
      "record": [
        "2025.01",
        "Digital Discovery",
        "[CopDDB](https://doi.org/10.1039/d4dd00266k)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/hatanaka-lab/CopDDB)",
        "2,500 radical–monomer combinations from 50 monomers, with 24 descriptors; free-radical copolymerization."
      ],
      "i18n": {
        "zh-CN": {
          "name": "CopDDB",
          "notes": "50种单体构成2,500组自由基–单体组合、24项描述符；自由基共聚反应。",
          "resourceNote": "",
          "tags": [
            "合成与加工工艺数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-0241f4ba3844",
      "category": 6,
      "date": "2024.06",
      "journal": "Computational Materials",
      "name": "Predicting polymerization reactions",
      "notes": "795 curated cases, expanded to 3,932 HTA and 2,965 M2P records; polymerization and retrosynthesis prediction.",
      "tags": [
        "Synthesis and Processing Databases"
      ],
      "resources": [
        {
          "url": "https://archive.materialscloud.org/record/2024.40",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41524-024-01304-8",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 52,
      "record": [
        "2024.06",
        "Computational Materials",
        "[Predicting polymerization reactions](https://www.nature.com/articles/s41524-024-01304-8)",
        "[Materials Cloud](https://archive.materialscloud.org/record/2024.40)",
        "795 curated cases, expanded to 3,932 HTA and 2,965 M2P records; polymerization and retrosynthesis prediction."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Predicting polymerization reactions",
          "notes": "795个整理案例，扩展为3,932条HTA与2,965条M2P记录；聚合反应与逆合成预测。",
          "resourceNote": "",
          "tags": [
            "合成与加工工艺数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-c31cdb2bbe87",
      "category": 6,
      "date": "2024.03",
      "journal": "Polymer Chemistry",
      "name": "CoPolDB",
      "notes": "864 monomers, 1,954 copolymer pairs, and 2,991 records; copolymerization reactivity ratios.",
      "tags": [
        "Synthesis and Processing Databases"
      ],
      "resources": [
        {
          "url": "https://copoldb.jp/help/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d3py01372c",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 53,
      "record": [
        "2024.03",
        "Polymer Chemistry",
        "[CoPolDB](https://doi.org/10.1039/d3py01372c)",
        "[Website](https://copoldb.jp/help/)",
        "864 monomers, 1,954 copolymer pairs, and 2,991 records; copolymerization reactivity ratios."
      ],
      "i18n": {
        "zh-CN": {
          "name": "CoPolDB",
          "notes": "864种单体、1,954种共聚物组合、2,991条记录；共聚反应活性比。",
          "resourceNote": "",
          "tags": [
            "合成与加工工艺数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-da97e94689c8",
      "category": 6,
      "date": "2023.12",
      "journal": "-",
      "name": "FEAD",
      "notes": "745 records; PVDF electrospinning conditions and fiber properties.",
      "tags": [
        "Synthesis and Processing Databases"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/13938532",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://zenodo.org/records/13938532",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 54,
      "record": [
        "2023.12",
        "\\-",
        "[FEAD](https://zenodo.org/records/13938532)",
        "[Zenodo](https://zenodo.org/records/13938532)",
        "745 records; PVDF electrospinning conditions and fiber properties."
      ],
      "i18n": {
        "zh-CN": {
          "name": "FEAD",
          "notes": "745条记录；PVDF静电纺丝工艺与纤维性质。",
          "resourceNote": "",
          "tags": [
            "合成与加工工艺数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-8284a4d86066",
      "category": 6,
      "date": "2023.05",
      "journal": "JCIM",
      "name": "PISA_ML",
      "notes": "592 experiments from 52 papers; RAFT polymerization-induced self-assembly and morphology.",
      "tags": [
        "Synthesis and Processing Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/marioboley/PISA_ML",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.jcim.3c00460",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 55,
      "record": [
        "2023.05",
        "JCIM",
        "[PISA\\_ML](https://doi.org/10.1021/acs.jcim.3c00460)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/marioboley/PISA_ML)",
        "592 experiments from 52 papers; RAFT polymerization-induced self-assembly and morphology."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PISA_ML",
          "notes": "来自52篇论文的592组实验；RAFT聚合诱导自组装与形貌。",
          "resourceNote": "",
          "tags": [
            "合成与加工工艺数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-c2ffa07a598b",
      "category": 6,
      "date": "2021.07",
      "journal": "Polymer Chemistry\n",
      "name": "A machine-readable online database",
      "notes": "Size not specified; IUPAC-curated free-radical polymerization rate coefficients and kinetic parameters.",
      "tags": [
        "Synthesis and Processing Databases"
      ],
      "resources": [
        {
          "url": "http://sql.polymatter.net/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/D1PY00544H",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 56,
      "record": [
        "2021.07",
        "Polymer Chemistry<br>",
        "[A machine\\-readable online database](https://doi.org/10.1039/D1PY00544H)",
        "[Website](http://sql.polymatter.net/)",
        "Size not specified; IUPAC-curated free-radical polymerization rate coefficients and kinetic parameters."
      ],
      "i18n": {
        "zh-CN": {
          "name": "A machine-readable online database",
          "notes": "规模未注明；IUPAC整理的自由基聚合速率系数与动力学参数。",
          "resourceNote": "",
          "tags": [
            "合成与加工工艺数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-345fb727333b",
      "category": 7,
      "date": "2025.11",
      "journal": "Chemical Science",
      "name": "Explainable random forest predictions",
      "notes": "48 polyesters; experimental enzymatic biodegradation and biodegradability prediction.",
      "tags": [
        "Sustainable and Biodegradable Polymer Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/maddyparker01/MLPolyesterBiodegradability",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d5sc05380c",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 57,
      "record": [
        "2025.11",
        "Chemical Science",
        "[Explainable random forest predictions](https://doi.org/10.1039/d5sc05380c)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/maddyparker01/MLPolyesterBiodegradability)",
        "48 polyesters; experimental enzymatic biodegradation and biodegradability prediction."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Explainable random forest predictions",
          "notes": "48种聚酯；实验酶促生物降解与生物降解性预测。",
          "resourceNote": "",
          "tags": [
            "可持续与可降解聚合物数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-51c56cca355d",
      "category": 7,
      "date": "2024.12",
      "journal": "Advanced Science",
      "name": "VitrimerVAE",
      "notes": "One million candidate vitrimer structures, with Tg data for 8,424 materials; recyclable crosslinked polymers.",
      "tags": [
        "Sustainable and Biodegradable Polymer Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/vashisth-lab/VitrimerVAE",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1002/advs.202411385",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 58,
      "record": [
        "2024.12",
        "Advanced Science",
        "[VitrimerVAE](https://doi.org/10.1002/advs.202411385)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/vashisth-lab/VitrimerVAE)",
        "One million candidate vitrimer structures, with Tg data for 8,424 materials; recyclable crosslinked polymers."
      ],
      "i18n": {
        "zh-CN": {
          "name": "VitrimerVAE",
          "notes": "100万种候选Vitrimer结构，其中8,424种有Tg数据；可回收交联聚合物。",
          "resourceNote": "",
          "tags": [
            "可持续与可降解聚合物数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-a79bd110adf9",
      "category": 7,
      "date": "2024.10",
      "journal": "Environmental Science & Technology Letters",
      "name": "LitChemPlast",
      "notes": "65,000+ records, 47,000+ plastic samples, and 3,600+ substances; chemical composition and environmental risks of plastics.",
      "tags": [
        "Sustainable and Biodegradable Polymer Databases"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/13271346",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.estlett.4c00355",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 59,
      "record": [
        "2024.10",
        "Environmental Science \\& Technology Letters",
        "[LitChemPlast](https://doi.org/10.1021/acs.estlett.4c00355)",
        "[Zenodo](https://zenodo.org/records/13271346)",
        "65,000+ records, 47,000+ plastic samples, and 3,600+ substances; chemical composition and environmental risks of plastics."
      ],
      "i18n": {
        "zh-CN": {
          "name": "LitChemPlast",
          "notes": "6.5万余条记录、4.7万余个塑料样品、3,600余种物质；塑料化学组成与环境风险。",
          "resourceNote": "",
          "tags": [
            "可持续与可降解聚合物数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-064cc6fea8c5",
      "category": 7,
      "date": "2023.03",
      "journal": "PNAS",
      "name": "High-throughput experimentati",
      "notes": "94 monomers and 642 polyesters and polycarbonates; experimental polymer biodegradability and degradation rates.",
      "tags": [
        "Sustainable and Biodegradable Polymer Databases"
      ],
      "resources": [
        {
          "url": "https://www.pnas.org/doi/10.1073/pnas.2220021120#data-availability",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1073/pnas.2220021120",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 60,
      "record": [
        "2023.03",
        "PNAS",
        "[High\\-throughput experimentati](https://doi.org/10.1073/pnas.2220021120)",
        "[Website](https://www.pnas.org/doi/10.1073/pnas.2220021120#data-availability)",
        "94 monomers and 642 polyesters and polycarbonates; experimental polymer biodegradability and degradation rates."
      ],
      "i18n": {
        "zh-CN": {
          "name": "High-throughput experimentati",
          "notes": "94种单体、642种聚酯与聚碳酸酯；实验生物降解性与降解速率。",
          "resourceNote": "",
          "tags": [
            "可持续与可降解聚合物数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-a59bfb0bec66",
      "category": 8,
      "date": "2026.03",
      "journal": "Scientific Data",
      "name": "RaSPI / RaMPI",
      "notes": "RaSPI: 402 Raman spectra/275 samples/14 plastic classes; RaMPI: 34 maps/33,119 spectra. Plastic and microplastic identification.",
      "tags": [
        "Experimental Characterization Databases"
      ],
      "resources": [
        {
          "url": "https://borealisdata.ca/dataset.xhtml?persistentId=doi:10.5683/SP3/8UQQQN",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41597-026-07103-8",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 61,
      "record": [
        "2026.03",
        "Scientific Data",
        "[RaSPI / RaMPI](https://www.nature.com/articles/s41597-026-07103-8)",
        "[Borealis](https://borealisdata.ca/dataset.xhtml?persistentId=doi:10.5683/SP3/8UQQQN)",
        "RaSPI: 402 Raman spectra/275 samples/14 plastic classes; RaMPI: 34 maps/33,119 spectra. Plastic and microplastic identification."
      ],
      "i18n": {
        "zh-CN": {
          "name": "RaSPI / RaMPI",
          "notes": "RaSPI含402条光谱、275个样品、14类塑料；RaMPI含34张光谱图、33,119条光谱；塑料与微塑料识别。",
          "resourceNote": "",
          "tags": [
            "实验表征数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-0cb1021d35d2",
      "category": 8,
      "date": "2025.06",
      "journal": "Scientific Data",
      "name": "Enabling data-driven design of",
      "notes": "1,747 SEM images across three polymer systems and 180 preparation conditions; block copolymer self-assembly.",
      "tags": [
        "Experimental Characterization Databases"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/13927939",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41597-025-05379-w",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 62,
      "record": [
        "2025.06",
        "Scientific Data",
        "[Enabling data\\-driven design of](https://www.nature.com/articles/s41597-025-05379-w)",
        "[Zenodo](https://zenodo.org/records/13927939)",
        "1,747 SEM images across three polymer systems and 180 preparation conditions; block copolymer self-assembly."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Enabling data-driven design of",
          "notes": "1,747张SEM图像、3类聚合物体系、180种制备条件；嵌段共聚物自组装。",
          "resourceNote": "",
          "tags": [
            "实验表征数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-78d4bb3791e3",
      "category": 8,
      "date": "2024.12",
      "journal": "Digital Discovery",
      "name": "Polymer-blend AFM images",
      "notes": "144 AFM images across 16 molecular-weight combinations; block copolymer thin-film morphology and phase separation.",
      "tags": [
        "Experimental Characterization Databases"
      ],
      "resources": [
        {
          "url": "https://github.com/arthijayaraman-lab/Automated-Atomic-Force-Microscopy-Image-Analysis",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/d4dd00215f",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 63,
      "record": [
        "2024.12",
        "Digital Discovery",
        "[Polymer\\-blend AFM images](https://doi.org/10.1039/d4dd00215f)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/arthijayaraman-lab/Automated-Atomic-Force-Microscopy-Image-Analysis)",
        "144 AFM images across 16 molecular-weight combinations; block copolymer thin-film morphology and phase separation."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Polymer-blend AFM images",
          "notes": "144张AFM图像、16种分子量组合；嵌段共聚物薄膜形貌与相分离。",
          "resourceNote": "",
          "tags": [
            "实验表征数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-63bcbc11d148",
      "category": 8,
      "date": "2024.08",
      "journal": "Data in Brief",
      "name": "FTIR-Plastics",
      "notes": "6,000 FTIR spectra across six plastic types and two resolutions; plastic and microplastic classification.",
      "tags": [
        "Experimental Characterization Databases"
      ],
      "resources": [
        {
          "url": "https://zenodo.org/records/10736650",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1016/j.dib.2024.110612",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 64,
      "record": [
        "2024.08",
        "Data in Brief",
        "[FTIR\\-Plastics](https://doi.org/10.1016/j.dib.2024.110612)",
        "[Zenodo](https://zenodo.org/records/10736650)",
        "6,000 FTIR spectra across six plastic types and two resolutions; plastic and microplastic classification."
      ],
      "i18n": {
        "zh-CN": {
          "name": "FTIR-Plastics",
          "notes": "6,000条FTIR光谱、6类塑料、2种分辨率；塑料与微塑料分类。",
          "resourceNote": "",
          "tags": [
            "实验表征数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-95bc6e68ea41",
      "category": 8,
      "date": "2024.04",
      "journal": "Polymer Chemistry",
      "name": "HDPE / MAS-NMR",
      "notes": "HDPE under three sample-preparation conditions; solid-state MAS-NMR spectra, relaxation, and crystalline microstructure.",
      "tags": [
        "Experimental Characterization Databases"
      ],
      "resources": [
        {
          "url": "https://datacat.liverpool.ac.uk/2623/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "http://dx.doi.org/10.1039/d4py00010b",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 65,
      "record": [
        "2024.04",
        "Polymer Chemistry",
        "[HDPE / MAS\\-NMR](http://dx.doi.org/10.1039/d4py00010b)",
        "[Dataset](https://datacat.liverpool.ac.uk/2623/)",
        "HDPE under three sample-preparation conditions; solid-state MAS-NMR spectra, relaxation, and crystalline microstructure."
      ],
      "i18n": {
        "zh-CN": {
          "name": "HDPE / MAS-NMR",
          "notes": "HDPE的3种制样条件；固态MAS-NMR光谱、弛豫与晶体微观结构。",
          "resourceNote": "",
          "tags": [
            "实验表征数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-5ebd24497554",
      "category": 8,
      "date": "2021.11",
      "journal": "Analytical Chemistry",
      "name": "μATR-FTIR",
      "notes": "FLOPP: 186 spectra/14 polymer classes; FLOPP-e: 195 spectra/15 classes. μATR-FTIR plastic identification.",
      "tags": [
        "Experimental Characterization Databases"
      ],
      "resources": [
        {
          "url": "https://doi.org/10.1021/acs.analchem.1c02549",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.analchem.1c02549",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 66,
      "record": [
        "2021.11",
        "Analytical Chemistry",
        "[μATR\\-FTIR](https://doi.org/10.1021/acs.analchem.1c02549)",
        "[DOI](https://doi.org/10.1021/acs.analchem.1c02549)",
        "FLOPP: 186 spectra/14 polymer classes; FLOPP-e: 195 spectra/15 classes. μATR-FTIR plastic identification."
      ],
      "i18n": {
        "zh-CN": {
          "name": "μATR-FTIR",
          "notes": "FLOPP含186条光谱、14类聚合物；FLOPP-e含195条光谱、15类聚合物；μATR-FTIR塑料识别。",
          "resourceNote": "",
          "tags": [
            "实验表征数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-9f72f4e0430c",
      "category": 8,
      "date": "2020.02",
      "journal": "Analytical Chemistry",
      "name": "SLoPP",
      "notes": "148 SLoPP and 113 SLoPP-E Raman spectra; plastic and environmentally aged microplastic identification.",
      "tags": [
        "Experimental Characterization Databases"
      ],
      "resources": [
        {
          "url": "https://www.plastiverse.org/tools/slopp-and-slopp-e-raman-library",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/acs.analchem.9b03626",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 67,
      "record": [
        "2020.02",
        "Analytical Chemistry",
        "[SLoPP](https://doi.org/10.1021/acs.analchem.9b03626)",
        "[Website](https://www.plastiverse.org/tools/slopp-and-slopp-e-raman-library)",
        "148 SLoPP and 113 SLoPP-E Raman spectra; plastic and environmentally aged microplastic identification."
      ],
      "i18n": {
        "zh-CN": {
          "name": "SLoPP",
          "notes": "SLoPP含148条、SLoPP-E含113条拉曼光谱；塑料与环境老化微塑料识别。",
          "resourceNote": "",
          "tags": [
            "实验表征数据库"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-817b4b05b1fc",
      "category": 9,
      "date": "2026.11",
      "journal": "Science and Technology of Advanced Materials: Methods",
      "name": "polybd-ee-caef",
      "notes": "15 documents, 2,784 sentences, and 304 atomic events; document-level polymer biodegradation event extraction.",
      "tags": [
        "AI Evaluation Benchmarks"
      ],
      "resources": [
        {
          "url": "https://github.com/sl-633/polybd-ee-caef",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1080/27660400.2026.2745582",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 68,
      "record": [
        "2026.11",
        "Science and Technology of Advanced Materials: Methods",
        "[polybd\\-ee\\-caef](https://doi.org/10.1080/27660400.2026.2745582)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/sl-633/polybd-ee-caef)",
        "15 documents, 2,784 sentences, and 304 atomic events; document-level polymer biodegradation event extraction."
      ],
      "i18n": {
        "zh-CN": {
          "name": "polybd-ee-caef",
          "notes": "15篇文档、2,784个句子、304个原子事件；文档级聚合物生物降解事件抽取。",
          "resourceNote": "",
          "tags": [
            "AI 评估基准"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-5fbe3de87816",
      "category": 9,
      "date": "2026.11",
      "journal": "Digital Discovery",
      "name": "POINT²",
      "notes": "10 property prediction tasks and computational screening of 199,160 polymers; standardized polymer informatics benchmarks.",
      "tags": [
        "AI Evaluation Benchmarks"
      ],
      "resources": [
        {
          "url": "https://github.com/tengfeiluo/POINT2",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1039/D5DD00447K",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 69,
      "record": [
        "2026.11",
        "Digital Discovery",
        "[POINT²](https://doi.org/10.1039/D5DD00447K)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/tengfeiluo/POINT2)",
        "10 property prediction tasks and computational screening of 199,160 polymers; standardized polymer informatics benchmarks."
      ],
      "i18n": {
        "zh-CN": {
          "name": "POINT²",
          "notes": "10项性质预测任务、199,160种聚合物计算筛选；标准化聚合物信息学基准。",
          "resourceNote": "",
          "tags": [
            "AI 评估基准"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-b7bd72729ff0",
      "category": 9,
      "date": "2026.09",
      "journal": "arXiv",
      "name": "PolyBench26",
      "notes": "Approximately 250,000 records across eight properties and four polymer architectures; polymer property prediction benchmarks.",
      "tags": [
        "AI Evaluation Benchmarks"
      ],
      "resources": [
        {
          "url": "https://github.com/rlearsch/PolymerBenchmark2026",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://arxiv.org/abs/2609.27036",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 70,
      "record": [
        "2026.09",
        "arXiv",
        "[PolyBench26](https://arxiv.org/abs/2609.27036)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/rlearsch/PolymerBenchmark2026)",
        "Approximately 250,000 records across eight properties and four polymer architectures; polymer property prediction benchmarks."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolyBench26",
          "notes": "约25万条记录、8项性质、4类聚合物架构；聚合物性质预测基准。",
          "resourceNote": "",
          "tags": [
            "AI 评估基准"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-3434239a7c1b",
      "category": 9,
      "date": "2026.08",
      "journal": "Polymer Science & Technology",
      "name": "PolyBench",
      "notes": "42,169 property records, 14,717 repeating units, and 39 tasks; polymer property prediction benchmarks.",
      "tags": [
        "AI Evaluation Benchmarks"
      ],
      "resources": [
        {
          "url": "https://github.com/wzfeng768/PolyBench",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1021/polymscitech.6c00094",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 71,
      "record": [
        "2026.08",
        "Polymer Science \\& Technology",
        "[PolyBench](https://doi.org/10.1021/polymscitech.6c00094)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/wzfeng768/PolyBench)",
        "42,169 property records, 14,717 repeating units, and 39 tasks; polymer property prediction benchmarks."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolyBench",
          "notes": "42,169条性质记录、14,717种重复单元、39项任务；聚合物性质预测基准。",
          "resourceNote": "",
          "tags": [
            "AI 评估基准"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-3da189613e39",
      "category": 9,
      "date": "2026.04",
      "journal": "CVPR2026",
      "name": "PolyReal",
      "notes": "545 multimodal question–answer pairs across eight subfields; AI evaluation for polymer research workflows.",
      "tags": [
        "AI Evaluation Benchmarks"
      ],
      "resources": [
        {
          "url": "https://polyreal-benchmark.github.io/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://arxiv.org/abs/2604.02934",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 72,
      "record": [
        "2026.04",
        "CVPR2026",
        "[PolyReal](https://arxiv.org/abs/2604.02934)",
        "[Website](https://polyreal-benchmark.github.io/)",
        "545 multimodal question–answer pairs across eight subfields; AI evaluation for polymer research workflows."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolyReal",
          "notes": "545组多模态问答、8个子领域；聚合物科研工作流程的AI评估。",
          "resourceNote": "",
          "tags": [
            "AI 评估基准"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-f14d654dd4b6",
      "category": 9,
      "date": "2025.09",
      "journal": "NeurIPS 2025 AI4Mat Workshop",
      "name": "PolUQBench",
      "notes": "Size not specified; uncertainty quantification and reliability in polymer property prediction.",
      "tags": [
        "AI Evaluation Benchmarks"
      ],
      "resources": [],
      "publications": [
        {
          "url": "https://openreview.net/forum?id=IwK92SHcvQ",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "Not available",
      "sourceOrder": 73,
      "record": [
        "2025.09",
        "NeurIPS 2025 AI4Mat Workshop",
        "[PolUQBench](https://openreview.net/forum?id=IwK92SHcvQ)",
        "Not available",
        "Size not specified; uncertainty quantification and reliability in polymer property prediction."
      ],
      "i18n": {
        "zh-CN": {
          "name": "PolUQBench",
          "notes": "规模未注明；聚合物性质预测的不确定性量化与可靠性评估。",
          "resourceNote": "暂无",
          "tags": [
            "AI 评估基准"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-d39a99dc0c84",
      "category": 9,
      "date": "2025.06",
      "journal": "Chinese Journal of Polymer Science",
      "name": "OpenPoly",
      "notes": "3,985 curated polymer–property records across 26 experimental properties; polymer property prediction benchmarks.",
      "tags": [
        "AI Evaluation Benchmarks"
      ],
      "resources": [
        {
          "url": "https://github.com/WangGroupFDU/Openpoly_benchmark",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://doi.org/10.1007/s10118-025-3402-y",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 74,
      "record": [
        "2025.06",
        "Chinese Journal of Polymer Science",
        "[OpenPoly](https://doi.org/10.1007/s10118-025-3402-y)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/WangGroupFDU/Openpoly_benchmark)",
        "3,985 curated polymer–property records across 26 experimental properties; polymer property prediction benchmarks."
      ],
      "i18n": {
        "zh-CN": {
          "name": "OpenPoly",
          "notes": "3,985条整理后的聚合物–性质记录、26项实验性质；聚合物性质预测基准。",
          "resourceNote": "",
          "tags": [
            "AI 评估基准"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-d4a39537fe42",
      "category": 9,
      "date": "2025.06",
      "journal": "NeurIPS 2025 Competition",
      "name": "Open Polymer Challenge",
      "notes": "Approximately 10,000 polymers and five MD-derived properties; polymer property prediction competition.",
      "tags": [
        "AI Evaluation Benchmarks"
      ],
      "resources": [
        {
          "url": "https://open-polymer-challenge.github.io/",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://arxiv.org/abs/2512.08896",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 75,
      "record": [
        "2025.06",
        "NeurIPS 2025 Competition",
        "[Open Polymer Challenge](https://arxiv.org/abs/2512.08896)",
        "[Website](https://open-polymer-challenge.github.io/)",
        "Approximately 10,000 polymers and five MD-derived properties; polymer property prediction competition."
      ],
      "i18n": {
        "zh-CN": {
          "name": "Open Polymer Challenge",
          "notes": "约1万种聚合物、5项MD计算性质；聚合物性质预测竞赛。",
          "resourceNote": "",
          "tags": [
            "AI 评估基准"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-8a832b285e42",
      "category": 9,
      "date": "2024.06",
      "journal": "NAACL-HLT",
      "name": "POLYIE",
      "notes": "146 annotated full-text papers with four entity types; polymer literature information extraction.",
      "tags": [
        "AI Evaluation Benchmarks"
      ],
      "resources": [
        {
          "url": "https://github.com/jerry3027/PolyIE",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://aclanthology.org/2024.naacl-long.131/",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 76,
      "record": [
        "2024.06",
        "NAACL\\-HLT",
        "[POLYIE](https://aclanthology.org/2024.naacl-long.131/)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/jerry3027/PolyIE)",
        "146 annotated full-text papers with four entity types; polymer literature information extraction."
      ],
      "i18n": {
        "zh-CN": {
          "name": "POLYIE",
          "notes": "146篇标注全文文献、4类实体；聚合物文献信息抽取。",
          "resourceNote": "",
          "tags": [
            "AI 评估基准"
          ],
          "translationPending": false
        }
      }
    },
    {
      "id": "ds-07b0c0c1da66",
      "category": 9,
      "date": "2023.04",
      "journal": "Computational Materials",
      "name": "TransPolymer",
      "notes": "Approximately one million polymers, five million augmented sequences, and 10 downstream properties; polymer language modeling and property prediction.",
      "tags": [
        "AI Evaluation Benchmarks"
      ],
      "resources": [
        {
          "url": "https://github.com/ChangwenXu98/TransPolymer",
          "label": "数据集 / 仓库"
        }
      ],
      "publications": [
        {
          "url": "https://www.nature.com/articles/s41524-023-01016-5",
          "label": "论文 / 资源说明"
        }
      ],
      "resourceNote": "",
      "sourceOrder": 77,
      "record": [
        "2023.04",
        "Computational Materials",
        "[TransPolymer](https://www.nature.com/articles/s41524-023-01016-5)",
        "[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/ChangwenXu98/TransPolymer)",
        "Approximately one million polymers, five million augmented sequences, and 10 downstream properties; polymer language modeling and property prediction."
      ],
      "i18n": {
        "zh-CN": {
          "name": "TransPolymer",
          "notes": "约100万种聚合物、500万条增强序列、10项下游性质；聚合物语言模型与性质预测。",
          "resourceNote": "",
          "tags": [
            "AI 评估基准"
          ],
          "translationPending": false
        }
      }
    }
  ]
};
