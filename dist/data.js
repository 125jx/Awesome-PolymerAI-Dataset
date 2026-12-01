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
          "summary": "Approximately 61,730 records across 28 properties; multi-fidelity polymer property prediction.",
          "metrics": [
            {
              "value": "≈61,730",
              "label": "property observations"
            },
            {
              "value": "28",
              "label": "target properties"
            },
            {
              "value": "4",
              "label": "label-source types"
            }
          ],
          "paper": {
            "background": "Polymer properties come from heterogeneous experiments and calculations with uneven coverage, units and sample sizes. Separate models struggle to share information across sparse targets.",
            "problem": "The study connects automated property generation to graph learning, asking when related tasks and heterogeneous fidelities improve prediction as training data decrease.",
            "method": "ADEPT automates atomistic construction, MD and DFT. Experimental and group-contribution labels join a shared GNN with task-specific heads and fidelity conditioning; single-task and grouped-task settings are compared.",
            "experiments": "Approximately 62,000 values cover 28 targets. Reduced-data comparisons show task-dependent gains; screening roughly 13,000 PoLyInfo and a million PI1M structures produces predictions rather than new measurements."
          },
          "dataset": {
            "scale": "Approximately 61,730 records across 28 properties; multi-fidelity polymer property prediction.",
            "unit": "Polymer–property–source observation; one polymer may contribute multiple targets/fidelities",
            "representation": "Repeat-unit SMILES converted to atom/bond graphs, with EXP/DFT/MD/GC identified by source files",
            "format": "CSV in data/raw, weights/scalers in models and training/prediction scripts",
            "labels": "Twenty-eight thermal, mechanical, transport, electronic, optical and structural targets with incomplete fidelity coverage",
            "tasks": [
              "Multitask regression: test sharing across related targets",
              "Multi-fidelity learning: use computation for experimental targets",
              "Data efficiency: reduce training data under a fixed test protocol"
            ],
            "applications": [
              "Predict Tg, heat capacity or conductivity for multi-target screening.",
              "Identify useful computational supervision and negative transfer.",
              "Compare task grouping and fidelity settings under identical structural splits."
            ],
            "limitations": [
              "Observation counts differ from unique polymers and target coverage.",
              "Group by unique SMILES across fidelities.",
              "Monomer gaps are not bulk band gaps; viscosity/diffusion require temperature checks."
            ],
            "access": "Public repository data; consult data/README.md before choosing target/fidelity CSVs, separately from model weights.",
            "accessDescription": "Public repository data; consult data/README.md before choosing target/fidelity CSVs, separately from model weights.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "smiles",
                "description": "Chemical input, linked across multiple source records"
              },
              {
                "name": "Property value / unit",
                "description": "Target column with units and scale factors documented separately"
              },
              {
                "name": "Fidelity / source",
                "description": "File/directory provenance distinguishes experiments, DFT, MD and group contribution"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d6dd00206d"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/sobinalosious/PolyGraphMT"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/sobinalosious/PolyGraphMT/blob/main/data/README.md"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "Structure input",
            "MD / DFT calculations",
            "Multi-source labels",
            "Joint graph prediction"
          ]
        },
        "zh-CN": {
          "summary": "约61,730条记录、28项性质；多保真度聚合物性质预测。",
          "metrics": [
            {
              "value": "≈61,730",
              "label": "性质观测记录"
            },
            {
              "value": "28",
              "label": "目标性质"
            },
            {
              "value": "4",
              "label": "标签来源类型"
            }
          ],
          "paper": {
            "background": "聚合物的热学、力学、输运和电子性质往往来自不同实验或计算流程，结构覆盖、单位和数据量都不一致。单一高质量目标的样本尤其有限，因此分别训练每项性质既难复用信息，也难高效覆盖大规模候选空间。",
            "problem": "论文研究如何把自动化物性生成与统一图学习连接起来：相关性质之间能否互相帮助，计算与实验等不同保真度来源怎样共同训练，以及模型收益是否会随训练数据量和任务相关性变化。这里的问题不只是训练一个更大的网络，而是如何组织异质标签。",
            "method": "ADEPT 从单体 SMILES 开始构建原子级模型，执行 MD 与 DFT，再与整理的实验测量和基团贡献估算合并。PolyGraphMT 用重复单元分子图进入共享 GNN 编码器，再以任务专属预测头输出性质，并加入保真度信息。作者同时比较单任务、多任务和不同任务分组，避免把所有目标无差别混合。",
            "experiments": "研究数据约 61,730 条、28 项性质；论文将总量概述为约 62,000。实验比较随训练数据减少时的预测表现，发现多任务收益取决于任务关联，数据充分时未必显著优于单任务。作者进一步对约 13,000 个 PoLyInfo 结构及百万 PI1M 候选做预测，这些筛选结果不能当作额外实验验证标签。"
          },
          "dataset": {
            "scale": "约61,730条记录、28项性质；多保真度聚合物性质预测。",
            "unit": "聚合物—性质—来源观测；同一聚合物可贡献多项性质和多个保真度",
            "representation": "重复单元 SMILES 转换为原子和化学键图；来源文件标识 EXP、DFT、MD 或 GC",
            "format": "data/raw 的 CSV、models 中的权重 / scaler 及训练和预测脚本",
            "labels": "28 项性质覆盖热学、力学、输运、电子、光学和结构；不同性质并非都有四种来源",
            "tasks": [
              "多任务性质回归：比较共享表示对相关目标的帮助",
              "多保真度学习：利用计算数据辅助实验目标",
              "数据效率研究：固定测试集并逐步减少训练样本"
            ],
            "applications": [
              "预测材料的 Tg、比热或热导等目标，再按多项性能条件筛选候选。",
              "建立来源感知的模型，研究哪些计算标签能帮助实验目标以及何时会产生负迁移。",
              "以相同结构划分比较单任务、任务分组和保真度设置，复核结论是否稳健。"
            ],
            "limitations": [
              "61,730 是性质观测数，不是唯一聚合物数；各目标的标签稀疏程度不同。",
              "按唯一 SMILES 分组划分，防止同结构的实验 / 计算标签跨训练测试泄漏。",
              "数据字典中 DFT 单体 HOMO–LUMO 能隙不等于体相带隙；黏度和扩散等标签还需核对模拟温度。"
            ],
            "access": "公开仓库数据；先阅读 data/README.md，再按目标与来源选择 CSV，模型权重与数据表分开",
            "accessDescription": "公开仓库数据；先阅读 data/README.md，再按目标与来源选择 CSV，模型权重与数据表分开。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "smiles",
                "description": "进入图构建的化学结构；同结构的多来源记录应关联"
              },
              {
                "name": "性质值 / 单位",
                "description": "CSV 中对应目标列；单位和缩放因子见 data/README.md"
              },
              {
                "name": "保真度 / 来源",
                "description": "由文件或目录区分实验、DFT、MD 与基团贡献估算"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d6dd00206d"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/sobinalosious/PolyGraphMT"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/sobinalosious/PolyGraphMT/blob/main/data/README.md"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "结构输入",
            "MD / DFT 计算",
            "多来源标签整合",
            "图模型联合预测"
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
      },
      "detail": {
        "en": {
          "summary": "100,000+ polymers, 20 system classes, and 62 computed properties; MD-based polymer property data.",
          "metrics": [
            {
              "value": "100,000+ polymers, 20 system classes, and 62 computed properties",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Polymer synthesis and measurement are expensive, while composition and architecture produce an enormous, sparsely labeled design space.",
            "problem": "Can large automated simulation datasets improve real-world predictions when experimental labels are scarce?",
            "method": "RadonPy produces structures, simulation metadata and physical properties; pretrained models are subsequently fine-tuned on experimental tasks.",
            "experiments": "Dataset-size experiments report power-law improvements in simulation-to-real generalization; individual simulated records are not all experimentally validated."
          },
          "dataset": {
            "scale": "100,000+ polymers, 20 system classes, and 62 computed properties; MD-based polymer property data.",
            "unit": "Polymer or simulated system, with multiple properties per system",
            "representation": "Polymer SMILES, chemical class and MD-system descriptors",
            "format": "CSV property tables and class-specific archives of MD snapshot JSON",
            "labels": "Primarily simulated labels with structural and simulation metadata",
            "tasks": [
              "Multi-property prediction",
              "Simulation-to-real transfer"
            ],
            "applications": [
              "Pretrain representations before fine-tuning on scarce experimental labels.",
              "Compare chemical-family coverage and transfer gains in scaling experiments."
            ],
            "limitations": [
              "Subdatasets have different columns and incomplete property coverage.",
              "Group snapshots and property rows by material; simulated values are not experimental measurements."
            ],
            "access": "Public release; property tables and large snapshots can be downloaded separately.",
            "accessDescription": "Public release; property tables and large snapshots can be downloaded separately.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure / family",
                "description": "Connect SMILES to system class"
              },
              {
                "name": "Properties / conditions",
                "description": "Values, units and simulation conditions"
              },
              {
                "name": "Snapshots",
                "description": "Atomistic configuration information"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://arxiv.org/abs/2511.11626"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://huggingface.co/datasets/yhayashi1986/PolyOmics"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/RadonPy/RadonPy"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "Polymer systems",
            "Automated MD",
            "Property pretraining",
            "Experimental fine-tuning"
          ]
        },
        "zh-CN": {
          "summary": "10万余种聚合物、20类体系、62项计算性质；分子动力学聚合物性质数据。",
          "metrics": [
            {
              "value": "10万余种聚合物、20类体系、62项计算性质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "大规模实验合成和物性测量成本高，聚合物的组成、架构与形态又使化学空间远大于常见小分子数据集，监督学习长期受限于标签稀缺。",
            "problem": "核心问题是能否用自动化模拟构建规模足够大的多性质数据基础，并将模拟中学到的结构信息迁移到只有少量实验标签的现实任务。",
            "method": "研究依托 RadonPy 自动执行全原子分子动力学，在统一工作流下汇总聚合物结构、计算条件和多种物性；再通过预训练与实验微调检验 simulation-to-real 迁移。",
            "experiments": "论文比较不同预训练数据规模下的实验性质预测，报告迁移模型的泛化能力随数据库规模增长呈幂律改善；这属于计算到实验的迁移验证，不是每条模拟记录都经实验确认。"
          },
          "dataset": {
            "scale": "10万余种聚合物、20类体系、62项计算性质；分子动力学聚合物性质数据。",
            "unit": "聚合物 / 模拟体系；一个体系可含多项性质",
            "representation": "聚合物 SMILES、化学类别和 MD 体系描述",
            "format": "CSV 性质表；按聚合物类别打包的 MD 快照 JSON 压缩包",
            "labels": "主要为 MD 计算标签，同时保留结构与模拟元数据",
            "tasks": [
              "多性质预测",
              "模拟到实验迁移"
            ],
            "applications": [
              "在实验标签不足时预训练结构表示，再用目标实验集微调。",
              "比较不同化学家族的覆盖范围与迁移收益，设计规模扩展实验。"
            ],
            "limitations": [
              "不同子集的列不完全一致，不能假定所有材料都拥有全部性质。",
              "同一材料的模拟快照应与其性质记录一起分组划分，避免结构泄漏；模拟值不等同实验测量。"
            ],
            "access": "公开发布，性质表与大体积快照可分别下载；网页预览失败不代表文件失效",
            "accessDescription": "公开发布，性质表与大体积快照可分别下载；网页预览失败不代表文件失效。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构 / 家族",
                "description": "匹配 SMILES 与体系类别"
              },
              {
                "name": "性质与条件",
                "description": "性质值、单位和模拟设置"
              },
              {
                "name": "快照",
                "description": "用于恢复原子级体系的结构信息"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://arxiv.org/abs/2511.11626"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://huggingface.co/datasets/yhayashi1986/PolyOmics"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/RadonPy/RadonPy"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "聚合物体系",
            "自动化 MD",
            "性质库预训练",
            "实验微调验证"
          ]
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
      },
      "detail": {
        "en": {
          "summary": "8,992 source records, yielding 7,367 unique PSMILES–Tg pairs; polymer glass transition temperatures.",
          "metrics": [
            {
              "value": "8,992 source records, yielding 7,367 unique PSMILES–Tg pairs",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Inconsistent curation, representations and splits obstruct reproducible polymer property prediction.",
            "problem": "The work asks whether a unified workflow and hierarchical structural features improve generalization.",
            "method": "PolyMetriX curates Tg records, standardizes PSMILES and constructs polymer-, backbone- and sidechain-level features with polymer-specific splits.",
            "experiments": "Tg modeling compares representations and evaluation splits; 8,992 source rows and 7,367 curated pairs are different counting units."
          },
          "dataset": {
            "scale": "8,992 source records, yielding 7,367 unique PSMILES–Tg pairs; polymer glass transition temperatures.",
            "unit": "Unique PSMILES–Tg pair, with source-level records",
            "representation": "PSMILES and hierarchical structural features",
            "format": "Public CSV and Python loading / featurization tools",
            "labels": "Literature Tg with reliability and dispersion information",
            "tasks": [
              "Tg regression",
              "Structural extrapolation and feature ablations"
            ],
            "applications": [
              "Measure backbone and sidechain contributions to Tg prediction.",
              "Use consistent curation and splits beyond random-split evaluation."
            ],
            "limitations": [
              "Tg depends on measurement and material state; structures can have multiple observations.",
              "Keep repeated observations of the same structure in one split."
            ],
            "access": "Public Zenodo dataset with separate website documentation.",
            "accessDescription": "Public Zenodo dataset with separate website documentation.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "PSMILES",
                "description": "Structure identity for deduplication"
              },
              {
                "name": "Tg",
                "description": "Temperature with source and uncertainty context"
              },
              {
                "name": "Hierarchical features",
                "description": "Full-structure, backbone and sidechain descriptors"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41524-025-01823-y"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://lamalab-org.github.io/PolyMetriX/datasets/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/14980914"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/lamalab-org/PolyMetriX"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "Literature Tg",
            "Curation / deduplication",
            "Hierarchical features",
            "Structural transfer test"
          ]
        },
        "zh-CN": {
          "summary": "8,992条来源记录、清洗后7,367组唯一PSMILES–Tg配对；聚合物玻璃化转变温度。",
          "metrics": [
            {
              "value": "8,992条来源记录、清洗后7,367组唯一PSMILES–Tg配对",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物性质预测的难点不仅在模型，还在于数据清洗、结构表示与划分方式不统一；简单随机划分往往不能反映对新骨架的外推能力。",
            "problem": "研究希望提供从获得数据到特征构造和模型评估的统一工具，并检验主链、侧链与完整重复单元的分层表示是否有助于泛化。",
            "method": "PolyMetriX 整理 Tg 来源记录，规范化 PSMILES，处理同结构的重复测量与来源信息，并在完整聚合物、主链和侧链层级构造特征，配合聚合物专属的数据划分。",
            "experiments": "论文围绕清洗后的 Tg 数据比较表示和划分策略，重点是可复现性与结构外推。目录中的 8,992 是来源记录，7,367 是唯一结构—Tg 配对，两者不能相加作为样本量。"
          },
          "dataset": {
            "scale": "8,992条来源记录、清洗后7,367组唯一PSMILES–Tg配对；聚合物玻璃化转变温度。",
            "unit": "唯一 PSMILES—Tg 配对；另有来源级记录",
            "representation": "PSMILES 及主链、侧链、完整结构的分层特征",
            "format": "公开 CSV 与 Python 数据读取、特征化工具",
            "labels": "文献整理的玻璃化转变温度及可靠性、离散程度信息",
            "tasks": [
              "Tg 回归",
              "结构外推与特征消融"
            ],
            "applications": [
              "比较主链与侧链信息对 Tg 预测的贡献。",
              "以相同清洗规则和划分复现实验，避免只报告随机划分成绩。"
            ],
            "limitations": [
              "聚合物实验 Tg 受测试与材料状态影响，同一结构可能有多个测量。",
              "保留来源与重复测量关系，不要把同一结构的不同记录分散到训练和测试中。"
            ],
            "access": "公开数据发布于 Zenodo；网站另提供数据与工具文档",
            "accessDescription": "公开数据发布于 Zenodo；网站另提供数据与工具文档。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "PSMILES",
                "description": "结构标识与去重依据"
              },
              {
                "name": "Tg",
                "description": "温度值及来源、范围或离散信息"
              },
              {
                "name": "分层特征",
                "description": "完整结构、主链与侧链描述"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41524-025-01823-y"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://lamalab-org.github.io/PolyMetriX/datasets/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/14980914"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/lamalab-org/PolyMetriX"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "文献 Tg",
            "结构清洗去重",
            "分层结构特征",
            "结构外推测试"
          ]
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
      },
      "detail": {
        "en": {
          "summary": "Approximately 12 million repeating units and 25 computed properties; monomer-level polymer chemical and physical properties.",
          "metrics": [
            {
              "value": "Approximately 12 million repeating units and 25 computed properties",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Computing bulk properties for millions of polymers is costly; monomer properties offer useful screening proxies.",
            "problem": "How can limited quantum calculations support multi-property prediction and uncertainty-aware screening over a synthesizable space?",
            "method": "Active learning combines quantum labels, molecular graph models and uncertainty-guided sampling before predicting the wider OMG library.",
            "experiments": "Property-correlation and prediction analyses identify limitations for geometry-sensitive targets such as dipole moment and eccentricity."
          },
          "dataset": {
            "scale": "Approximately 12 million repeating units and 25 computed properties; monomer-level polymer chemical and physical properties.",
            "unit": "Repeat unit or capped monomer; calculated conformers and ML predictions are separate levels",
            "representation": "OMG structures, capped-monomer SMILES and calculated conformers",
            "format": "CSV, calculation geometries and model checkpoints in multiple archives",
            "labels": "Quantum reference values and uncertainty-tagged ML predictions",
            "tasks": [
              "Monomer-level multi-property regression",
              "Active learning and multi-objective screening"
            ],
            "applications": [
              "Screen with proxy properties before higher-level validation.",
              "Compare acquisition strategies and target-specific uncertainty."
            ],
            "limitations": [
              "The entire 12-million library was not calculated with DFT.",
              "Monomer proxies are not bulk polymer properties; retain calculation/prediction provenance."
            ],
            "access": "Zenodo provides public model, geometry and property archives.",
            "accessDescription": "Zenodo provides public model, geometry and property archives.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Repeat unit / route",
                "description": "Connect structures to reaction provenance"
              },
              {
                "name": "Properties / uncertainty",
                "description": "Reference or predicted values and uncertainty"
              },
              {
                "name": "Conformers / method",
                "description": "Geometry, calculation settings and acquisition batch"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d4sc08617a"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/13863778"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/TheJacksonLab/OMG_PhysicalProperties"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "约1,200万种重复单元、25项计算性质；聚合物单体级化学与物理性质。",
          "metrics": [
            {
              "value": "约1,200万种重复单元、25项计算性质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "直接计算数千万种聚合物的体相性质成本很高，而单体和重复单元的电子、形状与溶剂化性质可为材料筛选提供较便宜的代理信息。",
            "problem": "问题是如何在具有合成路线约束的巨大化学空间中，用有限量子化学计算学习多种性质，并处理多目标筛选和预测不确定性。",
            "method": "研究在 OMG 重复单元上开展主动学习，使用量子化学标签训练分子图模型，以预测不确定性引导下一轮采样，并向近 1,200 万个候选扩展性质预测。",
            "experiments": "论文分析多种单体性质之间的相关性及模型表现。作者指出依赖三维构象的偶极矩、偏心率等性质对二维图模型更困难，因此不能把全部预测看作同等可靠的精确标签。"
          },
          "dataset": {
            "scale": "约1,200万种重复单元、25项计算性质；聚合物单体级化学与物理性质。",
            "unit": "重复单元 / 封端单体；计算构象与 ML 预测属于不同层级",
            "representation": "OMG 结构、封端单体 SMILES 与部分三维构象",
            "format": "CSV、计算几何与模型权重；完整归档分为多个压缩包",
            "labels": "量子化学参考值与带不确定性的机器学习预测",
            "tasks": [
              "单体级多性质回归",
              "主动学习与多目标筛选"
            ],
            "applications": [
              "用低成本代理性质预筛候选，再对少量结构进行更高精度验证。",
              "比较主动学习采样策略与不同性质的预测不确定性。"
            ],
            "limitations": [
              "1,200 万候选不是全部经过 DFT；多数为模型推断值。",
              "单体代理性质不能直接当作聚合物体相性质；须区分计算与预测分区。"
            ],
            "access": "Zenodo 公开发布模型、几何与性质文件；按需要选择分卷下载",
            "accessDescription": "Zenodo 公开发布模型、几何与性质文件；按需要选择分卷下载。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "重复单元 / 路线",
                "description": "连接 OMG 结构与反应来源"
              },
              {
                "name": "性质与不确定性",
                "description": "计算参考值或模型估计及其可信度"
              },
              {
                "name": "构象与计算方法",
                "description": "几何、计算设置和采样批次"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d4sc08617a"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/13863778"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/TheJacksonLab/OMG_PhysicalProperties"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Over one million records for 106,000+ polymers and 24 properties; literature-derived polymer property data.",
          "metrics": [
            {
              "value": "Over one million records for 106,000+ polymers and 24 properties",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Polymer measurements in prose are difficult to convert into structured, condition-aware training data.",
            "problem": "The paper compares domain NER and language models for extracting polymer–property relations and their costs.",
            "method": "The workflow filters relevant paragraphs, compares MaterialsBERT and LLM extraction, and post-processes results for Polymer Scholar.",
            "experiments": "Evaluation concerns extraction quality and cost; mined records can retain ambiguity, missing context and duplicates."
          },
          "dataset": {
            "scale": "Over one million records for 106,000+ polymers and 24 properties; literature-derived polymer property data.",
            "unit": "Literature-extracted polymer–property fact, not a unique measured specimen",
            "representation": "Material entities with properties, values and contextual relations",
            "format": "The listed Hugging Face resource contains model weights; extracted results have separate interfaces",
            "labels": "Automatically extracted facts, distinct from human gold annotations",
            "tasks": [
              "Materials named-entity recognition",
              "Property relation extraction and cleaning"
            ],
            "applications": [
              "Build literature extraction with human review.",
              "Evaluate numerical, unit, condition and cross-sentence extraction."
            ],
            "limitations": [
              "Downloading MaterialsBERT weights does not download the property database.",
              "Model availability does not authorize redistribution of article text."
            ],
            "access": "Model weights are accessible; the model URL is not a full extracted-data download.",
            "accessDescription": "Model weights are accessible; the model URL is not a full extracted-data download.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Material entity",
                "description": "Mention and surrounding context"
              },
              {
                "name": "Property fact",
                "description": "Property, value, unit and condition relation"
              },
              {
                "name": "Provenance",
                "description": "Traceable article and paragraph location"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s43246-024-00708-9"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://huggingface.co/pranav-s/MaterialsBERT"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/Ramprasad-Group/PromptDataExtraction"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://polymerscholar.org/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "超过100万条记录、10.6万种聚合物、24项性质；文献挖掘的聚合物性质数据。",
          "metrics": [
            {
              "value": "超过100万条记录、10.6万种聚合物、24项性质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物实验知识大量存在于论文自然语言中，名称、性质、数值和测试条件往往跨句分布，难以直接形成机器学习表格。",
            "problem": "该论文研究材料领域的命名实体识别模型和大语言模型如何从全文抽取聚合物—性质关系，并比较抽取质量与调用成本。",
            "method": "工作把 MaterialsBERT 的实体识别与 GPT、LLaMA 的关系抽取流程进行比较，先过滤相关段落，再抽取与后处理，结果汇入 Polymer Scholar。",
            "experiments": "实验评价的是文献事实抽取质量和成本，并非直接测量新材料。目录中的百万级记录来自文本挖掘，可能包含名称歧义、条件缺失和同一测量的重复表述。"
          },
          "dataset": {
            "scale": "超过100万条记录、10.6万种聚合物、24项性质；文献挖掘的聚合物性质数据。",
            "unit": "从文献抽取的聚合物—性质事实，而非独立实测样品",
            "representation": "材料名称 / 文本实体及其性质、数值和上下文关系",
            "format": "当前 Hugging Face 地址为模型权重；抽取结果与数据库流程另有入口",
            "labels": "模型从论文识别出的性质记录，需与人工金标准区别",
            "tasks": [
              "材料命名实体识别",
              "性质关系抽取与数据清洗"
            ],
            "applications": [
              "构建人工复核辅助的文献抽取流水线。",
              "评估模型对数值单位、条件和跨句关系的识别能力。"
            ],
            "limitations": [
              "下载 MaterialsBERT 权重不会同时得到百万条性质表。",
              "论文原文与抽取记录的许可可能不同，不能据模型开放推断全文可再分发。"
            ],
            "access": "模型权重可访问；完整抽取数据不能由该模型地址直接取得",
            "accessDescription": "模型权重可访问；完整抽取数据不能由该模型地址直接取得。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "材料实体",
                "description": "论文中的名称及其上下文"
              },
              {
                "name": "性质事实",
                "description": "性质、数值、单位和条件的关联"
              },
              {
                "name": "来源",
                "description": "文章和段落的可追溯定位"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s43246-024-00708-9"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://huggingface.co/pranav-s/MaterialsBERT"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/Ramprasad-Group/PromptDataExtraction"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://polymerscholar.org/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "91 bio-based ABA triblock copolymers; thermal and mechanical properties of thermoplastic elastomers.",
          "metrics": [
            {
              "value": "91 bio-based ABA triblock copolymers",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Thermoplastic elastomer properties depend on block chemistry, length, sequence and stereochemistry.",
            "problem": "Can small-data models predict properties while exposing relevant structural motifs?",
            "method": "PolyAGM converts full copolymer graphs into motif-based kernel fingerprints for probabilistic property modeling.",
            "experiments": "Thermal and mechanical predictions are tested on 91 bio-derived ABA copolymers with motif interpretation and fingerprint comparisons."
          },
          "dataset": {
            "scale": "91 bio-based ABA triblock copolymers; thermal and mechanical properties of thermoplastic elastomers.",
            "unit": "Experimental copolymer with specified block composition",
            "representation": "Molecular graphs encoding blocks, chain length and stereochemistry",
            "format": "Excel tables and graph/model analysis notebooks",
            "labels": "Experimental thermal and mechanical properties",
            "tasks": [
              "Small-data structure–property regression",
              "Structural motif interpretation"
            ],
            "applications": [
              "Study block-length and motif effects in elastomers.",
              "Compare kernels, fingerprints and probabilistic regression under identical splits."
            ],
            "limitations": [
              "A 91-material dataset cannot establish broad chemical-family extrapolation.",
              "Retain block ratio, chain length and measurement context."
            ],
            "access": "The author repository provides database.xlsx and analysis artifacts.",
            "accessDescription": "The author repository provides database.xlsx and analysis artifacts.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Block structure",
                "description": "ABA architecture and block chemistry"
              },
              {
                "name": "Length / composition",
                "description": "Material context needed for graph construction"
              },
              {
                "name": "Properties",
                "description": "Thermal and mechanical targets with provenance"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1002/anie.202411097"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/davidkmarzagao/polyAGM"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "91种生物基ABA三嵌段共聚物；热塑性弹性体的热学与力学性质。",
          "metrics": [
            {
              "value": "91种生物基ABA三嵌段共聚物",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "热塑性弹性体的热学与力学响应同时依赖嵌段化学、长度、序列和立体结构；只用单个重复单元描述符会遗漏这些差异。",
            "problem": "问题是如何在只有数十种实验材料时预测性能，并找出与性质相关的结构片段，而不是只得到不可解释的分数。",
            "method": "PolyAGM 将整个嵌段共聚物编码成图，用自动生成的结构 motif 和图核构建指纹，再与概率回归结合；比较对象包括 Morgan 类指纹。",
            "experiments": "论文在 91 种生物基 ABA 嵌段共聚物上对照热学和力学测量，并分析关键 motif。实验支持该特定材料族的预测，不等于验证了任意共聚物架构。"
          },
          "dataset": {
            "scale": "91种生物基ABA三嵌段共聚物；热塑性弹性体的热学与力学性质。",
            "unit": "具有明确嵌段组成的实验共聚物",
            "representation": "显式反映嵌段、链长及立体信息的分子图",
            "format": "Excel 数据表、图构造与模型分析 notebooks",
            "labels": "实验热学与力学性质",
            "tasks": [
              "小样本结构—性质回归",
              "结构片段解释"
            ],
            "applications": [
              "研究嵌段长度与化学片段对弹性体性质的影响。",
              "在同一数据划分下比较图核、传统指纹与概率回归。"
            ],
            "limitations": [
              "91 种样品覆盖有限，随机留出成绩不能代表新化学家族外推。",
              "需要保持共聚物配比、链长和测试条件，避免将其简化成纯重复单元任务。"
            ],
            "access": "作者 GitHub 仓库提供 database.xlsx 等数据与分析文件",
            "accessDescription": "作者 GitHub 仓库提供 database.xlsx 等数据与分析文件。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "嵌段结构",
                "description": "ABA 架构及各嵌段化学信息"
              },
              {
                "name": "链长与组成",
                "description": "构成图表示所需的材料信息"
              },
              {
                "name": "性质",
                "description": "热学、力学目标与实验来源"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1002/anie.202411097"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/davidkmarzagao/polyAGM"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Size varies by subdataset; virtual structures and experimental, simulated, and predicted polymer properties.",
          "metrics": [
            {
              "value": "Size varies by subdataset",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Fragmented polymer releases use inconsistent representations, label sources and versions.",
            "problem": "polyVERSE organizes virtual structures and heterogeneous property datasets in one modeling-oriented collection.",
            "method": "Virtual-Polymers holds generated structures; Other groups property CSVs from experiments, simulations and ML.",
            "experiments": "The 2024 Zenodo record is a versioned collection rather than one unified benchmark; validation is subdataset-specific."
          },
          "dataset": {
            "scale": "Size varies by subdataset; virtual structures and experimental, simulated, and predicted polymer properties.",
            "unit": "Subdataset-specific structures, observations or predictions",
            "representation": "Subdataset SMILES with structural and provenance information",
            "format": "Directory-organized CSV and versioned repository ZIP",
            "labels": "Mixed experimental, simulated and predicted labels",
            "tasks": [
              "Cross-property modeling and integration",
              "Virtual candidate screening"
            ],
            "applications": [
              "Train on consistent subsets before cross-source transfer.",
              "Record versioned manifests for reproducible training."
            ],
            "limitations": [
              "Adding row counts does not yield a unique-polymer count.",
              "The 2024 archive may differ from the evolving GitHub branch."
            ],
            "access": "Zenodo supplies the public fixed release; GitHub tracks later updates.",
            "accessDescription": "Zenodo supplies the public fixed release; GitHub tracks later updates.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure",
                "description": "Polymer representation in each subset"
              },
              {
                "name": "Target / source",
                "description": "Value and experimental/simulation/prediction provenance"
              },
              {
                "name": "Version",
                "description": "Subset path, paper and release version"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://zenodo.org/records/13352644"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/Ramprasad-Group/polyVERSE"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "规模因子数据集而异；虚拟聚合物结构及实验、模拟与预测性质。",
          "metrics": [
            {
              "value": "规模因子数据集而异",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物数据常按单篇论文零散发布，结构表示、标签来源和版本各不相同，跨数据集训练很容易混淆实验值与预测值。",
            "problem": "polyVERSE 的目标是提供便于建模的集中入口，把虚拟结构与不同来源的性质数据组织在同一资源集合中。",
            "method": "发布版按 Virtual-Polymers 与 Other 分区；前者保存虚拟合成结构，后者按性质或研究整理 CSV，来源包括实验、物理模拟与机器学习。",
            "experiments": "这是持续维护的资源集合，2024 Zenodo 记录是固定版本归档，不对应一套统一实验或单一模型排行榜。应分别查看各子数据集对应论文的验证设计。"
          },
          "dataset": {
            "scale": "规模因子数据集而异；虚拟聚合物结构及实验、模拟与预测性质。",
            "unit": "随子数据集变化：结构、性质观测或预测记录",
            "representation": "各子库的聚合物 SMILES 与配套结构 / 来源信息",
            "format": "分目录 CSV 与版本化仓库 ZIP",
            "labels": "实验、模拟与 ML 预测并存，须保留来源区分",
            "tasks": [
              "跨性质建模与数据整合",
              "虚拟候选筛选"
            ],
            "applications": [
              "选取来源一致的子库建立性质模型，再评估跨来源迁移。",
              "追溯模型训练数据的版本，构建可复现的数据清单。"
            ],
            "limitations": [
              "不能把文件行数直接相加当作独立聚合物总数。",
              "2024 归档与后续 GitHub 主分支内容可能不同，需固定版本。"
            ],
            "access": "Zenodo 提供公开固定版本；GitHub 用于查看后续更新",
            "accessDescription": "Zenodo 提供公开固定版本；GitHub 用于查看后续更新。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构",
                "description": "各子库中的聚合物表示"
              },
              {
                "name": "目标与来源",
                "description": "数值及实验、模拟或预测标记"
              },
              {
                "name": "版本",
                "description": "子库目录、论文与发布版本"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://zenodo.org/records/13352644"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/Ramprasad-Group/polyVERSE"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Over 500,000 records; polymer structures, processing, and physical properties.",
          "metrics": [
            {
              "value": "Over 500,000 records",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Experimental polymer properties depend on processing, formulation, molecular weight and measurement conditions.",
            "problem": "The 2024 paper explains PoLyInfo coverage and its traceable organization of materials, specimens and measurements.",
            "method": "Literature curation links polymer identities, specimens, preparation conditions, measured properties and source references.",
            "experiments": "The paper describes roughly half a million points; public searchable counts and the maintained collection are not identical."
          },
          "dataset": {
            "scale": "Over 500,000 records; polymer structures, processing, and physical properties.",
            "unit": "Separate material, specimen and property-point counts",
            "representation": "Structures, standardized names, composition and specimen metadata",
            "format": "Web queries and a separate paid dataset service, not an anonymous full CSV",
            "labels": "Literature-curated experimental properties and conditions",
            "tasks": [
              "Experimental property retrieval and provenance checks",
              "Condition-aware structure–property studies"
            ],
            "applications": [
              "Trace measurements for a material and compare experimental conditions.",
              "Study condition-aware prediction after obtaining permitted access."
            ],
            "limitations": [
              "Registration does not authorize bulk acquisition; scraping and mass downloading are prohibited.",
              "The 2011 PolyInfo entry describes the same evolving database."
            ],
            "access": "Restricted access: DICE/MatNavi registration and application; bulk data need separate authorization.",
            "accessDescription": "Restricted access: DICE/MatNavi registration and application; bulk data need separate authorization.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Polymer / specimen",
                "description": "Separate chemical identity from measured specimen"
              },
              {
                "name": "Property / conditions",
                "description": "Value, unit and experimental context"
              },
              {
                "name": "Reference / preparation",
                "description": "Trace synthesis, processing and references"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1080/27660400.2024.2354649"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://polymer.nims.go.jp/en/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://polymer.nims.go.jp/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "超过50万条记录；聚合物结构、加工与物理性质。",
          "metrics": [
            {
              "value": "超过50万条记录",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "实验聚合物性质不仅由化学结构决定，还受分子量、加工、配方和测试条件影响，简单的结构—数值表容易丢失这些上下文。",
            "problem": "2024 年论文系统介绍 NIMS PoLyInfo 如何在文献规模上组织可追溯的材料、样品与性质记录，并解释其数据覆盖范围。",
            "method": "数据库从论文中整理聚合物名称、结构、聚合方法、加工和测量条件，将材料实体与具体样品、性质点和参考文献关联，支持多条件检索。",
            "experiments": "论文以约五十万数据点描述当时的资源覆盖；官网公开可检索数量与全部维护数据不是同一口径。这是数据库资源论文，不能解读成统一的机器学习测试集。"
          },
          "dataset": {
            "scale": "超过50万条记录；聚合物结构、加工与物理性质。",
            "unit": "材料、样品与性质点分层计数",
            "representation": "聚合物结构、标准名称、材料组成与样品描述",
            "format": "网页查询；另有付费数据集服务，不是匿名整库 CSV",
            "labels": "从原始文献整理的实验性质及测量条件",
            "tasks": [
              "实验性质检索与来源核验",
              "条件感知的结构—性质研究"
            ],
            "applications": [
              "查找目标材料的原始测量依据，核对不同实验条件。",
              "申请合规数据访问后，研究条件感知的性质预测。"
            ],
            "limitations": [
              "注册与使用申请不等于获得批量下载授权；官方禁止爬取和大量取得数据。",
              "与目录中的 2011 PolyInfo 是同一资源的不同时期论文，去重应只计一个数据库。"
            ],
            "access": "限制访问：需 DICE / MatNavi 注册及申请，批量取得数据另需授权",
            "accessDescription": "限制访问：需 DICE / MatNavi 注册及申请，批量取得数据另需授权。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "聚合物 / 样品",
                "description": "区分化学材料与具体测量样品"
              },
              {
                "name": "性质与条件",
                "description": "数值、单位及实验上下文"
              },
              {
                "name": "文献与制备",
                "description": "追溯聚合、加工和原始出处"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1080/27660400.2024.2354649"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://polymer.nims.go.jp/en/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://polymer.nims.go.jp/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "1,791 experimental polymers and approximately 1.4 million candidates; eight polymer properties and sustainable materials design.",
          "metrics": [
            {
              "value": "1,791 experimental polymers and approximately 1.4 million candidates",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Renewable polymers must satisfy multiple performance requirements across a large candidate space.",
            "problem": "PolyID connects limited experimental-property learning with the generation of biobased candidates.",
            "method": "Message-passing networks learn structures; polymer-building and enumeration workflows support multi-target candidate screening and domain checks.",
            "experiments": "Models trained on 1,791 experimental polymers screen roughly 1.4 million candidates; predicted candidates are not all measured."
          },
          "dataset": {
            "scale": "1,791 experimental polymers and approximately 1.4 million candidates; eight polymer properties and sustainable materials design.",
            "unit": "Experimental polymers and generated candidates counted separately",
            "representation": "Polymer structures / SMILES and graph representations",
            "format": "Repository data, training/prediction notebooks and Python modules",
            "labels": "Eight experimental property targets, plus screening predictions",
            "tasks": [
              "Multi-property regression",
              "Sustainable candidate screening and domain analysis"
            ],
            "applications": [
              "Prioritize renewable-monomer candidates for synthesis.",
              "Evaluate extrapolation to new monomer combinations."
            ],
            "limitations": [
              "Do not treat the predicted candidate library as an independent experimental test set.",
              "Consider synthetic constraints and prediction domain together."
            ],
            "access": "Public author repository, now under the NatLabRockies organization.",
            "accessDescription": "Public author repository, now under the NatLabRockies organization.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure / monomer",
                "description": "Candidate origin and polymer-building information"
              },
              {
                "name": "Experimental property",
                "description": "Training target and validity"
              },
              {
                "name": "Prediction / domain",
                "description": "Candidate estimates and extrapolation context"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.macromol.3c00994"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/NatLabRockies/polyID"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "1,791种实验聚合物及约140万种候选结构；8项性质与可持续材料设计。",
          "metrics": [
            {
              "value": "1,791种实验聚合物及约140万种候选结构",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "可再生单体构建的聚合物能否替代既有材料，需要同时满足热学、力学和加工相关指标；逐个候选合成测量难以覆盖巨大组合空间。",
            "problem": "PolyID 研究如何从有限的文献实验数据学习性质，并把预测与可合成的生物基候选生成结合起来。",
            "method": "方法使用消息传递图神经网络学习聚合物结构表示，结合聚合物构造与候选枚举流程，对多个目标建立预测模型，并检查预测适用域。",
            "experiments": "论文基于 1,791 种实验聚合物训练并筛选约 140 万候选。候选空间的预测数量不等于实验确认数量；仓库提供训练、预测及适用域示例以便复现。"
          },
          "dataset": {
            "scale": "1,791种实验聚合物及约140万种候选结构；8项性质与可持续材料设计。",
            "unit": "实验聚合物与生成候选分别统计",
            "representation": "聚合物结构 / SMILES 与图表示",
            "format": "仓库 data、训练预测 notebooks 与 Python 模块",
            "labels": "八类实验性质；筛选阶段另产生模型预测",
            "tasks": [
              "多性质回归",
              "可持续材料候选筛选与适用域分析"
            ],
            "applications": [
              "从可再生单体候选中筛出值得合成和验证的材料。",
              "研究模型对新单体组合的外推与适用域。"
            ],
            "limitations": [
              "实验数据与百万候选库要分开使用，不能把预测库当独立测试集。",
              "接近训练域的预测通常更可信；应同时考虑合成约束与模型适用域。"
            ],
            "access": "公开作者仓库；仓库已迁移到 NatLabRockies 组织下",
            "accessDescription": "公开作者仓库；仓库已迁移到 NatLabRockies 组织下。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构 / 单体",
                "description": "候选来源及聚合物构造信息"
              },
              {
                "name": "实验性质",
                "description": "训练标签及其有效性"
              },
              {
                "name": "预测与适用域",
                "description": "候选性能估计和外推风险"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.macromol.3c00994"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/NatLabRockies/polyID"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Size not specified; standardized composition, processing, microstructure, and property data for polymer nanocomposites.",
          "metrics": [
            {
              "value": "Size not specified",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Nanocomposite behavior depends on matrix, filler, interface, dispersion and processing.",
            "problem": "NanoMine schema addresses extensible, validated data representation rather than a fixed supervised-learning matrix.",
            "method": "A structured schema and spreadsheet input forms align composition, processing, characterization and properties across studies.",
            "experiments": "Validation concerns expressiveness and extensibility; the linked repository supplies schemas and forms, not the full NanoMine corpus."
          },
          "dataset": {
            "scale": "Size not specified; standardized composition, processing, microstructure, and property data for polymer nanocomposites.",
            "unit": "Materials and experimental entities defined by a schema; no fixed sample count",
            "representation": "Hierarchical matrix, filler, composition, processing and property model",
            "format": "Schema files and XLS/XLSX input forms",
            "labels": "Definitions of recordable experimental information, not a populated label dataset",
            "tasks": [
              "Nanocomposite data standardization",
              "Data entry and schema validation"
            ],
            "applications": [
              "Design a nanocomposite database or normalize literature records.",
              "Build validated data-entry and quality-control workflows."
            ],
            "limitations": [
              "The schema repository is not the complete trainable NanoMine dataset.",
              "Preserve schema version and missingness when combining records."
            ],
            "access": "Public schema and form repository; the schema and populated database are distinct resources.",
            "accessDescription": "Public schema and form repository; the schema and populated database are distinct resources.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Composition",
                "description": "Polymer matrix, filler and fractions"
              },
              {
                "name": "Processing / characterization",
                "description": "Preparation, microstructure and testing"
              },
              {
                "name": "Property / provenance",
                "description": "Property records linked to provenance"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1063/1.5046839"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/Duke-MatSci/nanomine-schema"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "规模未注明；聚合物纳米复合材料的组成、加工、微观结构与性质数据标准。",
          "metrics": [
            {
              "value": "规模未注明",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物纳米复合材料的性能受基体、填料、界面、分散状态和加工共同影响，普通二维表格难以表达完整的配方—结构—性质关系。",
            "problem": "NanoMine schema 解决的是如何用可扩展、可验证的数据模型统一表达这些信息，而不是发布一个固定规模的监督学习矩阵。",
            "method": "研究将材料组成、加工步骤、表征结果与性质组织成结构化模式，并提供相应的电子表格录入表单，帮助将不同论文的数据映射到一致的数据结构。",
            "experiments": "其验证重点是模式的表达能力与可扩展性，不是某个预测模型的准确率。当前链接仓库明确提供 schema 与 XLS/XLSX 输入表单，不能等同 NanoMine 全库样本。"
          },
          "dataset": {
            "scale": "规模未注明；聚合物纳米复合材料的组成、加工、微观结构与性质数据标准。",
            "unit": "模式中的材料 / 实验实体；本仓库无固定样本总量",
            "representation": "基体、填料、组成、加工与性质的层级数据模型",
            "format": "Schema 文件与 XLS/XLSX 录入表单",
            "labels": "定义可记录的实验信息，本身不是已填满的性质标签集",
            "tasks": [
              "纳米复合材料数据标准化",
              "数据录入与模式校验"
            ],
            "applications": [
              "设计复合材料数据库或把文献记录转成统一结构。",
              "建立可验证的数据录入与质量检查流程。"
            ],
            "limitations": [
              "不能把 schema 仓库称为可直接训练的完整 NanoMine 数据集。",
              "字段可选性与模式版本会影响可合并程度，应保留版本及缺失情况。"
            ],
            "access": "公开 schema 与表单仓库；数据模式和实际样本库是不同资源",
            "accessDescription": "公开 schema 与表单仓库；数据模式和实际样本库是不同资源。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "组成",
                "description": "聚合物基体、填料及其配比"
              },
              {
                "name": "加工 / 表征",
                "description": "制备过程、微结构和测试描述"
              },
              {
                "name": "性质 / 出处",
                "description": "性质记录与来源关联"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1063/1.5046839"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/Duke-MatSci/nanomine-schema"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Size not specified; polymer property prediction and materials screening.",
          "metrics": [
            {
              "value": "Size not specified",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Experiments and accurate simulation cannot rapidly evaluate every candidate polymer.",
            "problem": "The platform maps structures to property estimates using heterogeneous data and hierarchical fingerprints.",
            "method": "Computed and experimental targets train surrogate models using fingerprints spanning atomic and higher-level structural features.",
            "experiments": "Model validation and learning curves assess prediction; the current website explicitly identifies itself as a prediction platform."
          },
          "dataset": {
            "scale": "Size not specified; polymer property prediction and materials screening.",
            "unit": "Input polymer and model prediction; training sizes vary by property",
            "representation": "Repeat-unit SMILES or drawings and hierarchical fingerprints",
            "format": "Web predictions; some study datasets have separate releases",
            "labels": "Mixed computed/experimental training labels; web outputs are ML predictions",
            "tasks": [
              "Rapid property prediction",
              "Target-driven preliminary screening"
            ],
            "applications": [
              "Screen defined candidates before experiments or simulation.",
              "Examine structural-feature effects and applicability domains."
            ],
            "limitations": [
              "A prediction account does not grant training-data download rights.",
              "Extrapolation is limited by training chemistry and needs validation."
            ],
            "access": "Prediction service, potentially requiring registration; not an anonymous database download.",
            "accessDescription": "Prediction service, potentially requiring registration; not an anonymous database download.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Input structure",
                "description": "Submitted repeat-unit representation"
              },
              {
                "name": "Predicted property",
                "description": "Model estimate and unit"
              },
              {
                "name": "Model scope",
                "description": "Property model and applicable chemistry"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.jpcc.8b02913"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://www.polymergenome.org/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://khazana.gatech.edu/dataset/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "规模未注明；聚合物性质预测与材料筛选。",
          "metrics": [
            {
              "value": "规模未注明",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物材料设计需要快速预测多种性能，但实验与高精度模拟的成本限制了候选评估速度。已有数据需要通过合适的结构表示转化为可用的预测服务。",
            "problem": "论文讨论怎样结合计算与实验数据、层级结构指纹和机器学习，把结构输入映射到可用于早期材料筛选的性质估计。",
            "method": "作者汇集电子、介电、光学等计算标签及 Tg、密度等实验标签，构造从原子到更高层级的结构特征，为不同性质训练代理模型并提供网页预测。",
            "experiments": "论文以模型验证和学习曲线展示平台能力；官网明确说明它是预测平台而非数据库。在线得到的数值是模型输出，不能冒充新增实验测量。"
          },
          "dataset": {
            "scale": "规模未注明；聚合物性质预测与材料筛选。",
            "unit": "输入聚合物及其模型预测；训练集规模按性质不同",
            "representation": "重复单元 SMILES / 结构绘图及层级指纹",
            "format": "网页预测结果；部分原始研究数据另在相关资源发布",
            "labels": "训练来源包含计算与实验；网页输出为 ML 预测",
            "tasks": [
              "快速性质预测",
              "性质目标驱动的早期筛选"
            ],
            "applications": [
              "对结构明确的候选做低成本初筛，再安排实验或模拟。",
              "比较不同结构特征对预测和适用域的影响。"
            ],
            "limitations": [
              "预测服务账号不等于获得训练集的下载权限。",
              "外推性能受训练化学空间限制，模型预测不能替代实验验证。"
            ],
            "access": "预测服务，可能要求注册；不是匿名整库下载入口",
            "accessDescription": "预测服务，可能要求注册；不是匿名整库下载入口。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "输入结构",
                "description": "用户提交的重复单元表示"
              },
              {
                "name": "预测性质",
                "description": "模型估计及其单位"
              },
              {
                "name": "模型范围",
                "description": "对应性质模型与适用化学空间"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.jpcc.8b02913"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://www.polymergenome.org/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://khazana.gatech.edu/dataset/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Approximately 100 property types; experimental thermal, electrical, mechanical, and optical polymer data.",
          "metrics": [
            {
              "value": "Approximately 100 property types",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Scattered literature and inconsistent material names made polymer measurements difficult to retrieve.",
            "problem": "The 2011 conference paper presents PoLyInfo for structure-, property- and reference-based materials retrieval.",
            "method": "NIMS links literature-derived polymer identities, structures, specimen preparation and roughly one hundred property types.",
            "experiments": "This is an early description of the same database cited in 2024; the current service is not a frozen 2011 snapshot."
          },
          "dataset": {
            "scale": "Approximately 100 property types; experimental thermal, electrical, mechanical, and optical polymer data.",
            "unit": "Separate polymer, specimen, property-point and reference counts",
            "representation": "Polymer identifiers, structures and linked experimental specimens",
            "format": "Continuously updated database, not a separate 2011 data package",
            "labels": "Literature-curated experimental properties",
            "tasks": [
              "Structure–property retrieval",
              "Experimental provenance retrieval"
            ],
            "applications": [
              "Use the early paper to understand database design.",
              "Retrieve current records with access dates and references."
            ],
            "limitations": [
              "Deduplicate against the 2024 PoLyInfo entry.",
              "Current registration and bulk-download restrictions still apply."
            ],
            "access": "Restricted access under current PoLyInfo account and acquisition rules.",
            "accessDescription": "Restricted access under current PoLyInfo account and acquisition rules.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Identity / structure",
                "description": "Name and structural query information"
              },
              {
                "name": "Specimen / property",
                "description": "Specimen-specific measurements"
              },
              {
                "name": "Reference",
                "description": "Original source of the record"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://ieeexplore.ieee.org/document/6076416"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://polymer.nims.go.jp/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://doi.org/10.1109/EIDWT.2011.13"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://polymer.nims.go.jp/en/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "约100种性质；聚合物热学、电学、力学与光学实验数据。",
          "metrics": [
            {
              "value": "约100种性质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "在数据驱动聚合物设计出现之前，实验信息已散落在大量论文中，材料命名与测试条件的不一致妨碍了跨文献检索。",
            "problem": "2011 年会议论文介绍怎样通过 PoLyInfo 汇集聚合物结构和多类实验性质，支持材料设计时的结构、性质和文献检索。",
            "method": "NIMS 将文献中的聚合物标识、结构、样品制备和实验性质整理为关联数据库，覆盖热学、电学、力学和光学等约百类性质。",
            "experiments": "该条目属于早期数据库系统介绍，不是独立于 2024 PoLyInfo 的另一套数据。当前访问会进入持续更新的服务，而不是 2011 年冻结的数据快照。"
          },
          "dataset": {
            "scale": "约100种性质；聚合物热学、电学、力学与光学实验数据。",
            "unit": "聚合物、实验样品、性质点及文献分别计数",
            "representation": "聚合物标识、结构和关联实验样品",
            "format": "持续更新的在线数据库；无单独 2011 数据包",
            "labels": "文献整理的实验物性",
            "tasks": [
              "结构—性质关联检索",
              "实验资料追溯"
            ],
            "applications": [
              "用早期论文理解数据组织方式与数据库设计背景。",
              "使用当前服务检索材料记录，并记录访问时间和具体数据出处。"
            ],
            "limitations": [
              "与 2024 PoLyInfo 应按同一数据库去重，论文年份不代表两个独立数据集。",
              "当前注册、使用申请与禁止大量下载的条款同样适用。"
            ],
            "access": "限制访问：沿用当前 PoLyInfo 的账户、申请与数据取得条款",
            "accessDescription": "限制访问：沿用当前 PoLyInfo 的账户、申请与数据取得条款。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "标识 / 结构",
                "description": "名称与结构检索依据"
              },
              {
                "name": "样品 / 性质",
                "description": "具体样品的实验测量"
              },
              {
                "name": "参考文献",
                "description": "记录的原始出处"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://ieeexplore.ieee.org/document/6076416"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://polymer.nims.go.jp/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://doi.org/10.1109/EIDWT.2011.13"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://polymer.nims.go.jp/en/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Over 289 million generated repeating units, with an approximately 10-million-structure public subset; reaction-guided polymer generation.",
          "metrics": [
            {
              "value": "Over 289 million generated repeating units, with an approximately 10-million-structure public subset",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Unconstrained structures may lack feasible precursors and reaction pathways.",
            "problem": "RxnChainer connects forward synthesis, retrosynthesis and post-polymerization modification with reaction provenance.",
            "method": "Functional-group matching and reaction SMARTS apply 44 reaction chains to TSCA and ChEMBL precursors.",
            "experiments": "Coverage analysis, 30,000 polyester retrosyntheses and four modification pathways demonstrate the method; only a subset of the full library is released."
          },
          "dataset": {
            "scale": "Over 289 million generated repeating units, with an approximately 10-million-structure public subset; reaction-guided polymer generation.",
            "unit": "Generated ideal repeat unit with reaction route",
            "representation": "Two-connection-point PSMILES, monomers and reaction chains",
            "format": "Public-subset ZIP with structures and reaction metadata",
            "labels": "Rule-generated structures and routes, not measured properties",
            "tasks": [
              "Reaction-constrained generation",
              "Polymer retrosynthesis and modification"
            ],
            "applications": [
              "Train generators that retain precursor routes.",
              "Screen by reaction class before calculation and synthesis review."
            ],
            "limitations": [
              "The public subset is not the entire 289-million library.",
              "Rule compatibility does not guarantee synthesis; commercial use is restricted."
            ],
            "access": "Partial release: approximately ten million structures, rather than the entire library.",
            "accessDescription": "Partial release: approximately ten million structures, rather than the entire library.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Repeat unit",
                "description": "Connection sites and ideal structure"
              },
              {
                "name": "Precursors",
                "description": "Monomer structures, source and identifiers"
              },
              {
                "name": "Reaction chain",
                "description": "Class, steps and modification relations"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.preprints.org/manuscript/202605.0977"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/21878520"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "Monomer pools",
            "Reaction filtering",
            "Forward / retrosynthesis",
            "Route-aware library"
          ]
        },
        "zh-CN": {
          "summary": "生成超过2.89亿种重复单元，公开子集约1,000万种；反应引导的聚合物生成。",
          "metrics": [
            {
              "value": "生成超过2.89亿种重复单元，公开子集约1,000万种",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "无约束生成的聚合物结构可能缺乏可行前体和反应路径；只扩大结构数量不能解决合成可达性问题。",
            "problem": "RxnChainer 希望把前向聚合、逆合成和聚合后修饰连接起来，在保留反应来源的前提下扩展候选化学空间。",
            "method": "方法以 TSCA、ChEMBL 分子为前体，利用官能团匹配和反应 SMARTS 执行 44 类反应链，并为生成的重复单元保留单体与路线信息。",
            "experiments": "论文比较生成结构与 PoLyInfo 的覆盖差异，展示 30,000 个聚酯的逆合成及四类聚合后修饰。总库超过 2.89 亿，公开下载约 1,000 万子集。"
          },
          "dataset": {
            "scale": "生成超过2.89亿种重复单元，公开子集约1,000万种；反应引导的聚合物生成。",
            "unit": "生成的理想重复单元及其反应路线",
            "representation": "含两个连接位点的 PSMILES、单体与反应链",
            "format": "公开子集 ZIP；内部结构与反应元数据",
            "labels": "规则生成结构及路线；不是实测性质标签",
            "tasks": [
              "反应约束结构生成",
              "聚合物逆合成与修饰"
            ],
            "applications": [
              "训练同时预测结构和前体路线的生成模型。",
              "按反应类别筛选候选，再做性质计算和合成评估。"
            ],
            "limitations": [
              "公开子集不等于全部 2.89 亿结构，抽样方式会影响覆盖。",
              "规则兼容不保证实际产率、分子量或可合成性；发布页限制商业使用。"
            ],
            "access": "部分公开：约 1,000 万结构可下载；全库未在该记录发布",
            "accessDescription": "部分公开：约 1,000 万结构可下载；全库未在该记录发布。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "重复单元",
                "description": "连接位点及理想结构"
              },
              {
                "name": "前体",
                "description": "单体结构、来源与标识"
              },
              {
                "name": "反应链",
                "description": "类别、步骤及修饰关系"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.preprints.org/manuscript/202605.0977"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/21878520"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "单体库",
            "官能团 / 反应筛选",
            "前向合成与逆合成",
            "路线感知候选库"
          ]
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
      },
      "detail": {
        "en": {
          "summary": "Over seven million hypothetical polymers across nine classes; synthesizable and recyclable polymer design.",
          "metrics": [
            {
              "value": "Over seven million hypothetical polymers across nine classes",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Property optimization alone can neglect synthesizability and chemical recycling.",
            "problem": "The framework searches for synthesizable, recyclable and durable polymer candidates.",
            "method": "Virtual forward synthesis preserves monomer–reaction relationships across nine polymer classes, followed by property-based screening.",
            "experiments": "The design space exceeds seven million candidates; enumeration, screening and individual validation cases are distinct evidence levels."
          },
          "dataset": {
            "scale": "Over seven million hypothetical polymers across nine classes; synthesizable and recyclable polymer design.",
            "unit": "Hypothetical polymer linked to precursors and routes",
            "representation": "Repeat-unit structures, monomers and reaction classes",
            "format": "Study-specific polyVERSE structure and property files",
            "labels": "Virtual structures and source-dependent screening properties",
            "tasks": [
              "Reaction-constrained enumeration",
              "Multi-objective recyclable-material screening"
            ],
            "applications": [
              "Search reaction families for performance and recycling compatibility.",
              "Compare coverage under different precursor constraints."
            ],
            "limitations": [
              "This study is contained within the broader polyVERSE collection.",
              "A generated route does not establish synthesis or closed-loop recycling."
            ],
            "access": "Public repository; use the study-specific directory and pin its version.",
            "accessDescription": "Public repository; use the study-specific directory and pin its version.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure / class",
                "description": "Repeat unit and polymer family"
              },
              {
                "name": "Monomer / route",
                "description": "Precursor links from virtual synthesis"
              },
              {
                "name": "Screening information",
                "description": "Target properties and provenance"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41524-025-01683-6"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/Ramprasad-Group/polyVERSE"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "超过700万种假想聚合物、9类结构；可合成与可回收聚合物设计。",
          "metrics": [
            {
              "value": "超过700万种假想聚合物、9类结构",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物设计需要同时考虑使用性能、可合成性与化学回收，但单纯优化预测性质可能产生难以制备或难以闭环回收的候选。",
            "problem": "该研究把反应路线和回收相关约束引入材料设计，探索可合成、可回收且有耐用性的聚合物候选。",
            "method": "通过虚拟前向合成扩展九类聚合物，保留单体与聚合反应关系，并结合性质模型进行候选筛选；相关数据在 polyVERSE 的研究子目录中组织。",
            "experiments": "研究报告超过七百万假想聚合物的设计空间。应把候选枚举、模型筛选和论文中的具体验证案例分开理解，不能认为全体候选都已完成实验合成。"
          },
          "dataset": {
            "scale": "超过700万种假想聚合物、9类结构；可合成与可回收聚合物设计。",
            "unit": "具有前体 / 路线关联的假想聚合物",
            "representation": "重复单元结构与单体、反应类别",
            "format": "polyVERSE 研究子目录及其结构 / 性质文件",
            "labels": "虚拟结构和用于筛选的性质信息，来源依子集不同",
            "tasks": [
              "反应约束候选枚举",
              "可回收材料多目标筛选"
            ],
            "applications": [
              "在指定聚合反应族中寻找性能与回收兼容的候选。",
              "比较结构生成覆盖与可行前体约束的影响。"
            ],
            "limitations": [
              "与 polyVERSE 2024 总资源条目存在包含关系，不应重复累加。",
              "生成路线不等于实验可行性或闭环回收已验证。"
            ],
            "access": "公开仓库；按对应研究子目录读取，并固定数据版本",
            "accessDescription": "公开仓库；按对应研究子目录读取，并固定数据版本。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构 / 类别",
                "description": "重复单元与聚合物家族"
              },
              {
                "name": "单体 / 路线",
                "description": "虚拟前向合成的前体关联"
              },
              {
                "name": "筛选信息",
                "description": "目标性质及来源"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41524-025-01683-6"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/Ramprasad-Group/polyVERSE"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Nine polymer classes: eight with over one million structures each and 10,000 PBI structures; virtual polymer design.",
          "metrics": [
            {
              "value": "Nine polymer classes: eight with over one million structures each and 10,000 PBI structures",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Large polymer libraries have uneven coverage across chemical families.",
            "problem": "PolyUniverse uses polymerization rules to expand multiple families with accompanying prediction tools.",
            "method": "Rule-based workflows generate several polymer families; scripts and large generation results are released separately.",
            "experiments": "The release contains eight million-scale families plus roughly ten thousand PBI structures with predicted-property files."
          },
          "dataset": {
            "scale": "Nine polymer classes: eight with over one million structures each and 10,000 PBI structures; virtual polymer design.",
            "unit": "Generated structure, counted separately by family",
            "representation": "Polymer SMILES and small-molecule precursors",
            "format": "Large Zenodo CSV files and GitHub generation examples",
            "labels": "Generated structures and predicted properties",
            "tasks": [
              "Structure generation and language-model pretraining",
              "Large-scale property screening"
            ],
            "applications": [
              "Pretrain within a family without downloading every precursor collection.",
              "Assess validity and coverage on new polymer families."
            ],
            "limitations": [
              "Repository examples are not the full approximately 21-GB release.",
              "Predictions are not experimental truth; check overlap with existing libraries."
            ],
            "access": "Public download: full generation results on Zenodo, code on GitHub.",
            "accessDescription": "Public download: full generation results on Zenodo, code on GitHub.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure",
                "description": "Family-specific SMILES"
              },
              {
                "name": "Precursor / class",
                "description": "Generation rule and molecular source"
              },
              {
                "name": "Predicted property",
                "description": "Model estimate and target definition"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d4dd00196f"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/ytl0410/PolyUniverse"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/12585902"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "9类聚合物：8类各超过100万种，PBI为1万种；虚拟聚合物设计。",
          "metrics": [
            {
              "value": "9类聚合物：8类各超过100万种，PBI为1万种",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "能够用于生成模型预训练和虚拟筛选的大型聚合物结构库仍有限，已有化学空间对不同聚合物家族的覆盖也不均衡。",
            "problem": "PolyUniverse 研究如何利用明确的聚合反应规则，系统地产生多类结构，同时提供用于预测性质的模型与配套数据。",
            "method": "工作组合小分子来源和规则聚合流程，覆盖聚酰亚胺、聚烯烃、聚酯、聚酰胺、聚氨酯，以及环氧、vitrimer、PBI 等类别；生成脚本与大文件分开发布。",
            "experiments": "公开生成结果包含八类百万级结构和约一万条 PBI，并提供预测性质文件。生成成功与性质预测仅代表计算层面的候选，不能解释为实测材料数量。"
          },
          "dataset": {
            "scale": "9类聚合物：8类各超过100万种，PBI为1万种；虚拟聚合物设计。",
            "unit": "生成结构；家族之间分别统计",
            "representation": "聚合物 SMILES 与所用小分子前体",
            "format": "Zenodo 大体积 CSV；GitHub 生成代码与小例子",
            "labels": "生成结构与模型预测性质",
            "tasks": [
              "结构生成与语言模型预训练",
              "大规模性质筛选"
            ],
            "applications": [
              "选择单个家族进行预训练，避免一次下载所有前体库。",
              "研究生成模型对新家族结构的覆盖与合法性。"
            ],
            "limitations": [
              "仓库示例不是完整生成结果，完整文件约 21 GB。",
              "预测值不能作为实验真值；需检查与已有结构库的重复。"
            ],
            "access": "公开下载：完整生成结果见 Zenodo，代码入口保留在 GitHub",
            "accessDescription": "公开下载：完整生成结果见 Zenodo，代码入口保留在 GitHub。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构",
                "description": "各家族的 SMILES"
              },
              {
                "name": "前体 / 类别",
                "description": "生成规则和小分子来源"
              },
              {
                "name": "预测性质",
                "description": "模型估计及目标定义"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d4dd00196f"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/ytl0410/PolyUniverse"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/12585902"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "169,347 virtual structures across seven polymer classes; rule-based polymer structure generation.",
          "metrics": [
            {
              "value": "169,347 virtual structures across seven polymer classes",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Arbitrary assembly can produce chemically implausible polymers.",
            "problem": "SMiPoly identifies polymerizable monomers and produces interpretable repeat units through explicit rules.",
            "method": "Functional-group detection, reaction rules and deduplication generate seven classes from 1,083 monomers, with PoLyInfo coverage comparisons.",
            "experiments": "The study reports 169,347 unique structures and analyzes coverage and novelty; scripts and supporting lists enable reproduction."
          },
          "dataset": {
            "scale": "169,347 virtual structures across seven polymer classes; rule-based polymer structure generation.",
            "unit": "Deduplicated virtual repeat unit",
            "representation": "Monomer SMILES, reaction rules and polymer PSMILES",
            "format": "Python package, notebooks and monomer/generated-structure lists",
            "labels": "Structures and reaction classes without comprehensive experimental properties",
            "tasks": [
              "Reaction-rule generation",
              "Chemical-space coverage analysis"
            ],
            "applications": [
              "Use as an interpretable baseline for new polymerization rules.",
              "Build pretraining corpora and inspect coverage relative to PoLyInfo."
            ],
            "limitations": [
              "The reported count depends on the monomer pool and rule version.",
              "Virtual accessibility does not prove practical polymerization efficiency."
            ],
            "access": "Public code and supporting lists; record input monomers and version when regenerating.",
            "accessDescription": "Public code and supporting lists; record input monomers and version when regenerating.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Monomer",
                "description": "Functional groups and source structure"
              },
              {
                "name": "Polymerization rule",
                "description": "Applicable reaction and output family"
              },
              {
                "name": "Repeat unit",
                "description": "Normalized structure and deduplication identity"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.jcim.3c00329"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/PEJpOhno/SMiPoly"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "169,347种虚拟结构、7类聚合物；基于规则的聚合物结构生成。",
          "metrics": [
            {
              "value": "169,347种虚拟结构、7类聚合物",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "任意拼接单体容易得到不符合常见聚合化学的结构，面向新材料设计的虚拟库需要把反应机制作为生成约束。",
            "problem": "SMiPoly 旨在将小分子候选自动识别为可参与特定聚合的单体，并通过明确反应规则得到可解释的重复单元。",
            "method": "方法识别单体官能团并执行聚合规则，再清除重复结构；论文用 1,083 种可获得单体生成七类聚合物，比较与 PoLyInfo 的化学空间覆盖。",
            "experiments": "研究得到 169,347 种唯一虚拟结构，并分析已知与新颖区域。仓库包含生成脚本与起始分子，论文补充材料也提供选中单体和生成结构的信息。"
          },
          "dataset": {
            "scale": "169,347种虚拟结构、7类聚合物；基于规则的聚合物结构生成。",
            "unit": "去重后的虚拟聚合物重复单元",
            "representation": "单体 SMILES、反应规则与聚合物 PSMILES",
            "format": "Python 包、示例 notebooks 与单体 / 生成结果列表",
            "labels": "结构与反应类别，无完整实验性质标签",
            "tasks": [
              "反应规则结构生成",
              "化学空间覆盖分析"
            ],
            "applications": [
              "作为新聚合反应规则开发和测试的可解释基线。",
              "构建预训练结构库，并研究与 PoLyInfo 的覆盖差异。"
            ],
            "limitations": [
              "169,347 是论文配置的结果，换单体集或规则版本后数量会变化。",
              "虚拟可达性不能证明所有产物均可在实际条件下高效聚合。"
            ],
            "access": "公开代码与配套列表；生成库时应记录单体输入和版本",
            "accessDescription": "公开代码与配套列表；生成库时应记录单体输入和版本。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "单体",
                "description": "官能团与来源结构"
              },
              {
                "name": "聚合规则",
                "description": "适用反应及生成类别"
              },
              {
                "name": "重复单元",
                "description": "规范化结构与去重标识"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.jcim.3c00329"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/PEJpOhno/SMiPoly"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Nearly 12 million repeating units from 77,281 monomers; synthetically accessible polymer structures and reaction pathways.",
          "metrics": [
            {
              "value": "Nearly 12 million repeating units from 77,281 monomers",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Inverse design needs diverse structures with retained precursor-to-product relationships.",
            "problem": "OMG constructs a synthesis-constrained library for representation learning and generative design.",
            "method": "eMolecules-derived monomers and polymerization pathways produce linked monomer, reaction and repeat-unit records.",
            "experiments": "Nearly twelve million repeat units derive from approximately 77,281 monomers; the later property release is a separate resource."
          },
          "dataset": {
            "scale": "Nearly 12 million repeating units from 77,281 monomers; synthetically accessible polymer structures and reaction pathways.",
            "unit": "Repeat unit linked to monomers and pathways",
            "representation": "Monomer and repeat-unit SMILES with reaction identifiers",
            "format": "Zenodo monomer/structure archives and GitHub build scripts",
            "labels": "Structure and reaction provenance, not comprehensive experimental labels",
            "tasks": [
              "Synthesis-aware generation",
              "Polymer representation learning"
            ],
            "applications": [
              "Generate structures together with precursors for experimental review.",
              "Join the later property library for traceable inverse design."
            ],
            "limitations": [
              "Rebuilding may require upstream eMolecules input, unlike using the released archive.",
              "Reaction templates impose computational constraints rather than experimental validation."
            ],
            "access": "Public Zenodo structure archive with construction and modeling code.",
            "accessDescription": "Public Zenodo structure archive with construction and modeling code.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Repeat unit",
                "description": "Generated product and connection sites"
              },
              {
                "name": "Monomer",
                "description": "Precursor structure and source identifier"
              },
              {
                "name": "Reaction",
                "description": "Precursor-to-product pathway"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acspolymersau.3c00003"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/TheJacksonLab/OpenMacromolecularGenome"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/7556992"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "由77,281种单体生成近1,200万种重复单元；可合成聚合物结构与反应路径。",
          "metrics": [
            {
              "value": "由77,281种单体生成近1,200万种重复单元",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "用于逆向设计的聚合物表示既要覆盖丰富化学空间，也要保留从前体到产物的合成关系，避免模型只生成形式正确的结构。",
            "problem": "OMG 的目标是构建具有合成可达性约束的结构库，并让生成模型在这种空间中学习聚合物表示和设计。",
            "method": "工作从 eMolecules 提取可反应单体，应用聚合路径构建重复单元，形成单体、反应和产物的关联，并提供构建数据库及训练生成模型的脚本。",
            "experiments": "论文形成近 1,200 万重复单元，来源约 77,281 个单体。数据集主要支持结构和合成路线建模；后续 OMG_PhysicalProperties 是额外的性质资源，应与本结构库区分。"
          },
          "dataset": {
            "scale": "由77,281种单体生成近1,200万种重复单元；可合成聚合物结构与反应路径。",
            "unit": "重复单元；单体与反应路径另行关联",
            "representation": "单体与重复单元 SMILES、反应标识",
            "format": "Zenodo 单体与结构压缩包及 GitHub 构建脚本",
            "labels": "结构、单体来源与聚合路线，非全量实验性质",
            "tasks": [
              "合成感知结构生成",
              "聚合物表示学习"
            ],
            "applications": [
              "将生成结构与可用前体一起输出，辅助实验候选评估。",
              "与后续性质库关联，进行带来源追踪的逆向设计。"
            ],
            "limitations": [
              "重建原始库可能需要上游 eMolecules 输入；直接使用公开归档与重建流程不同。",
              "反应模板保证的是计算规则约束，不是逐条实验验证。"
            ],
            "access": "公开 Zenodo 结构归档；源代码提供完整构建与建模流程",
            "accessDescription": "公开 Zenodo 结构归档；源代码提供完整构建与建模流程。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "重复单元",
                "description": "生成产物与连接位点"
              },
              {
                "name": "单体",
                "description": "前体结构和来源标识"
              },
              {
                "name": "反应",
                "description": "前体到产物的路径"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acspolymersau.3c00003"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/TheJacksonLab/OpenMacromolecularGenome"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/7556992"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "100 million hypothetical polymer structures with 29 predicted properties; polymer representations and structure–property modeling.",
          "metrics": [
            {
              "value": "100 million hypothetical polymer structures with 29 predicted properties",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Handcrafted descriptors can limit large-scale screening; unlabeled structures support reusable representations.",
            "problem": "polyBERT learns PSMILES representations, while PolyOne extends property predictions to one hundred million hypothetical structures.",
            "method": "A chemical language model supplies embeddings for downstream predictors; models and sharded structure–prediction data are released.",
            "experiments": "Representation and efficiency are evaluated separately from PolyOne, whose 29 labels per candidate are predictions, not measurements."
          },
          "dataset": {
            "scale": "100 million hypothetical polymer structures with 29 predicted properties; polymer representations and structure–property modeling.",
            "unit": "Hypothetical structure with predictions, plus pretraining text",
            "representation": "PSMILES and polyBERT embeddings",
            "format": "Sharded data, Hugging Face model and fingerprinting tools",
            "labels": "Twenty-nine ML-predicted properties",
            "tasks": [
              "Polymer language representation learning",
              "Fast multi-property prediction"
            ],
            "applications": [
              "Reuse embeddings instead of repeating feature engineering.",
              "Screen large libraries before independent validation."
            ],
            "limitations": [
              "The repository specifies academic noncommercial use; check release-specific terms.",
              "Prediction libraries cannot establish leakage-free generalization when training structures overlap."
            ],
            "access": "Public sharded dataset and model endpoints; download only required portions.",
            "accessDescription": "Public sharded dataset and model endpoints; download only required portions.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "PSMILES",
                "description": "Generated structure text"
              },
              {
                "name": "Predicted properties",
                "description": "Model-inferred target vector"
              },
              {
                "name": "Shard / version",
                "description": "Download shard and model provenance"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41467-023-39868-6"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/menghaoyoung/polyBERT"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/7766806"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "1亿种假想聚合物结构、29项预测性质；聚合物表征与结构–性质建模。",
          "metrics": [
            {
              "value": "1亿种假想聚合物结构、29项预测性质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "手工聚合物指纹计算与逐性质建模限制了大规模筛选速度，而无标签结构库可以用于学习可复用的化学语言表示。",
            "problem": "polyBERT 研究如何直接从 PSMILES 学习聚合物表示；PolyOne 则把该表示与性质模型结合，向一亿条假想结构扩展预测。",
            "method": "方法通过化学语言模型生成嵌入，再进行性质预测；公开资源包括模型、表示工具，以及按分片发布的结构—预测性质文件。",
            "experiments": "论文比较表示与预测效率。PolyOne 中的 29 项标签是模型预测，并不是对一亿种聚合物逐个做实验或量子计算；模型评估与该预测库应分开处理。"
          },
          "dataset": {
            "scale": "1亿种假想聚合物结构、29项预测性质；聚合物表征与结构–性质建模。",
            "unit": "假想聚合物结构与预测性质；另有预训练语料",
            "representation": "PSMILES 与 polyBERT 向量",
            "format": "分片数据文件、Hugging Face 模型与指纹工具",
            "labels": "29 项机器学习预测性质",
            "tasks": [
              "聚合物语言表示学习",
              "多性质快速预测"
            ],
            "applications": [
              "用统一嵌入替代重复手工特征工程。",
              "在巨型候选库上先筛选，再以独立实验或计算验证。"
            ],
            "limitations": [
              "数据和代码注明学术非商业用途，需核对各发布版本的条款。",
              "若模型训练集与测试结构重合，预测库不能用来证明无泄漏泛化。"
            ],
            "access": "公开分片下载与模型入口；大体积预测库按需下载",
            "accessDescription": "公开分片下载与模型入口；大体积预测库按需下载。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "PSMILES",
                "description": "生成结构文本"
              },
              {
                "name": "预测性质",
                "description": "模型推断的目标向量"
              },
              {
                "name": "分片 / 版本",
                "description": "下载文件与模型来源"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41467-023-39868-6"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/menghaoyoung/polyBERT"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/7766806"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Over one million virtual polymer structures; p-SMILES-based polymer chemical space.",
          "metrics": [
            {
              "value": "Over one million virtual polymer structures",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Open polymer pretraining corpora are scarce and experimental databases have access restrictions.",
            "problem": "PI1M generates a million-scale virtual library to expand chemical space and support downstream learning.",
            "method": "A generator trained on roughly 12,000 PoLyInfo structures produces PSMILES for embedding and downstream-property studies.",
            "experiments": "The release compares chemical-space coverage; v2 adds a heuristic synthetic-accessibility score rather than experimental success probabilities."
          },
          "dataset": {
            "scale": "Over one million virtual polymer structures; p-SMILES-based polymer chemical space.",
            "unit": "Generated virtual repeat unit",
            "representation": "Polymer p-SMILES / PSMILES",
            "format": "PI1M.csv and PI1M_v2.csv",
            "labels": "Primarily unlabeled structures, with heuristic accessibility in v2",
            "tasks": [
              "Self-supervised structure pretraining",
              "Generative modeling and chemical-space comparison"
            ],
            "applications": [
              "Pretrain language or graph models without property labels.",
              "Compare validity, deduplicated novelty and coverage."
            ],
            "limitations": [
              "Virtual structures are not a public mirror of PoLyInfo experiments.",
              "The repository specifies academic use; check pretraining/test overlap."
            ],
            "access": "Public GitHub CSV files for both v1 and v2.",
            "accessDescription": "Public GitHub CSV files for both v1 and v2.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "PSMILES",
                "description": "Structure with polymer connection points"
              },
              {
                "name": "Structure identity",
                "description": "Identity for deduplication and splitting"
              },
              {
                "name": "Accessibility score",
                "description": "Heuristic difficulty information in v2"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://acs.figshare.com/articles/journal_contribution/PI1M_A_Benchmark_Database_for_Polymer_Informatics/13067572?file=25002061"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/RUIMINMA1996/PI1M"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "超过100万种虚拟聚合物结构；基于p-SMILES的聚合物化学空间。",
          "metrics": [
            {
              "value": "超过100万种虚拟聚合物结构",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物缺少可用于自监督预训练的大型开放结构语料；实验数据库的访问约束又限制了直接使用原始结构。",
            "problem": "PI1M 研究能否通过学习已有聚合物结构分布生成百万级虚拟结构，扩大化学空间并为后续性质学习提供统一基准。",
            "method": "研究从约 12,000 条 PoLyInfo 聚合物结构训练生成模型，得到新的 PSMILES，并以聚合物嵌入和下游性质任务检查表示能力。",
            "experiments": "论文比较 PI1M 与已有结构空间的分布。仓库发布 PI1M.csv 和 PI1M_v2.csv，v2 还含合成可及性分数；该分数是启发式估计而非实验成功率。"
          },
          "dataset": {
            "scale": "超过100万种虚拟聚合物结构；基于p-SMILES的聚合物化学空间。",
            "unit": "生成的虚拟重复单元",
            "representation": "聚合物 p-SMILES / PSMILES",
            "format": "PI1M.csv、PI1M_v2.csv",
            "labels": "主要为无标签结构；v2 附启发式合成可及性信息",
            "tasks": [
              "自监督结构预训练",
              "生成模型与化学空间比较"
            ],
            "applications": [
              "为语言模型或图模型构建无监督预训练语料。",
              "比较生成有效率、去重后新颖性和化学空间覆盖。"
            ],
            "limitations": [
              "虚拟结构不能当作原始 PoLyInfo 实验数据的公开镜像。",
              "仓库注明学术用途；预训练与下游测试要检查结构重复。"
            ],
            "access": "公开 GitHub CSV，可直接取得 v1 与 v2 文件",
            "accessDescription": "公开 GitHub CSV，可直接取得 v1 与 v2 文件。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "PSMILES",
                "description": "带聚合连接位点的结构"
              },
              {
                "name": "结构标识",
                "description": "去重与预训练划分依据"
              },
              {
                "name": "可及性分数",
                "description": "v2 的启发式难度信息"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://acs.figshare.com/articles/journal_contribution/PI1M_A_Benchmark_Database_for_Polymer_Informatics/13067572?file=25002061"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/RUIMINMA1996/PI1M"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "130-polymer experimental benchmark with associated quantum calculations; polymer interatomic potentials and physical properties.",
          "metrics": [
            {
              "value": "130-polymer experimental benchmark with associated quantum calculations",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Classical force fields have transferability limits, while quantum calculations cannot easily reach bulk timescales.",
            "problem": "Can a force field trained only on quantum data predict experimental bulk polymer behavior?",
            "method": "The workflow separates quantum training structures from experimental validation polymers and releases PolyPack, PolyDiss and models.",
            "experiments": "A 130-polymer benchmark tests density and glass-transition signatures; its material count differs from quantum-configuration counts."
          },
          "dataset": {
            "scale": "130-polymer experimental benchmark with associated quantum calculations; polymer interatomic potentials and physical properties.",
            "unit": "Experimental polymer and quantum configuration counted separately",
            "representation": "Atomic species, coordinates and polymer-system structures",
            "format": "GitHub code and Hugging Face poly_pack, poly_diss and checkpoints",
            "labels": "Quantum training information and independent experimental bulk properties",
            "tasks": [
              "ML force-field training and validation",
              "Density and glass-transition prediction"
            ],
            "applications": [
              "Compare potentials under matched systems and cooling protocols.",
              "Test transfer from quantum data to bulk simulations."
            ],
            "limitations": [
              "Keep experimental benchmark materials out of training when claiming experiment-free fitting.",
              "Report cooling rates and sampling times for Tg."
            ],
            "access": "Public code and Hugging Face data/models; partitions have distinct roles.",
            "accessDescription": "Public code and Hugging Face data/models; partitions have distinct roles.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Atomic configuration",
                "description": "Species, coordinates and system composition"
              },
              {
                "name": "Quantum reference",
                "description": "Reference information for potential fitting"
              },
              {
                "name": "Bulk benchmark",
                "description": "Experimental density, Tg and other bulk properties"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1038/s41467-026-78736-x"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/microsoft/simpoly"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://huggingface.co/microsoft/simpoly"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "130种聚合物实验基准及配套量子计算；聚合物原子间势与物理性质。",
          "metrics": [
            {
              "value": "130种聚合物实验基准及配套量子计算",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "经典力场容易缺乏跨聚合物化学空间的精度和迁移性，量子计算又难以覆盖体相体系的长时间动力学。",
            "problem": "SimPoly 检验只用量子化学数据训练的机器学习力场，能否在没有实验标签拟合的情况下预测真实聚合物体相性质。",
            "method": "研究将机器学习原子势与聚合物模拟工作流结合，区分用于势函数训练的量子结构与用于外部验证的实验材料；配套仓库包含 PolyPack、PolyDiss 数据与模型。",
            "experiments": "论文在 130 种聚合物上比较密度预测与经典力场，并以密度—温度曲线检验玻璃化转变特征。这里的 130 是实验基准材料数，不是量子构象总数。"
          },
          "dataset": {
            "scale": "130种聚合物实验基准及配套量子计算；聚合物原子间势与物理性质。",
            "unit": "实验聚合物与量子构型分开计数",
            "representation": "原子种类、三维坐标与聚合物体系结构",
            "format": "GitHub 代码；Hugging Face 的 poly_pack、poly_diss 与 checkpoints",
            "labels": "量子化学训练信息与独立实验体相性质",
            "tasks": [
              "机器学习力场训练与验证",
              "密度与玻璃化转变预测"
            ],
            "applications": [
              "在相同体系与冷却方案下比较原子势的体相预测。",
              "检验从小尺度量子数据到大尺度聚合物模拟的迁移。"
            ],
            "limitations": [
              "不能把实验基准材料直接混入势函数训练再声称零实验训练。",
              "Tg 对冷却速率和采样时长敏感，应报告模拟协议。"
            ],
            "access": "公开代码与 Hugging Face 数据 / 模型；不同分区用途不同",
            "accessDescription": "公开代码与 Hugging Face 数据 / 模型；不同分区用途不同。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "原子构型",
                "description": "元素、坐标和体系组成"
              },
              {
                "name": "量子参考",
                "description": "势函数拟合所需的参考信息"
              },
              {
                "name": "体相基准",
                "description": "材料的实验密度与 Tg 等性质"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1038/s41467-026-78736-x"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/microsoft/simpoly"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://huggingface.co/microsoft/simpoly"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "1,095 records from 198 papers across six properties; literature-derived polymer MD property data.",
          "metrics": [
            {
              "value": "1,095 records from 198 papers across six properties",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Published MD results differ in force field, chain length and thermodynamic conditions.",
            "problem": "PolyMD extracts traceable simulation properties linked to force fields and contextual information.",
            "method": "DOI retrieval, metadata collection, abstract screening, LLM extraction and verification form a staged pipeline.",
            "experiments": "The study curates 1,095 records from 198 papers across six properties; these are heterogeneous literature results."
          },
          "dataset": {
            "scale": "1,095 records from 198 papers across six properties; literature-derived polymer MD property data.",
            "unit": "Literature polymer–force-field–property record",
            "representation": "Polymer identity, force field, simulation settings and property values",
            "format": "GitHub extraction pipeline with JSON/CSV outputs; verify the full curated-data release separately",
            "labels": "Published MD density, Tg, gyration radius, modulus, diffusion and viscosity",
            "tasks": [
              "Literature-to-structured-data extraction",
              "Force-field- and condition-aware comparisons"
            ],
            "applications": [
              "Compare reported force-field behavior for similar polymers.",
              "Evaluate extraction of numerical values, units and simulation settings."
            ],
            "limitations": [
              "Visible source code does not establish that the complete curated dataset is bundled.",
              "Group records by paper or material to avoid correlated splits."
            ],
            "access": "Public pipeline code; inspect the release manifest separately for the complete data table.",
            "accessDescription": "Public pipeline code; inspect the release manifest separately for the complete data table.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Polymer / force field",
                "description": "System and interaction model"
              },
              {
                "name": "Property / conditions",
                "description": "Value, unit and simulation context"
              },
              {
                "name": "Reference / verification",
                "description": "DOI, extracted result and verification"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41597-026-08045-x"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/apaudelx/PolyMD"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "来自198篇论文的1,095条记录、6项性质；文献整理的聚合物分子动力学性质。",
          "metrics": [
            {
              "value": "来自198篇论文的1,095条记录、6项性质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "分子动力学研究中的性质值分散在不同年代的论文里，力场、链长和温度差异使不同模拟结果难以直接比较。",
            "problem": "PolyMD 关注怎样从文献中提取可追溯的聚合物模拟性质，并把数值与所用力场及实验上下文关联，而非再运行所有历史模拟。",
            "method": "流水线检索 DOI、获取元数据、筛选 MD 相关摘要，再用语言模型抽取性质和条件，并通过复核整理成数据；仓库分阶段提供检索、抽取与核验脚本。",
            "experiments": "论文从 48,206 条摘要逐步筛选，在 198 篇有目标性质的论文中整理 1,095 条记录，覆盖六项性质；这些是文献结果，不是统一力场和条件生成的新基准。"
          },
          "dataset": {
            "scale": "来自198篇论文的1,095条记录、6项性质；文献整理的聚合物分子动力学性质。",
            "unit": "文献中的聚合物—力场—性质记录",
            "representation": "聚合物身份、力场、模拟设置与数值性质",
            "format": "GitHub 的抽取流水线、JSON / CSV 输出流程；全量数据发布另需按论文确认",
            "labels": "来自已发表 MD 模拟的密度、Tg、回转半径、模量、扩散与黏度",
            "tasks": [
              "文献结构化抽取",
              "力场与条件感知性质比较"
            ],
            "applications": [
              "比较不同力场在相似聚合物体系上的历史结果。",
              "评估科学文本抽取对数值、单位和模拟条件的准确性。"
            ],
            "limitations": [
              "GitHub 仓库可见不等于完整清洗后数据已包含；需区分代码与数据。",
              "同篇论文的多条性质记录相关性高，应按论文或材料分组划分。"
            ],
            "access": "公开流程代码；网站用于浏览，完整数据包是否随仓库提供需核对文件清单",
            "accessDescription": "公开流程代码；网站用于浏览，完整数据包是否随仓库提供需核对文件清单。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "聚合物 / 力场",
                "description": "记录对应的体系与相互作用模型"
              },
              {
                "name": "性质 / 条件",
                "description": "数值、单位和模拟上下文"
              },
              {
                "name": "文献 / 核验",
                "description": "DOI、抽取结果和复核信息"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41597-026-08045-x"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/apaudelx/PolyMD"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Over 6.57 million structures and 1.2 billion atoms; DFT energies and forces for polymer interatomic potentials.",
          "metrics": [
            {
              "value": "Over 6.57 million structures and 1.2 billion atoms",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Polymer size, architecture and environments are underrepresented in quantum datasets.",
            "problem": "OPoly26 tests whether polymer-derived quantum configurations improve atomistic models.",
            "method": "DFT calculations label clusters sampled across monomer composition, polymerization degree, architecture and solvation.",
            "experiments": "Over 6.57 million calculations cover 1.2 billion atoms, with clusters up to roughly 360 atoms; augmentation improves polymer tasks."
          },
          "dataset": {
            "scale": "Over 6.57 million structures and 1.2 billion atoms; DFT energies and forces for polymer interatomic potentials.",
            "unit": "Quantum-labeled atomic cluster configuration",
            "representation": "Elements, coordinates, chain fragments and environment",
            "format": "Large atomistic partitions distributed through official OMol25/OPoly26 instructions",
            "labels": "DFT reference energies, forces and related quantities",
            "tasks": [
              "Atomistic potentials and energy/force prediction",
              "Architecture and environment transfer"
            ],
            "applications": [
              "Add polymer-specific examples to universal atomistic models.",
              "Split by source system to test new architectures or environments."
            ],
            "limitations": [
              "Calculation counts are not unique-polymer chemistry counts.",
              "Keep correlated configurations from a parent system together."
            ],
            "access": "Gated access through Hugging Face, with information submission, accepted conditions and geographic restrictions.",
            "accessDescription": "Gated access through Hugging Face, with information submission, accepted conditions and geographic restrictions.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Configuration",
                "description": "Atomic species and positions"
              },
              {
                "name": "Energy / forces",
                "description": "Quantum reference targets and units"
              },
              {
                "name": "Parent system",
                "description": "Architecture, fragment, solvent and sampling provenance"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://arxiv.org/abs/2512.23117"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://huggingface.co/facebook/OMol25"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "超过657万种结构、12亿个原子；聚合物原子间势的DFT能量与原子力数据。",
          "metrics": [
            {
              "value": "超过657万种结构、12亿个原子",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "小分子和无机体系已有大型量子数据，而聚合物链长、架构和环境变化使其难以直接受益于这些训练集。",
            "problem": "OPoly26 的问题是如何把具有代表性的聚合物局域构型纳入原子模型训练，并检验其对聚合物任务的贡献。",
            "method": "数据由不同单体组成、聚合度、链架构和溶剂环境的聚合物体系中提取原子簇并进行 DFT，形成能量与力等原子级参考信息。",
            "experiments": "研究报告超过 657 万个 DFT 计算、总计约 12 亿原子，并比较加入 OPoly26 前后的模型表现；单簇最多约 360 原子，不是整条工业聚合物链。"
          },
          "dataset": {
            "scale": "超过657万种结构、12亿个原子；聚合物原子间势的DFT能量与原子力数据。",
            "unit": "带量子参考标签的原子簇构型",
            "representation": "元素、三维坐标、链段和环境信息",
            "format": "大型原子级数据分区；下载按官方 OMol25 / OPoly26 指引",
            "labels": "DFT 能量和力等参考量",
            "tasks": [
              "原子势与能量 / 力预测",
              "跨架构与环境迁移"
            ],
            "applications": [
              "为通用原子模型增加聚合物特异训练样本。",
              "按来源体系划分，检验新架构或溶剂环境的泛化。"
            ],
            "limitations": [
              "657 万是构型 / 计算数，不是独立聚合物化学结构数。",
              "同一母体系的近邻构型不能随机散布到训练和测试中。"
            ],
            "access": "限制访问：当前入口需要 Hugging Face 登录、提交信息并接受使用条件，另有地区限制",
            "accessDescription": "限制访问：当前入口需要 Hugging Face 登录、提交信息并接受使用条件，另有地区限制。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "构型",
                "description": "原子种类与三维坐标"
              },
              {
                "name": "能量 / 力",
                "description": "量子参考目标与单位"
              },
              {
                "name": "母体系",
                "description": "架构、链段、溶剂与采样来源"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://arxiv.org/abs/2512.23117"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://huggingface.co/facebook/OMol25"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "10,800 MD simulations and 216,000 snapshots; shear-dependent single-chain nanoparticle morphology.",
          "metrics": [
            {
              "value": "10,800 MD simulations and 216,000 snapshots",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Precursor sequence and flow-dependent intrachain contacts influence nanoparticle morphology.",
            "problem": "The study separates morphology during shear crosslinking from relaxation after shear removal.",
            "method": "Coarse-grained MD samples initial, production and post-crosslinking configurations across chain and shear conditions.",
            "experiments": "The release provides 10,800 simulations and 216,000 snapshots; production and relaxed frames remain correlated by system."
          },
          "dataset": {
            "scale": "10,800 MD simulations and 216,000 snapshots; shear-dependent single-chain nanoparticle morphology.",
            "unit": "Simulation system and its trajectory snapshots counted separately",
            "representation": "Coarse-grained coordinates, connectivity and simulation parameters",
            "format": "Three ZIP archives containing HOOMD-blue GSD trajectories",
            "labels": "Crosslinked morphology, flow conditions and trajectory stage",
            "tasks": [
              "Conformation prediction under shear",
              "Crosslinking-pathway/morphology relationships"
            ],
            "applications": [
              "Compare morphology retention after shear removal.",
              "Study joint precursor and flow control of nanoparticles."
            ],
            "limitations": [
              "Split by simulation system rather than individual snapshots.",
              "Coarse-grained time and length mappings are model-specific."
            ],
            "access": "Public Zenodo configuration archives with loading examples.",
            "accessDescription": "Public Zenodo configuration archives with loading examples.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Precursor / parameters",
                "description": "Chain length, sequence and flow settings"
              },
              {
                "name": "Coordinates / bonds",
                "description": "Particles and topology in GSD"
              },
              {
                "name": "Stage / time",
                "description": "Initial, sheared production and relaxation stages"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d5sm00729a"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/17203738"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "10,800次分子动力学模拟、216,000个快照；剪切条件下的单链纳米粒子形貌。",
          "metrics": [
            {
              "value": "10,800次分子动力学模拟、216,000个快照",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "单链纳米颗粒的最终形状取决于前体序列和交联过程，流场可能改变链内接触与交联形成的路径。",
            "problem": "研究比较在剪切中交联和静置交联的单链纳米颗粒，区分交联过程中形变与撤去剪切后的稳定形貌。",
            "method": "采用粗粒化 MD，在多种链长、前体参数及剪切条件下交联，并分别保存初始、生产阶段和后续静置平衡的构象快照。",
            "experiments": "公开版本包含 10,800 次模拟与 216,000 张形貌快照。两个生产 / 松弛阶段文件来自相关体系，不能作为彼此独立的样本集合来随机拆分。"
          },
          "dataset": {
            "scale": "10,800次分子动力学模拟、216,000个快照；剪切条件下的单链纳米粒子形貌。",
            "unit": "模拟体系与其中的时间快照分层计数",
            "representation": "粗粒化颗粒坐标、连接关系与模拟参数",
            "format": "三个 ZIP 内为 HOOMD-blue GSD 轨迹",
            "labels": "交联形貌、流场条件与对应时间阶段",
            "tasks": [
              "剪切条件下构象预测",
              "交联路径与形貌关系"
            ],
            "applications": [
              "比较撤去剪切前后形貌的保留程度。",
              "研究前体结构与流场如何共同控制单链纳米颗粒。"
            ],
            "limitations": [
              "快照数远大于独立体系数，评估须按模拟体系分组。",
              "粗粒化单位与真实时间、长度的映射不能直接通用。"
            ],
            "access": "Zenodo 公开三组构象压缩包，并提供读取示例",
            "accessDescription": "Zenodo 公开三组构象压缩包，并提供读取示例。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "前体 / 参数",
                "description": "链长、序列和流场设置"
              },
              {
                "name": "坐标 / 连接",
                "description": "GSD 中的粒子与拓扑"
              },
              {
                "name": "阶段 / 时间",
                "description": "初始、剪切生产和松弛阶段"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d5sm00729a"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/17203738"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "3,855 DFT-optimized periodic polymer chains, up to 208 atoms each; atomic structures and band gaps.",
          "metrics": [
            {
              "value": "3,855 DFT-optimized periodic polymer chains, up to 208 atoms each",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Polymer-chain generation must respect bonding, geometry, periodicity and conformational diversity.",
            "problem": "The associated study investigates learned atomic structure generation using optimized periodic-chain data.",
            "method": "DFT-optimized one-dimensional chains provide structures and electronic properties for learned structure generation.",
            "experiments": "The catalog reports 3,855 periodic chains with up to 208 atoms; periodic-chain validity differs from amorphous bulk sampling."
          },
          "dataset": {
            "scale": "3,855 DFT-optimized periodic polymer chains, up to 208 atoms each; atomic structures and band gaps.",
            "unit": "DFT-optimized periodic polymer-chain structure",
            "representation": "Species, periodic cell/chain vectors and coordinates",
            "format": "Khazana structure/property files; file-level access remains unverified",
            "labels": "Optimized geometries and computed electronic properties",
            "tasks": [
              "Atomistic 3D structure generation",
              "Periodic-chain structure/electronic-property learning"
            ],
            "applications": [
              "Develop generators respecting connectivity and periodicity.",
              "Compare geometric quality and electronic-property consistency."
            ],
            "limitations": [
              "Periodic chains, isolated chains and amorphous bulk are not interchangeable.",
              "The release endpoint has returned errors; publication availability does not verify downloads."
            ],
            "access": "Known release endpoint; Khazana download status still needs network verification.",
            "accessDescription": "Known release endpoint; Khazana download status still needs network verification.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Periodic structure",
                "description": "Positions and periodic boundaries"
              },
              {
                "name": "Chemical identity",
                "description": "Chain and repeat-unit identity"
              },
              {
                "name": "Electronic properties",
                "description": "Computed targets for optimized structures"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.chemmater.5c01644"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://khazana.gatech.edu/dataset/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "3,855种DFT优化的周期聚合物链，每种最多208个原子；原子结构与带隙。",
          "metrics": [
            {
              "value": "3,855种DFT优化的周期聚合物链，每种最多208个原子",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "生成真实三维聚合物链不仅需要正确成键，还要满足局部几何、周期边界与长链构象多样性，单纯小分子生成方法难以直接迁移。",
            "problem": "polyChainStructures 对应论文探索学习式原子级结构生成，所需基础是与聚合物重复结构一致的优化周期链数据。",
            "method": "研究整理 DFT 优化的一维周期聚合物链，记录原子结构和电子性质，并以学习框架研究从化学描述到三维结构的生成。",
            "experiments": "目录报告 3,855 条周期链，单条最多约 208 个原子。评估应围绕几何有效性与结构性质开展；这类链结构不等于无定形体相 MD 构象。"
          },
          "dataset": {
            "scale": "3,855种DFT优化的周期聚合物链，每种最多208个原子；原子结构与带隙。",
            "unit": "DFT 优化的周期聚合物链结构",
            "representation": "原子种类、周期晶胞 / 链向量与三维坐标",
            "format": "Khazana 发布的原子结构与性质文件；文件级访问本次未完成验证",
            "labels": "优化结构与带隙等计算性质",
            "tasks": [
              "原子级三维结构生成",
              "周期链结构—电子性质学习"
            ],
            "applications": [
              "开发满足聚合连接与周期性约束的生成模型。",
              "比较结构生成结果的几何质量与电子性质一致性。"
            ],
            "limitations": [
              "周期单链、孤立链与无定形体相的统计性质不同，不能互换。",
              "当前发布入口曾返回超时 / 502，不能据论文开放推断下载已验证。"
            ],
            "access": "发布入口已知；Khazana 文件下载状态仍需实际网络核验",
            "accessDescription": "发布入口已知；Khazana 文件下载状态仍需实际网络核验。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "周期结构",
                "description": "原子坐标与周期边界"
              },
              {
                "name": "化学身份",
                "description": "聚合物链与重复单元关联"
              },
              {
                "name": "电子性质",
                "description": "对应优化结构的计算目标"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.chemmater.5c01644"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://khazana.gatech.edu/dataset/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "18,450 polymer structures; topology-dependent conformations and radius-of-gyration distributions.",
          "metrics": [
            {
              "value": "18,450 polymer structures",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Topology, molecular weight and chemical pattern jointly affect polymer size.",
            "problem": "ToPoRg-18k tests whether Gaussian-chain physics improves GNN extrapolation.",
            "method": "Coarse-grained MD labels gyration moments; GC-GNN couples graph learning with a fitted Gaussian-chain model.",
            "experiments": "Comparisons cover physics-only, GNN and hybrid models under OOD molecular weights and chemical patterns."
          },
          "dataset": {
            "scale": "18,450 polymer structures; topology-dependent conformations and radius-of-gyration distributions.",
            "unit": "Coarse-grained chain with defined topology, mass and chemical pattern",
            "representation": "Graphs, bead attributes, topology classes and conformation statistics",
            "format": "Multiple Python pickle files and associated tabular metadata",
            "labels": "Mean and standard deviation of squared gyration radius",
            "tasks": [
              "Size and distribution-moment prediction",
              "Molecular-weight/sequence OOD transfer"
            ],
            "applications": [
              "Compare physics priors and graph learning under matched transfer splits.",
              "Study fluctuation differences behind similar mean sizes."
            ],
            "limitations": [
              "Do not confuse squared-radius moments with radius itself.",
              "Retain topology, mass and pattern groups for extrapolation tests."
            ],
            "access": "Public Zenodo data; load pickle only from a trusted source and compatible environment.",
            "accessDescription": "Public Zenodo data; load pickle only from a trusted source and compatible environment.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Graph / pattern",
                "description": "Topology and chemical bead labels"
              },
              {
                "name": "Size statistics",
                "description": "Mean and distribution width"
              },
              {
                "name": "Conditions",
                "description": "Mass range and simulation settings"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://pubs.acs.org/mamobx/article-abstract/58/10/4971/3748053/Physics-Guided-Neural-Networks-for-Transferable?redirectedFrom=fulltext"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/13619701"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "18,450种聚合物结构；拓扑相关构象与回转半径分布。",
          "metrics": [
            {
              "value": "18,450种聚合物结构",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物尺寸受到拓扑、分子量与化学模式共同控制，模型在一种分子量或序列上训练后未必能外推到其他条件。",
            "problem": "ToPoRg-18k 用于研究将高斯链理论与 GNN 结合，是否能提高对未见分子量和化学模式的预测迁移能力。",
            "method": "作者通过粗粒化 MD 采样多架构、多分子量与不同溶剂偏好模式，记录平方回转半径的均值和分布宽度；GC-GNN 将可拟合物理模型与图网络连接。",
            "experiments": "论文在 18,450 条聚合物上比较纯物理、纯 GNN 与混合模型，重点是 OOD 分子量和化学模式。性能还受不同拓扑偏离理想高斯链假设的程度影响。"
          },
          "dataset": {
            "scale": "18,450种聚合物结构；拓扑相关构象与回转半径分布。",
            "unit": "具有特定拓扑、分子量与化学模式的粗粒化链",
            "representation": "网络图、颗粒属性、拓扑类别及构象统计",
            "format": "多个 Python pickle 文件及配套 CSV / 元数据",
            "labels": "平方回转半径均值与分布标准差",
            "tasks": [
              "尺寸及分布矩预测",
              "分子量 / 序列 OOD 迁移"
            ],
            "applications": [
              "把物理先验与图学习在同一迁移划分上比较。",
              "研究相同平均尺寸背后的构象涨落差异。"
            ],
            "limitations": [
              "标签是平方回转半径的统计矩，不能和回转半径本身混用。",
              "应保留拓扑、分子量和模式分组，随机划分不能替代外推测试。"
            ],
            "access": "Zenodo 公开分卷数据；加载 pickle 前需确认来源可信及环境兼容",
            "accessDescription": "Zenodo 公开分卷数据；加载 pickle 前需确认来源可信及环境兼容。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "图 / 模式",
                "description": "拓扑与颗粒化学标记"
              },
              {
                "name": "尺寸统计",
                "description": "均值与分布宽度"
              },
              {
                "name": "条件",
                "description": "分子量区间与模拟参数"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://pubs.acs.org/mamobx/article-abstract/58/10/4971/3748053/Physics-Guided-Neural-Networks-for-Transferable?redirectedFrom=fulltext"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/13619701"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Over 50,000 conformations, averaging approximately 2,000 atoms each; 3D polymer structure generation.",
          "metrics": [
            {
              "value": "Over 50,000 conformations, averaging approximately 2,000 atoms each",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Thousand-atom polymer conformations challenge small-molecule and protein generators.",
            "problem": "PolyConf builds an MD benchmark and generates full chains from repeat-unit conformations.",
            "method": "An autoregressive model generates local conformations; diffusion predicts orientation transformations for full-chain assembly.",
            "experiments": "The polymer benchmark compares conformation generators; over fifty thousand conformations are not fifty thousand unique chemistries."
          },
          "dataset": {
            "scale": "Over 50,000 conformations, averaging approximately 2,000 atoms each; 3D polymer structure generation.",
            "unit": "One 3D conformation, with multiple conformations per chemistry",
            "representation": "Chemical graphs, atomic positions and repeat-unit relationships",
            "format": "Author-preprocessed data and the user-selected Hugging Face mirror; inspect its loading instructions",
            "labels": "MD-sampled geometries averaging roughly two thousand atoms",
            "tasks": [
              "Conditional conformation generation",
              "Local-to-global geometric assembly"
            ],
            "applications": [
              "Compare conformation validity, coverage and diversity.",
              "Generate candidate starting structures before physical relaxation."
            ],
            "limitations": [
              "Split by polymer identity rather than snapshots.",
              "Check mirror conversions against author samples, units and splits."
            ],
            "access": "The catalog points to a Hugging Face mirror; original author code remains a separate source.",
            "accessDescription": "The catalog points to a Hugging Face mirror; original author code remains a separate source.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Chemical structure",
                "description": "Atoms, bonds and repeat-unit relationships"
              },
              {
                "name": "3D coordinates",
                "description": "MD or generated geometry"
              },
              {
                "name": "Split / identity",
                "description": "Link conformations belonging to one polymer"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://arxiv.org/abs/2504.08859"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://huggingface.co/datasets/liuganghuggingface/polyconf"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/FanmengWang/PolyConf"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "Repeat units",
            "Local conformations",
            "Diffusion assembly",
            "Full-chain conformation"
          ]
        },
        "zh-CN": {
          "summary": "超过5万种构象，平均每种约2,000个原子；聚合物三维结构生成。",
          "metrics": [
            {
              "value": "超过5万种构象，平均每种约2,000个原子",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物构象通常包含上千原子和重复的局部结构，小分子或蛋白质构象生成器难以同时处理其规模与重复单元连接。",
            "problem": "PolyConf 希望从重复单元出发高效生成完整链构象，并建立专门的 MD 构象基准，使模型能比较几何质量与多样性。",
            "method": "方法先用自回归模型生成局部重复单元构象，再通过扩散模型学习局部单元的旋转与组装，形成完整聚合物链的三维结构。",
            "experiments": "论文在专门构建的聚合物构象数据上对比已有生成方法，报告更好的构象生成表现。目录的五万余条是构象，不是五万种独立聚合物化学结构。"
          },
          "dataset": {
            "scale": "超过5万种构象，平均每种约2,000个原子；聚合物三维结构生成。",
            "unit": "聚合物的一个三维构象；同一结构可有多个构象",
            "representation": "聚合物化学图、原子三维坐标与重复单元关系",
            "format": "作者预处理数据与用户指定的 Hugging Face 镜像；读取格式需按镜像说明确认",
            "labels": "MD 采样的三维构象，平均约两千原子",
            "tasks": [
              "条件构象生成",
              "局部到整体几何组装"
            ],
            "applications": [
              "比较生成构象的有效性、覆盖和多样性。",
              "为后续分子模拟提供候选初始结构，再做物理松弛。"
            ],
            "limitations": [
              "按聚合物身份划分而非按快照随机划分，避免同结构泄漏。",
              "镜像可能有格式转换，应与作者版本核对样本、单位及划分。"
            ],
            "access": "目录链接已改为 Hugging Face 镜像；原始作者代码另列为来源",
            "accessDescription": "目录链接已改为 Hugging Face 镜像；原始作者代码另列为来源。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "化学结构",
                "description": "原子、键与重复单元关系"
              },
              {
                "name": "三维坐标",
                "description": "MD 或生成构象的几何"
              },
              {
                "name": "划分 / 标识",
                "description": "连接同一聚合物的多个构象"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://arxiv.org/abs/2504.08859"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://huggingface.co/datasets/liuganghuggingface/polyconf"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/FanmengWang/PolyConf"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "重复单元",
            "局部构象生成",
            "扩散方向组装",
            "完整链构象"
          ]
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
      },
      "detail": {
        "en": {
          "summary": "1,342 polymer chains across six topologies; coarse-grained conformations and radii of gyration.",
          "metrics": [
            {
              "value": "1,342 polymer chains across six topologies",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Distinct topologies can share similar solution sizes yet differ dynamically.",
            "problem": "The study learns topology–size relationships for target-conditioned architectural design.",
            "method": "Graph-based variational autoencoding learns six topology classes and validates generated target sizes through simulation.",
            "experiments": "Property-guided generation and simulation validation use 1,342 chain graphs rather than a large atomistic snapshot corpus."
          },
          "dataset": {
            "scale": "1,342 polymer chains across six topologies; coarse-grained conformations and radii of gyration.",
            "unit": "Coarse-grained chain graph and size statistics",
            "representation": "Linear, cyclic, star, branched, comb and dendrimer graphs",
            "format": "rg2.pickle and rg2_SMILES.csv",
            "labels": "Squared gyration radius and topology descriptors",
            "tasks": [
              "Topology-conditioned generation",
              "Target-size inverse design"
            ],
            "applications": [
              "Study topology effects at comparable molecular weight.",
              "Use an interpretable small graph-generation benchmark."
            ],
            "limitations": [
              "A coarse-grained graph is not an atomistic repeat-unit graph.",
              "Check overlap and versions against the later ToPoRg-18k study."
            ],
            "access": "Public Zenodo pickle and CSV files.",
            "accessDescription": "Public Zenodo pickle and CSV files.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Topology graph",
                "description": "Nodes, edges and architecture class"
              },
              {
                "name": "Size",
                "description": "Squared gyration radius"
              },
              {
                "name": "Generation parameters",
                "description": "Graph construction and simulation conditions"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41524-024-01328-0"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/10672434"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "1,342条聚合物链、6类拓扑；粗粒化构象与回转半径。",
          "metrics": [
            {
              "value": "1,342条聚合物链、6类拓扑",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "不同链拓扑可以形成相似的溶液尺寸，却具有不同的动力学和流变行为；线性序列表示不足以完整表达这种差异。",
            "problem": "研究希望学习拓扑与尺寸之间的关系，并从目标回转半径反向设计复杂支化、环状等链架构。",
            "method": "ToPoRg-1342 使用粗粒化模拟建立六类拓扑的图结构与尺寸标签；变分自编码器在连续潜空间中生成新拓扑，再以分子模拟检验目标尺寸。",
            "experiments": "论文在 1,342 条链上进行属性引导生成，并比较形状相近但拓扑不同体系的行为。这里的规模是链图记录，不是百万级原子快照库。"
          },
          "dataset": {
            "scale": "1,342条聚合物链、6类拓扑；粗粒化构象与回转半径。",
            "unit": "粗粒化链图与对应尺寸统计",
            "representation": "线性、环状、星形、支化、梳形和树枝状图",
            "format": "rg2.pickle 与 rg2_SMILES.csv",
            "labels": "平方回转半径与拓扑描述信息",
            "tasks": [
              "拓扑条件生成",
              "尺寸目标逆向设计"
            ],
            "applications": [
              "研究拓扑变化对相同分子量下链尺寸的作用。",
              "作为图生成模型的可解释小规模基准。"
            ],
            "limitations": [
              "粗粒化图不是化学重复单元的原子级图。",
              "与 ToPoRg-18k 有研究继承关系，应检查重叠与版本。"
            ],
            "access": "Zenodo 公开 pickle 与 CSV 文件",
            "accessDescription": "Zenodo 公开 pickle 与 CSV 文件。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "拓扑图",
                "description": "节点、边与架构类别"
              },
              {
                "name": "尺寸",
                "description": "平方回转半径"
              },
              {
                "name": "生成参数",
                "description": "图的构建及模拟条件"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41524-024-01328-0"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/10672434"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "5,962 polymer–lithium salt systems; MD trajectories and ion transport properties of polymer electrolytes.",
          "metrics": [
            {
              "value": "5,962 polymer–lithium salt systems",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Large electrolyte trajectories are often reduced to a few published summary values.",
            "problem": "HTP-MD connects trajectories, system descriptions and cloud analysis for reusable simulations.",
            "method": "A web application organizes trajectories and extracted/predicted properties for 5,962 polymer–lithium-salt systems.",
            "experiments": "The paper demonstrates sharing and automated analysis; trajectory frames and transport quantities remain correlated by system."
          },
          "dataset": {
            "scale": "5,962 polymer–lithium salt systems; MD trajectories and ion transport properties of polymer electrolytes.",
            "unit": "Polymer–lithium-salt system and associated trajectory",
            "representation": "Polymer/electrolyte composition and atomistic time series",
            "format": "Trajectory and property exports through a cloud application",
            "labels": "MD-derived ion-transport and structural information",
            "tasks": [
              "Trajectory reanalysis",
              "Electrolyte transport modeling"
            ],
            "applications": [
              "Compare ion motion and structural context across matrices.",
              "Validate new transport analyses on shared trajectories."
            ],
            "limitations": [
              "Separate trajectories, extracted properties and predictions.",
              "Downloads use a dynamic app; full transfer is unverified and the release states a noncommercial license."
            ],
            "access": "Officially downloadable within HTP-MD; bulk file transfer remains unverified.",
            "accessDescription": "Officially downloadable within HTP-MD; bulk file transfer remains unverified.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Composition",
                "description": "Polymer, lithium salt and system settings"
              },
              {
                "name": "Trajectory",
                "description": "Coordinates and time sampling"
              },
              {
                "name": "Transport property",
                "description": "Dynamical quantities extracted from trajectories"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1063/5.0160937"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://data.matr.io/htp/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://www.htpmd.matr.io/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "5,962种聚合物–锂盐体系；聚合物电解质的分子动力学轨迹与离子传输性质。",
          "metrics": [
            {
              "value": "5,962种聚合物–锂盐体系",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "高通量聚合物电解质 MD 的原始轨迹很大，通常只发表少数性质汇总值，限制了后续研究者重新分析运动与输运机制。",
            "problem": "HTP-MD 平台希望把轨迹、体系描述与性质分析连接起来，让研究者以云端工具检索和重新计算高通量模拟结果。",
            "method": "工作组织 5,962 个聚合物—锂盐体系的 MD 数据，在网页应用中提供提取性质、预测结果与轨迹相关分析，并配合开放的软件工具。",
            "experiments": "论文展示数据共享与自动分析流程，而非为每个体系额外做实验。单一体系的多个时间点及不同输运量存在关联，复用时应保留轨迹来源。"
          },
          "dataset": {
            "scale": "5,962种聚合物–锂盐体系；聚合物电解质的分子动力学轨迹与离子传输性质。",
            "unit": "聚合物—锂盐模拟体系及其轨迹",
            "representation": "聚合物、电解质组成及原子级时间序列",
            "format": "云端应用中的轨迹与性质导出；不是只有一张总表",
            "labels": "MD 衍生的离子输运及结构信息",
            "tasks": [
              "轨迹再分析",
              "电解质输运性质建模"
            ],
            "applications": [
              "比较不同聚合物基体的离子运动与结构关联。",
              "在相同原始轨迹上验证新的输运分析方法。"
            ],
            "limitations": [
              "原始轨迹、提取量与模型预测应区分，不能混作独立标签。",
              "下载需在动态应用中操作；本次未完成全量传输，发布页注明非商业许可。"
            ],
            "access": "官方说明可在 HTP-MD 应用内下载；文件级批量传输状态待验证",
            "accessDescription": "官方说明可在 HTP-MD 应用内下载；文件级批量传输状态待验证。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "组成",
                "description": "聚合物、锂盐和体系设置"
              },
              {
                "name": "轨迹",
                "description": "坐标及时间采样信息"
              },
              {
                "name": "输运性质",
                "description": "由轨迹提取的动力学量"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1063/5.0160937"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://data.matr.io/htp/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://www.htpmd.matr.io/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "7,680 single-chain nanoparticles; polymer sequence, topology, and morphology from coarse-grained simulations.",
          "metrics": [
            {
              "value": "7,680 single-chain nanoparticles",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Sequence patterning can alter nanoparticle morphology beyond average composition.",
            "problem": "The study links precursor sequence, crosslink topology and final morphology.",
            "method": "Coarse-grained simulations vary precursor patterns and reaction parameters before intrachain crosslinking.",
            "experiments": "The repository summarizes 7,680 nanoparticles with scripts and examples; full configurations are distributed separately."
          },
          "dataset": {
            "scale": "7,680 single-chain nanoparticles; polymer sequence, topology, and morphology from coarse-grained simulations.",
            "unit": "Crosslinked single-chain nanoparticle",
            "representation": "Coarse-grained sequence, crosslink topology and morphology descriptors",
            "format": "SCNP_dataset.csv, sequence files and example LAMMPS inputs",
            "labels": "Simulation-derived morphology and size information",
            "tasks": [
              "Sequence–topology–morphology modeling",
              "Crosslink-condition sensitivity analysis"
            ],
            "applications": [
              "Evaluate sequence effects beyond component fractions.",
              "Predict nanoparticle size and shape from topology descriptors."
            ],
            "limitations": [
              "Summary properties and complete coordinates are different resources.",
              "Group repeated precursor simulations; the release specifies CC BY-NC."
            ],
            "access": "Public summary data; full configurations are distributed separately.",
            "accessDescription": "Public summary data; full configurations are distributed separately.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Precursor sequence",
                "description": "Composition and pattern of reactive sites"
              },
              {
                "name": "Crosslink graph",
                "description": "Intrachain connectivity"
              },
              {
                "name": "Morphology",
                "description": "Descriptors derived from configurations"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acspolymersau.3c00007"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/webbtheosim/scnp_public"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "7,680个单链纳米粒子；粗粒化模拟的聚合物序列、拓扑与形貌。",
          "metrics": [
            {
              "value": "7,680个单链纳米粒子",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "单链纳米颗粒的结构既取决于交联密度，也取决于可交联位点在前体序列中的排列；平均组成无法完整描述这些差异。",
            "problem": "研究希望区分前体序列、交联拓扑与最终形貌之间的关系，为可控单链纳米颗粒设计提供模型体系。",
            "method": "作者以粗粒化模型系统改变前体序列和反应参数，模拟链内交联，整理所得纳米颗粒的元数据和形貌派生性质。",
            "experiments": "公开仓库记录 7,680 个纳米颗粒的汇总信息，并给出模拟脚本与若干构型例子；完整形貌构型因体积原因单独分发。"
          },
          "dataset": {
            "scale": "7,680个单链纳米粒子；粗粒化模拟的聚合物序列、拓扑与形貌。",
            "unit": "交联后的单链纳米颗粒",
            "representation": "粗粒化序列、交联拓扑与形貌描述",
            "format": "SCNP_dataset.csv、序列文件与 LAMMPS 示例输入",
            "labels": "模拟派生的形貌 / 尺寸信息",
            "tasks": [
              "序列—拓扑—形貌建模",
              "交联条件敏感性分析"
            ],
            "applications": [
              "评估序列排列而非只有组分比例对形貌的贡献。",
              "用图描述符预测交联颗粒尺寸与形状。"
            ],
            "limitations": [
              "汇总性质表与全量坐标不是同一个下载资源。",
              "来自相同前体的多次模拟应分组处理；内容注明 CC BY-NC。"
            ],
            "access": "汇总数据公开；完整构型另行分发，使用前核对所需层级",
            "accessDescription": "汇总数据公开；完整构型另行分发，使用前核对所需层级。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "前体序列",
                "description": "可反应位点的组成与排列"
              },
              {
                "name": "交联图",
                "description": "链内形成的连接关系"
              },
              {
                "name": "形貌指标",
                "description": "由模拟构型计算的描述量"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acspolymersau.3c00007"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/webbtheosim/scnp_public"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "1,138 homopolymers and 15 computed properties in the 2022 study; automated polymer molecular dynamics.",
          "metrics": [
            {
              "value": "1,138 homopolymers and 15 computed properties in the 2022 study",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Manual polymer MD setup and equilibration are costly and inconsistent.",
            "problem": "RadonPy automates structure-to-amorphous-system construction and property calculation with quality checks.",
            "method": "Python workflows connect conformers, parameterization, packing, equilibration and property calculations through MD and quantum tools.",
            "experiments": "The 2022 study covers 1,138 homopolymers and fifteen properties; the current PI1070.csv release has a different subset count."
          },
          "dataset": {
            "scale": "1,138 homopolymers and 15 computed properties in the 2022 study; automated polymer molecular dynamics.",
            "unit": "Homopolymer simulation system, separating successful subsets from study totals",
            "representation": "Repeat-unit SMILES, atomistic systems and simulation metadata",
            "format": "Python simulation platform and data/PI1070.csv property table",
            "labels": "All-atom classical MD properties with quantum calculations for some electronic quantities",
            "tasks": [
              "Automated property calculation",
              "Simulation quality and transfer studies"
            ],
            "applications": [
              "Generate consistent property datasets for a chemical family.",
              "Study systematic simulation/experiment differences."
            ],
            "limitations": [
              "Versions, failed samples and release subsets affect counts.",
              "Force field, length, temperature and equilibration govern comparability."
            ],
            "access": "Public code and a property subset; later large-scale data are available through PolyOmics.",
            "accessDescription": "Public code and a property subset; later large-scale data are available through PolyOmics.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Repeat unit",
                "description": "Input chemical structure"
              },
              {
                "name": "Properties",
                "description": "Calculated result and unit"
              },
              {
                "name": "Simulation conditions",
                "description": "Force field, system and equilibration context"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41524-022-00906-4"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/RadonPy/RadonPy"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/RadonPy/RadonPy/blob/develop/data/PI1070.csv"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "2022年研究包含1,138种均聚物、15项计算性质；自动化聚合物分子动力学。",
          "metrics": [
            {
              "value": "2022年研究包含1,138种均聚物、15项计算性质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "手工构造与平衡聚合物 MD 体系耗时，并且不同操作者的设置差异会影响大规模性质数据的一致性。",
            "problem": "RadonPy 将自动化计算作为核心任务：从化学结构建立无定形体系，并在质量检查后批量获得可用于信息学的性质。",
            "method": "开源 Python 工作流连接构象处理、力场参数化、体系构建、平衡与性质计算，调用 MD 与量子化学工具，并保留模拟上下文。",
            "experiments": "2022 论文研究 1,138 种均聚物和 15 项性质，并对照可用实验数据。当前仓库另明确链接 PI1070.csv，实际公开子集规模与论文尝试计算总量不同。"
          },
          "dataset": {
            "scale": "2022年研究包含1,138种均聚物、15项计算性质；自动化聚合物分子动力学。",
            "unit": "均聚物模拟体系；成功计算与原始研究总量分开统计",
            "representation": "重复单元 SMILES、原子级体系与模拟元数据",
            "format": "Python 计算平台；data/PI1070.csv 性质文件",
            "labels": "全原子经典 MD 计算性质，部分电子量涉及量子计算",
            "tasks": [
              "自动化物性计算",
              "模拟数据质量与迁移研究"
            ],
            "applications": [
              "用统一协议生成某个化学家族的性质库。",
              "研究模拟标签与实验性质的系统偏差。"
            ],
            "limitations": [
              "不同版本、失败样品排除与公开子集影响计数。",
              "力场、链长、温度与平衡质量共同决定标签的可比性。"
            ],
            "access": "公开代码及性质子集；大规模后续数据另见 PolyOmics",
            "accessDescription": "公开代码及性质子集；大规模后续数据另见 PolyOmics。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "重复单元",
                "description": "输入化学结构"
              },
              {
                "name": "性质",
                "description": "计算结果及单位"
              },
              {
                "name": "模拟条件",
                "description": "力场、体系和平衡信息"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41524-022-00906-4"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/RadonPy/RadonPy"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/RadonPy/RadonPy/blob/develop/data/PI1070.csv"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "1,073 polymers and related materials, with 4,292 DFT calculations; crystal structures, dielectric properties, and band gaps.",
          "metrics": [
            {
              "value": "1,073 polymers and related materials, with 4,292 DFT calculations",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Dielectric and electronic screening needs geometries with consistent first-principles labels.",
            "problem": "The data paper links structures, dielectric response and band gaps for accelerated design.",
            "method": "DFT calculations produce structures and electronic/dielectric properties, with multiple calculations per material.",
            "experiments": "The release reports 1,073 materials and 4,292 calculations; calculation and material counts must remain distinct."
          },
          "dataset": {
            "scale": "1,073 polymers and related materials, with 4,292 DFT calculations; crystal structures, dielectric properties, and band gaps.",
            "unit": "Material system and associated DFT calculation counted separately",
            "representation": "Atomistic structures and periodic-system descriptors",
            "format": "Khazana structure/property files, with download access not yet verified",
            "labels": "DFT dielectric properties, band gaps and related quantities",
            "tasks": [
              "Dielectric/electronic-property regression",
              "First-principles surrogate modeling"
            ],
            "applications": [
              "Build a small electronic-property benchmark with clear provenance.",
              "Compare representations for band-gap and dielectric prediction."
            ],
            "limitations": [
              "Inspect composition when selecting purely organic polymers.",
              "Group multiple calculations or structures of the same material."
            ],
            "access": "Officially released through Khazana; endpoint errors do not establish permanent data loss.",
            "accessDescription": "Officially released through Khazana; endpoint errors do not establish permanent data loss.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Material / structure",
                "description": "Composition, positions and periodicity"
              },
              {
                "name": "Electronic / dielectric target",
                "description": "Calculated quantity and unit"
              },
              {
                "name": "Calculation provenance",
                "description": "Method, geometry and reference"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/sdata201612"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://khazana.gatech.edu/dataset/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "1,073种聚合物及相关材料、4,292项DFT计算；晶体结构、介电性质与带隙。",
          "metrics": [
            {
              "value": "1,073种聚合物及相关材料、4,292项DFT计算",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "介电与电子材料筛选需要结构和统一计算级别的性质，实验数据库难以同时提供原子几何与可直接比较的第一性原理标签。",
            "problem": "该数据论文建立面向加速材料设计的聚合物及相关体系计算集，使结构、介电响应和带隙之间的关系可以被系统学习。",
            "method": "作者对不同聚合物及相关材料进行 DFT 计算，记录结构和电子、介电性质；同一材料可能对应多个计算条目。",
            "experiments": "论文报告 1,073 种材料和 4,292 次 DFT 计算。这个数量关系说明计算记录不能直接当独立材料数，使用时应核对计算方法及几何的对应关系。"
          },
          "dataset": {
            "scale": "1,073种聚合物及相关材料、4,292项DFT计算；晶体结构、介电性质与带隙。",
            "unit": "材料体系与对应 DFT 计算分别统计",
            "representation": "原子结构与周期体系描述",
            "format": "Khazana 发布的结构与性质文件，当前下载链路未完成验证",
            "labels": "DFT 介电性质、带隙与相关计算量",
            "tasks": [
              "介电与电子性质回归",
              "第一性原理代理模型"
            ],
            "applications": [
              "建立小规模、来源明确的电子性质基准。",
              "比较结构表示对带隙与介电响应建模的差别。"
            ],
            "limitations": [
              "数据还含相关材料，筛选纯有机聚合物时需要检查组成。",
              "相同材料的多个计算或结构需分组，不能随机形成重复测试。"
            ],
            "access": "官方发布入口为 Khazana；本次不把页面错误解释为数据已永久失效",
            "accessDescription": "官方发布入口为 Khazana；本次不把页面错误解释为数据已永久失效。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "材料 / 结构",
                "description": "组成、原子坐标与周期性"
              },
              {
                "name": "电子 / 介电量",
                "description": "计算目标与单位"
              },
              {
                "name": "计算出处",
                "description": "对应方法、结构与来源"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/sdata201612"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://khazana.gatech.edu/dataset/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "1,818 homopolymer–solvent and 270 copolymer–solvent combinations; polymer solubility classification.",
          "metrics": [
            {
              "value": "1,818 homopolymer–solvent and 270 copolymer–solvent combinations",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Selective dissolution supports processing and plastic separation, but copolymer behavior is difficult to infer.",
            "problem": "PolySol compares descriptors, classical classifiers and graph models for homo- and copolymer solubility.",
            "method": "Hand-curated handbook labels support separate datasets, roughly 38 model configurations and SHAP analysis.",
            "experiments": "There are 1,818 homopolymer and 270 copolymer pairs; labels describe solubility classes rather than continuous concentrations."
          },
          "dataset": {
            "scale": "1,818 homopolymer–solvent and 270 copolymer–solvent combinations; polymer solubility classification.",
            "unit": "Polymer–solvent pair",
            "representation": "Polymer/solvent structures and copolymer composition",
            "format": "CSV and pickle tables with training scripts",
            "labels": "Manually curated solubility classes",
            "tasks": [
              "Solubility classification",
              "Homo/copolymer representation comparison"
            ],
            "applications": [
              "Screen solvents for selective dissolution.",
              "Compare copolymer encodings with fingerprints."
            ],
            "limitations": [
              "Do not extrapolate labels to arbitrary temperatures and concentrations.",
              "Use polymer- or solvent-held-out splits for new-entity tests."
            ],
            "access": "Public Zenodo and author repository release.",
            "accessDescription": "Public Zenodo and author repository release.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure pair",
                "description": "Polymer and solvent representations"
              },
              {
                "name": "Composition",
                "description": "Comonomers and fractions"
              },
              {
                "name": "Solubility label",
                "description": "Class assigned by the source"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d4dd00290c"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/14376749"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/cstubb/PolySol"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "1,818组均聚物–溶剂组合、270组共聚物–溶剂组合；聚合物溶解性分类。",
          "metrics": [
            {
              "value": "1,818组均聚物–溶剂组合、270组共聚物–溶剂组合",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "选择性溶解可用于加工和混合塑料分离，但均聚物和共聚物的溶解行为不能仅按单体直觉判断。",
            "problem": "PolySol 比较结构描述符、传统分类器与图网络对均聚物和共聚物溶解性的预测，检验共聚组成表示的作用。",
            "method": "作者人工整理 Polymer Handbook 中的溶解性，分别建立均聚物与二元共聚物数据，提供约 38 个模型的训练、分析与 SHAP 解释流程。",
            "experiments": "数据包含 1,818 个均聚物—溶剂与 270 个共聚物—溶剂组合，另提供选择性溶剂筛选代码。标签是特定资料中的溶解性分类，不是连续溶解度。"
          },
          "dataset": {
            "scale": "1,818组均聚物–溶剂组合、270组共聚物–溶剂组合；聚合物溶解性分类。",
            "unit": "聚合物—溶剂组合",
            "representation": "聚合物、溶剂结构与共聚组成",
            "format": "data/csvs 与 data/pkls；配套训练脚本",
            "labels": "人工整理的溶解性类别",
            "tasks": [
              "溶解性分类",
              "均聚 / 共聚表示比较"
            ],
            "applications": [
              "筛选能选择性溶解某组分的溶剂候选。",
              "比较共聚比例表示与传统分子指纹。"
            ],
            "limitations": [
              "不同来源对可溶的条件和定义可能不同，不能无条件外推到任意温度浓度。",
              "测试新聚合物或新溶剂应采用对应分组划分。"
            ],
            "access": "Zenodo 与作者仓库公开数据和模型代码",
            "accessDescription": "Zenodo 与作者仓库公开数据和模型代码。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构对",
                "description": "聚合物与溶剂表示"
              },
              {
                "name": "组成",
                "description": "共聚单元及比例"
              },
              {
                "name": "溶解标签",
                "description": "来源资料中的分类"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d4dd00290c"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/14376749"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/cstubb/PolySol"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "364 SAXS curves across four polymer classes and six nanophases; diblock copolymer phase identification.",
          "metrics": [
            {
              "value": "364 SAXS curves across four polymer classes and six nanophases",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Backgrounds, broadened peaks and chemistry differences complicate SAXS phase identification.",
            "problem": "The work seeks physics-informed phase identification across different block-copolymer chemistries.",
            "method": "Labeled SAXS data and copolymer metadata support mixed-system cross-validation and held-out-chemistry tests in R/C++.",
            "experiments": "The benchmark covers 364 curves and six phases; mixed five-fold and new-chemistry protocols test different generalization regimes."
          },
          "dataset": {
            "scale": "364 SAXS curves across four polymer classes and six nanophases; diblock copolymer phase identification.",
            "unit": "SAXS curve and corresponding specimen",
            "representation": "Scattering-vector/intensity curves and copolymer descriptions",
            "format": "Experimental data with R and C++ analysis code",
            "labels": "Experimental phase class and copolymer identity",
            "tasks": [
              "Nanophase classification",
              "Cross-chemistry transfer"
            ],
            "applications": [
              "Compare physical features and direct curve learning.",
              "Assess phase recognition for unseen chemistry."
            ],
            "limitations": [
              "Keep near-duplicate specimen curves together.",
              "Experimental labels and mixed-phase curves need careful interpretation."
            ],
            "access": "Public data and reproduction scripts for different generalization settings.",
            "accessDescription": "Public data and reproduction scripts for different generalization settings.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "SAXS curve",
                "description": "Scattering vector and intensity"
              },
              {
                "name": "Copolymer",
                "description": "Chemistry and specimen metadata"
              },
              {
                "name": "Phase label",
                "description": "Six structural classes"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/pol.20241063"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/UncertaintyQuantification/automated_polymer_phase_identification"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "364条SAXS曲线、4类聚合物、6种纳米相；二嵌段共聚物相结构识别。",
          "metrics": [
            {
              "value": "364条SAXS曲线、4类聚合物、6种纳米相",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "SAXS 曲线可反映嵌段共聚物纳米相，但背景、峰展宽和化学体系差异使人工判相和跨材料迁移都较困难。",
            "problem": "研究希望将相结构的物理特征与机器学习结合，在多个嵌段体系之间进行自动判相，而不只记忆某一化学体系的曲线。",
            "method": "作者整理带相标签的实验 SAXS 曲线和共聚物信息，提供基于 R / C++ 的建模流程，并同时实现混合体系交叉验证与新化学体系测试。",
            "experiments": "数据包含四类聚合物的 364 条曲线、六种纳米相。仓库明确区分五折混合训练测试与新化学身份预测，二者回答的泛化问题不同。"
          },
          "dataset": {
            "scale": "364条SAXS曲线、4类聚合物、6种纳米相；二嵌段共聚物相结构识别。",
            "unit": "一条 SAXS 曲线及其对应样品",
            "representation": "散射矢量—强度曲线与共聚物描述",
            "format": "data 目录中的实验数据；R 与 C++ 分析脚本",
            "labels": "实验相类别及共聚物身份",
            "tasks": [
              "纳米相分类",
              "跨化学体系迁移"
            ],
            "applications": [
              "比较物理特征与直接曲线学习的判相能力。",
              "评价新化学体系上的相识别可靠性。"
            ],
            "limitations": [
              "同一样品的近重复曲线应放同一划分。",
              "相标记依赖实验和人工解释；异常或混相曲线不可强行等同纯相。"
            ],
            "access": "公开数据与复现代码，含不同泛化场景的脚本",
            "accessDescription": "公开数据与复现代码，含不同泛化场景的脚本。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "SAXS 曲线",
                "description": "散射矢量与强度"
              },
              {
                "name": "共聚物",
                "description": "化学体系及样品信息"
              },
              {
                "name": "相标签",
                "description": "六种结构类别"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://onlinelibrary.wiley.com/doi/full/10.1002/pol.20241063"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/UncertaintyQuantification/automated_polymer_phase_identification"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "30 polymers and 45 solvents; experimental solubility, turbidity, and solution-processing data.",
          "metrics": [
            {
              "value": "30 polymers and 45 solvents",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Solubility depends on concentration and temperature, beyond binary labels.",
            "problem": "Controlled turbidity data support concentration- and temperature-dependent solubility modeling.",
            "method": "Crystal16 turbidity cycles cover 30 polymers and 45 solvents; processed cooling data and raw-data instructions are released.",
            "experiments": "Modeling uses derived condition-aware labels; the full polymer-by-solvent Cartesian product is not necessarily measured."
          },
          "dataset": {
            "scale": "30 polymers and 45 solvents; experimental solubility, turbidity, and solution-processing data.",
            "unit": "Polymer–solvent–concentration–temperature observation",
            "representation": "Polymer/solvent SMILES, concentration and temperature",
            "format": "crystal16_data.csv, structure CSVs and Unprocessed_Data",
            "labels": "Turbidity measurements and derived solubility behavior",
            "tasks": [
              "Condition-aware solubility prediction",
              "Turbidity processing"
            ],
            "applications": [
              "Select concentration/temperature windows for processing.",
              "Compare structural and condition effects."
            ],
            "limitations": [
              "Cooling and heating paths may differ.",
              "Split by system rather than correlated temperature points."
            ],
            "access": "Public processed tables, structure tables and raw-data directory.",
            "accessDescription": "Public processed tables, structure tables and raw-data directory.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure pair",
                "description": "Polymer and solvent identity"
              },
              {
                "name": "Conditions",
                "description": "Concentration, temperature and cycle direction"
              },
              {
                "name": "Observation / label",
                "description": "Raw turbidity and processed outcomes"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.jpcb.4c06500"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/mona2442/Polymer-Solubility-Data_Crystal16"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "30种聚合物、45种溶剂；实验溶解性、浊度与溶液加工数据。",
          "metrics": [
            {
              "value": "30种聚合物、45种溶剂",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物溶解性取决于浓度和温度，简单的可溶 / 不溶标签不能描述升降温过程中出现的浑浊与澄清行为。",
            "problem": "该研究用受控浊度测量构建条件相关数据，研究模型能否从聚合物与溶剂信息预测不同浓度、温度下的溶解行为。",
            "method": "使用 Crystal16 测量聚合物—溶剂体系的浊度循环，整理 30 种聚合物和 45 种溶剂；公开冷却过程处理后的数据及原始数据处理说明。",
            "experiments": "论文建立条件相关的 ML 模型。复现时应区分原始透光信号、处理出的相变信息与最终学习标签，不能把 30×45 直接当作已测组合数。"
          },
          "dataset": {
            "scale": "30种聚合物、45种溶剂；实验溶解性、浊度与溶液加工数据。",
            "unit": "特定聚合物—溶剂—浓度—温度观测",
            "representation": "聚合物与溶剂 SMILES、浓度和温度",
            "format": "crystal16_data.csv、结构 CSV 与 Unprocessed_Data",
            "labels": "浊度测量及处理得到的溶解行为",
            "tasks": [
              "条件相关溶解性预测",
              "浊度数据处理"
            ],
            "applications": [
              "为溶液加工选择浓度与温度窗口。",
              "比较结构与实验条件对溶解性的贡献。"
            ],
            "limitations": [
              "冷却与升温路径可能不同，必须保持循环方向信息。",
              "同体系的温度序列高度相关，应按体系划分而非逐点随机拆分。"
            ],
            "access": "作者仓库公开处理表、结构表与原始数据目录",
            "accessDescription": "作者仓库公开处理表、结构表与原始数据目录。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构对",
                "description": "聚合物与溶剂身份"
              },
              {
                "name": "实验条件",
                "description": "浓度、温度和循环方向"
              },
              {
                "name": "观测 / 标签",
                "description": "原始浊度与处理结果"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.jpcb.4c06500"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/mona2442/Polymer-Solubility-Data_Crystal16"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Over 5,400 experimental records, plus SCFT phase diagrams; block copolymer self-assembly and phase behavior.",
          "metrics": [
            {
              "value": "Over 5,400 experimental records, plus SCFT phase diagrams",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Block-copolymer phases depend on chemistry, fractions, mass and conditions.",
            "problem": "BCDB unifies traceable experimental and self-consistent-field phase information.",
            "method": "BigSMILES, SMARTS and SQL link structures to phase measurements and characterization through CRIPT/MDF.",
            "experiments": "Over 5,400 experimental measurements coexist with SCFT points and must retain separate provenance."
          },
          "dataset": {
            "scale": "Over 5,400 experimental records, plus SCFT phase diagrams; block copolymer self-assembly and phase behavior.",
            "unit": "Phase observation or theoretical phase-diagram point",
            "representation": "Multiblock BigSMILES with composition and architecture",
            "format": "Database records and MDF/Globus release",
            "labels": "Experimental phases, characterization and SCFT results",
            "tasks": [
              "Phase-behavior prediction",
              "Structure queries and experiment/theory fusion"
            ],
            "applications": [
              "Find structurally related materials and phases.",
              "Study theoretical supervision for sparse experimental regions."
            ],
            "limitations": [
              "Group correlated phase-diagram points by system or paper.",
              "BigSMILES requires polymer-aware parsing."
            ],
            "access": "Public release endpoint through MDF/Globus; check transfer/login requirements.",
            "accessDescription": "Public release endpoint through MDF/Globus; check transfer/login requirements.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Block structure",
                "description": "BigSMILES and block composition"
              },
              {
                "name": "State conditions",
                "description": "Composition, mass and experimental settings"
              },
              {
                "name": "Phase / source",
                "description": "Measurement, theory and characterization provenance"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.jcim.4c00242"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://acdc.alcf.anl.gov/mdf/detail/bcdb_v1.3/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "超过5,400条实验记录及SCFT相图；嵌段共聚物自组装与相行为。",
          "metrics": [
            {
              "value": "超过5,400条实验记录及SCFT相图",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "嵌段共聚物相图高度依赖各段化学、体积分数、分子量和实验条件，跨论文的数据难以在普通表格中统一表达。",
            "problem": "BCDB 解决多嵌段自组装数据的统一表示、检索与可追溯性问题，并连接实验相记录和自洽场理论相图。",
            "method": "数据库以 BigSMILES 表示聚合物，关联相测量与表征来源，支持 SMARTS 结构搜索和 SQL 查询；数据可通过 CRIPT 与 MDF 访问。",
            "experiments": "论文整理超过 5,400 条实验相测量，并包含 SCFT 相图点。实验记录与理论生成点需保留不同来源标记，不能混为同一保真度标签。"
          },
          "dataset": {
            "scale": "超过5,400条实验记录及SCFT相图；嵌段共聚物自组装与相行为。",
            "unit": "某个组成与条件下的相测量 / 理论相图点",
            "representation": "多嵌段 BigSMILES 与组成、架构信息",
            "format": "数据库记录与 MDF / Globus 数据发布",
            "labels": "实验相类别、表征信息与 SCFT 结果",
            "tasks": [
              "相行为预测",
              "结构搜索与实验 / 理论融合"
            ],
            "applications": [
              "按嵌段结构筛选相似材料并比较相行为。",
              "研究理论标签对实验稀疏相图区间的帮助。"
            ],
            "limitations": [
              "同一相图的相邻点相关，应按体系或文献分组。",
              "BigSMILES 不能简单当普通小分子 SMILES 直接解析。"
            ],
            "access": "公开发布入口；数据获取经 MDF / Globus，需核对传输与登录流程",
            "accessDescription": "公开发布入口；数据获取经 MDF / Globus，需核对传输与登录流程。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "嵌段结构",
                "description": "BigSMILES 与块组成"
              },
              {
                "name": "状态条件",
                "description": "组成、分子量与实验设置"
              },
              {
                "name": "相 / 来源",
                "description": "测量、理论和表征出处"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.jcim.4c00242"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://acdc.alcf.anl.gov/mdf/detail/bcdb_v1.3/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "9,575 computed polymer–solvent pairs, plus experimental data; Flory–Huggins interaction parameters and solubility.",
          "metrics": [
            {
              "value": "9,575 computed polymer–solvent pairs, plus experimental data",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Experimental Flory–Huggins parameters are sparse and biased.",
            "problem": "The study combines experimental χ, COSMO-RS χ and solubility labels in multitask learning.",
            "method": "Molecular descriptors support multitask models, with experimental tables and a separately released COSMO-RS dataset.",
            "experiments": "The repository substitutes artificial data_PI.csv labels for restricted PoLyInfo data, preventing full reproduction from examples alone."
          },
          "dataset": {
            "scale": "9,575 computed polymer–solvent pairs, plus experimental data; Flory–Huggins interaction parameters and solubility.",
            "unit": "Polymer–solvent observation or calculation at a specified temperature",
            "representation": "Paired SMILES, molecular descriptors and temperature",
            "format": "Sample CSVs, descriptors and separate Figshare data",
            "labels": "Experimental χ, computed χ and partially restricted solubility labels",
            "tasks": [
              "χ-parameter regression",
              "Multitask miscibility learning"
            ],
            "applications": [
              "Compare experimental supervision with computational assistance.",
              "Study transfer across temperatures and structure pairs."
            ],
            "limitations": [
              "Artificial demonstration labels are not real solubility observations.",
              "Align χ definitions and conditions before fusion."
            ],
            "access": "Partial release; complete PoLyInfo labels require separate permitted access.",
            "accessDescription": "Partial release; complete PoLyInfo labels require separate permitted access.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure pair",
                "description": "Polymer and solvent linkage"
              },
              {
                "name": "Temperature / χ",
                "description": "Interaction parameter with provenance"
              },
              {
                "name": "Label source",
                "description": "Experimental, computed or artificial-example origin"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.macromol.2c02600"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/yoshida-lab/MTL_ChiParameter"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://figshare.com/articles/dataset/Flory-Huggins_interaction_parameter_calculated_by_COSMO-RS_simulation/25448056"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "9,575组计算聚合物–溶剂配对及实验数据；Flory–Huggins相互作用参数与溶解性。",
          "metrics": [
            {
              "value": "9,575组计算聚合物–溶剂配对及实验数据",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "Flory–Huggins χ 参数是相容性建模的重要量，但实验测定稀少且分布有偏，仅靠小量实验难以覆盖聚合物—溶剂空间。",
            "problem": "研究把实验 χ、COSMO-RS 计算 χ 和溶解性标签联合学习，检验多任务与计算辅助是否改善相容性预测。",
            "method": "作者计算聚合物与溶剂描述符并构建多任务模型，提供实验 χ 表、计算数据与示例脚本；COSMO-RS 数据后来另在 Figshare 公开。",
            "experiments": "原论文使用的真实 PoLyInfo 分类标签不能公开分发，示例 data_PI.csv 是人工替代标签；直接运行示例不会复现完整论文结果。"
          },
          "dataset": {
            "scale": "9,575组计算聚合物–溶剂配对及实验数据；Flory–Huggins相互作用参数与溶解性。",
            "unit": "聚合物—溶剂及指定温度下的观测 / 计算",
            "representation": "结构对 SMILES、分子描述符与温度",
            "format": "sample_data CSV、描述符文件与独立 Figshare 数据",
            "labels": "实验 χ、计算 χ 与部分受限溶解标签",
            "tasks": [
              "χ 参数回归",
              "多任务相容性学习"
            ],
            "applications": [
              "比较实验监督与计算辅助监督的收益。",
              "在不同温度与结构对上研究相容性迁移。"
            ],
            "limitations": [
              "人工演示标签不是实测溶解性，不能用于报告真实模型成绩。",
              "实验与计算 χ 的定义和条件需一致后再融合。"
            ],
            "access": "部分公开；完整 PoLyInfo 标签需要合法独立取得",
            "accessDescription": "部分公开；完整 PoLyInfo 标签需要合法独立取得。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构对",
                "description": "聚合物与溶剂关联"
              },
              {
                "name": "温度 / χ",
                "description": "带来源的相互作用参数"
              },
              {
                "name": "标签来源",
                "description": "实验、计算或人工示例"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.macromol.2c02600"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/yoshida-lab/MTL_ChiParameter"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://figshare.com/articles/dataset/Flory-Huggins_interaction_parameter_calculated_by_COSMO-RS_simulation/25448056"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "6,524 cloud-point observations for 97 polymer–solvent pairs; binary polymer solution phase behavior.",
          "metrics": [
            {
              "value": "6,524 cloud-point observations for 97 polymer–solvent pairs",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Quantitative phase diagrams require composition- and temperature-dependent boundaries.",
            "problem": "The paper predicts cloud points across systems and tests transfer to new polymers.",
            "method": "A 6,524-point database supports XGBoost and neural networks using structure, composition and phase-direction information.",
            "experiments": "Reported test RMSE is around 3 °C, while dissimilar-polymer extrapolation is weaker and benefits from target-system observations."
          },
          "dataset": {
            "scale": "6,524 cloud-point observations for 97 polymer–solvent pairs; binary polymer solution phase behavior.",
            "unit": "Cloud-point observation on a polymer–solvent phase diagram",
            "representation": "Structure descriptors, composition and phase-boundary direction",
            "format": "3PDb cloud_points table and supporting information",
            "labels": "Experimental cloud-point temperature",
            "tasks": [
              "Cloud-point regression and phase-diagram reconstruction",
              "Few-shot adaptation to new systems"
            ],
            "applications": [
              "Locate usable phase regions for a target system.",
              "Assess the value of a few new-system measurements."
            ],
            "limitations": [
              "Randomly splitting a single phase boundary overstates extrapolation.",
              "Check overlap with the related PPPDB resource."
            ],
            "access": "Browsable online; a complete machine-readable archive has not been confirmed.",
            "accessDescription": "Browsable online; a complete machine-readable archive has not been confirmed.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "System",
                "description": "Polymer and solvent identity"
              },
              {
                "name": "Composition / direction",
                "description": "Fraction and phase-boundary direction"
              },
              {
                "name": "Cloud point",
                "description": "Temperature, unit and reference"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.macromol.2c00245"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://pppdb.uchicago.edu/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://pppdb.uchicago.edu/cloud_points"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "97组聚合物–溶剂配对、6,524个浊点观测值；二元聚合物溶液相行为。",
          "metrics": [
            {
              "value": "97组聚合物–溶剂配对、6,524个浊点观测值",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "定量相图不仅包含可溶与否，还包含组成和温度变化引起的临界行为；单个溶解性数值难以描述完整边界。",
            "problem": "论文研究统一结构描述与状态变量能否预测多种线性聚合物溶液的云点，并检验对新聚合物的外推。",
            "method": "工作整理 97 对聚合物—溶剂的 6,524 个云点，以结构描述符、组成及相边界方向组成输入，比较 XGBoost 与神经网络模型。",
            "experiments": "论文报告测试云点 RMSE 约在 3 °C 内，但新聚合物外推较差；补充少量目标体系数据可改善预测。这个成绩必须连同具体划分一起引用。"
          },
          "dataset": {
            "scale": "97组聚合物–溶剂配对、6,524个浊点观测值；二元聚合物溶液相行为。",
            "unit": "聚合物—溶剂相图上的云点观测",
            "representation": "聚合物与溶剂描述符、组成和相边界方向",
            "format": "3PDb cloud_points 在线表与论文补充资料",
            "labels": "实验云点温度",
            "tasks": [
              "云点回归与相图重建",
              "新体系少样本适配"
            ],
            "applications": [
              "寻找目标聚合物—溶剂的可操作相区。",
              "评价补充少量新体系实验点的价值。"
            ],
            "limitations": [
              "同一条相边界上的观测相关，随机拆点会高估外推能力。",
              "与 PPPDB 属于关联子数据库，不应将重复观测累加。"
            ],
            "access": "可在线浏览，未确认完整机器可读打包下载；论文补充资料另列",
            "accessDescription": "可在线浏览，未确认完整机器可读打包下载；论文补充资料另列。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "体系",
                "description": "聚合物与溶剂身份"
              },
              {
                "name": "组成 / 方向",
                "description": "体积分数及相边界方向"
              },
              {
                "name": "云点",
                "description": "温度、单位与文献出处"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.macromol.2c00245"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://pppdb.uchicago.edu/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://pppdb.uchicago.edu/cloud_points"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Early χDB: 388 interaction parameters for 120 polymers and 30 solvents; polymer solution thermodynamics. Other subdatabases differ in size.",
          "metrics": [
            {
              "value": "Early χDB: 388 interaction parameters for 120 polymers and 30 solvents",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Interaction parameters are buried in articles, where automatic extraction needs human review.",
            "problem": "The 2016 study uses human–computer extraction to build a Flory–Huggins database.",
            "method": "Automated discovery and extraction are combined with human curation; later 3PDb adds distinct subdatabases.",
            "experiments": "The early χ subset contains 388 parameters across 120 polymers and 30 solvents, not the size of the current portal."
          },
          "dataset": {
            "scale": "Early χDB: 388 interaction parameters for 120 polymers and 30 solvents; polymer solution thermodynamics. Other subdatabases differ in size.",
            "unit": "Interaction-parameter record with provenance and conditions",
            "representation": "Polymer/solvent identity and thermodynamic conditions",
            "format": "Online χ, Tg and cloud-point subdatabases",
            "labels": "Curated literature thermodynamic observations",
            "tasks": [
              "Parameter retrieval and knowledge curation",
              "Solution thermodynamic modeling"
            ],
            "applications": [
              "Find χ parameters and references for material pairs.",
              "Evaluate human verification in scientific extraction."
            ],
            "limitations": [
              "χ can vary with temperature, composition and molecular weight.",
              "Early χ and later cloud-point subsets have different sizes."
            ],
            "access": "Public web queries; a complete archive or stable export API is unconfirmed.",
            "accessDescription": "Public web queries; a complete archive or stable export API is unconfirmed.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Material pair",
                "description": "Polymer and solvent identity"
              },
              {
                "name": "χ / conditions",
                "description": "Parameter and applicable state"
              },
              {
                "name": "Reference",
                "description": "Source of the extracted value"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1016/j.procs.2016.05.338"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://pppdb.uchicago.edu/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "早期χDB含388个相互作用参数、120种聚合物、30种溶剂；聚合物溶液热力学，其他子库规模另计。",
          "metrics": [
            {
              "value": "早期χDB含388个相互作用参数、120种聚合物、30种溶剂",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "大量相互作用参数埋藏在论文中，自动抽取又容易误解材料名称、条件与图表，需要兼顾效率和人工判断。",
            "problem": "2016 论文研究人机协同文献抽取，以 Flory–Huggins 参数为案例建立可供材料设计使用的检索数据库。",
            "method": "工作将自动发现、下载与候选信息提取结合半专业人工核验，构建聚合物—溶剂参数记录；后来 3PDb 又包含 Tg、云点等不同子库。",
            "experiments": "早期 χDB 覆盖 120 种聚合物、30 种溶剂和 388 条参数。该计数属于当时的 χ 子库，不能套用为当前整个 PPPDB 的总规模。"
          },
          "dataset": {
            "scale": "早期χDB含388个相互作用参数、120种聚合物、30种溶剂；聚合物溶液热力学，其他子库规模另计。",
            "unit": "有来源与条件的相互作用参数记录",
            "representation": "聚合物—溶剂身份及热力学条件",
            "format": "在线 χ、Tg 与云点子库，结构依子库不同",
            "labels": "文献抽取并整理的热力学观测",
            "tasks": [
              "参数检索与知识整理",
              "溶液热力学建模"
            ],
            "applications": [
              "查找特定材料对的 χ 参数与原始文献。",
              "评估人工复核对科学信息抽取质量的作用。"
            ],
            "limitations": [
              "χ 可随温度、组成和分子量变化，不能当作材料对的永久常数。",
              "早期 χ 子库与后来的云点库规模不同。"
            ],
            "access": "公开网页查询；本次未确认整库文件或稳定导出 API",
            "accessDescription": "公开网页查询；本次未确认整库文件或稳定导出 API。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "材料对",
                "description": "聚合物与溶剂身份"
              },
              {
                "name": "χ 与条件",
                "description": "参数值及适用状态"
              },
              {
                "name": "文献",
                "description": "抽取值的原始出处"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1016/j.procs.2016.05.338"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://pppdb.uchicago.edu/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Repository version: 860 spectra from 204 membranes; ATR-FTIR characterization and gas permeability of polymer membranes.",
          "metrics": [
            {
              "value": "Repository version: 860 spectra from 204 membranes",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "FTIR is more accessible than gas-transport measurement and may support inexpensive screening.",
            "problem": "The study links membrane infrared spectra to gas-permeability prediction.",
            "method": "The archive links ATR-FTIR spectra, material identities and gas permeabilities for 204 dense homopolymer membranes.",
            "experiments": "The 860 spectra correspond to 204 materials with incomplete six-gas labels, not 860 independent transport targets."
          },
          "dataset": {
            "scale": "Repository version: 860 spectra from 204 membranes; ATR-FTIR characterization and gas permeability of polymer membranes.",
            "unit": "Membrane material and repeated spectra counted separately",
            "representation": "Wavenumber/absorbance, polymer identity and gas species",
            "format": "Dataset.csv, graphs.csv, per-spectrum CSV and mappings",
            "labels": "Gas permeability and ATR-FTIR characterization",
            "tasks": [
              "Spectrum-to-property regression",
              "Incomplete-label multi-gas prediction"
            ],
            "applications": [
              "Compare spectrum-based and structure-based screening.",
              "Analyze spectral regions related to gas transport."
            ],
            "limitations": [
              "Split by membrane/polymer, not repeated spectra.",
              "The release does not directly cover blends, composites or porous membranes."
            ],
            "access": "Public Bath archive; metadata portal and file-download page are distinct.",
            "accessDescription": "Public Bath archive; metadata portal and file-download page are distinct.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Infrared spectrum",
                "description": "Wavenumber and absorbance"
              },
              {
                "name": "Material mapping",
                "description": "Link spectra, structure and specimen"
              },
              {
                "name": "Transport labels",
                "description": "Gas identity and permeability"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.sciencedirect.com/science/article/pii/S0376738826010653"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://researchportal.bath.ac.uk/en/datasets/dataset-for-from-ftir-spectra-to-gas-permeability-machine-learnin/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://researchdata.bath.ac.uk/1709/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "仓库版本含204种膜、860条光谱；聚合物膜的ATR-FTIR表征与气体渗透率。",
          "metrics": [
            {
              "value": "仓库版本含204种膜、860条光谱",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "气体分离膜的输运性质通常需要专门装置测试，而 FTIR 是常见的化学表征信号；两者之间的关联有望帮助低成本筛选材料。",
            "problem": "研究探索能否从膜的红外谱信息预测气体渗透率，并建立可追溯的谱图—材料—输运性质对应关系。",
            "method": "数据归集 204 种纯均聚物致密膜的 ATR-FTIR 与六种气体相关渗透率，提供逐谱 CSV、材料映射及结构关联文件。",
            "experiments": "发布版含 860 条谱图。多谱图来自同一种膜，因此有效材料数为 204；不是每种聚合物都测齐六种气体，谱图数量也不等于独立渗透率标签数。"
          },
          "dataset": {
            "scale": "仓库版本含204种膜、860条光谱；聚合物膜的ATR-FTIR表征与气体渗透率。",
            "unit": "膜材料与其重复谱图分别统计",
            "representation": "波数—吸收强度、聚合物身份及气体种类",
            "format": "Dataset.csv、graphs.csv、逐谱 CSV 与映射文件",
            "labels": "气体渗透率及 ATR-FTIR 表征",
            "tasks": [
              "光谱到性质回归",
              "多气体缺失标签预测"
            ],
            "applications": [
              "比较纯光谱模型与结构模型的筛选能力。",
              "分析哪些红外区间与不同气体输运相关。"
            ],
            "limitations": [
              "必须按膜 / 聚合物划分，不能让同材料的不同谱图跨训练测试。",
              "发布版只含纯均聚物，不直接代表共混膜、复合膜或多孔膜。"
            ],
            "access": "Bath 数据档案公开下载，门户介绍页与实际文件页分开",
            "accessDescription": "Bath 数据档案公开下载，门户介绍页与实际文件页分开。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "红外谱",
                "description": "波数和吸收强度"
              },
              {
                "name": "材料映射",
                "description": "连接谱图、结构与样品"
              },
              {
                "name": "输运标签",
                "description": "气体身份与渗透率"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.sciencedirect.com/science/article/pii/S0376738826010653"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://researchportal.bath.ac.uk/en/datasets/dataset-for-from-ftir-spectra-to-gas-permeability-machine-learnin/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://researchdata.bath.ac.uk/1709/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "820 polymers and 5,007 experimental records for six gases; polymer gas permeability, diffusivity, and solubility.",
          "metrics": [
            {
              "value": "820 polymers and 5,007 experimental records for six gases",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Gas permeability, diffusion and solubility form sparsely measured, correlated targets.",
            "problem": "The work fuses gases, transport targets and simulation/experiment sources.",
            "method": "A 5,007-record experimental set is combined with MD/Monte Carlo transport calculations in multitask learning.",
            "experiments": "Evaluation compares fused learning; measured P/D/S and values derived through P=D×S are not independent labels."
          },
          "dataset": {
            "scale": "820 polymers and 5,007 experimental records for six gases; polymer gas permeability, diffusivity, and solubility.",
            "unit": "Polymer–gas–transport-property observation",
            "representation": "Polymer structure, gas identity and provenance",
            "format": "Gas-transport CSV subset within polyVERSE",
            "labels": "Permeability P, diffusivity D and solubility S with source labels",
            "tasks": [
              "Multi-gas multitask regression",
              "Simulation/experiment fusion"
            ],
            "applications": [
              "Predict missing gases or transport quantities.",
              "Assess simulation-assisted experimental generalization."
            ],
            "limitations": [
              "Align temperature, pressure and units across quantities.",
              "Group material rows and check leakage through derived relationships."
            ],
            "access": "Public polyVERSE subset; use the root repository if a deep link fails.",
            "accessDescription": "Public polyVERSE subset; use the root repository if a deep link fails.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure / gas",
                "description": "Material and permeating species"
              },
              {
                "name": "P / D / S",
                "description": "Transport value, unit and missingness"
              },
              {
                "name": "Source / conditions",
                "description": "Experiment/simulation origin and state"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41524-024-01373-9"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/Ramprasad-Group/polyVERSE/tree/main/Other/Gas_permeability_solubility_diffusivity"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/Ramprasad-Group/polyVERSE"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "820种聚合物、5,007条实验记录、6种气体；气体渗透率、扩散系数与溶解度。",
          "metrics": [
            {
              "value": "820种聚合物、5,007条实验记录、6种气体",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "气体渗透率由扩散和溶解共同决定，但文献通常只测少量气体或某一种输运量，形成严重缺失的多目标数据。",
            "problem": "论文研究如何联合不同气体、不同输运量和模拟 / 实验来源，改善有限实验标签下的性能预测。",
            "method": "作者整合 820 种聚合物的 5,007 条实验记录，并以高通量 MD、Monte Carlo 获得扩散和溶解信息，在多任务框架中学习关联。",
            "experiments": "验证比较跨来源、跨输运目标的联合学习。必须区分 P、D、S 的独立测量与通过 P=D×S 得到的派生值，不应把物理相关标签当完全独立样本。"
          },
          "dataset": {
            "scale": "820种聚合物、5,007条实验记录、6种气体；气体渗透率、扩散系数与溶解度。",
            "unit": "聚合物—气体—输运性质观测",
            "representation": "聚合物结构、气体标记和数据来源",
            "format": "polyVERSE 对应气体输运 CSV 子目录",
            "labels": "渗透率 P、扩散系数 D、溶解系数 S；实验与模拟区分",
            "tasks": [
              "多气体多任务回归",
              "模拟—实验数据融合"
            ],
            "applications": [
              "补全某材料只测部分气体或输运量的标签。",
              "研究融合模拟数据是否提高实验性质泛化。"
            ],
            "limitations": [
              "温度、压力和单位应对齐，三种输运量不能直接混列。",
              "同材料的不同气体记录需分组，检查派生关系造成的泄漏。"
            ],
            "access": "公开子库位于 polyVERSE；若深层链接失效，可从仓库根目录定位",
            "accessDescription": "公开子库位于 polyVERSE；若深层链接失效，可从仓库根目录定位。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构 / 气体",
                "description": "材料与渗透组分身份"
              },
              {
                "name": "P / D / S",
                "description": "输运值、单位和缺失状态"
              },
              {
                "name": "来源 / 条件",
                "description": "实验、模拟及测量状态"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41524-024-01373-9"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/Ramprasad-Group/polyVERSE/tree/main/Other/Gas_permeability_solubility_diffusivity"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/Ramprasad-Group/polyVERSE"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "42,966 hypothetical copolymers; computed electron affinities and ionization potentials across chain architectures.",
          "metrics": [
            {
              "value": "42,966 hypothetical copolymers",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Copolymers are molecular ensembles rather than single deterministic molecules.",
            "problem": "The study tests weighted graph representations of composition and architecture.",
            "method": "Weighted ensemble graphs encode comonomers, stoichiometry and connectivity, trained on computed electronic targets.",
            "experiments": "The 42,966-candidate benchmark compares predictions against computed labels; composition and architecture define sample identity."
          },
          "dataset": {
            "scale": "42,966 hypothetical copolymers; computed electron affinities and ionization potentials across chain architectures.",
            "unit": "Copolymer ensemble with specified composition and architecture",
            "representation": "Weighted molecular graph, comonomers and stoichiometry",
            "format": "datasets/vipea and electronic supporting data",
            "labels": "Computed electron affinity and ionization potential",
            "tasks": [
              "Molecular-ensemble graph representation",
              "Copolymer electronic-property regression"
            ],
            "applications": [
              "Compare composition-aware representations with ordinary graphs.",
              "Screen compositions for target electronic levels."
            ],
            "limitations": [
              "Shared monomers can make evaluation interpolation rather than new-monomer transfer.",
              "Computed labels are not device efficiency or measured bulk energy levels."
            ],
            "access": "Public repository and electronic supporting dataset.",
            "accessDescription": "Public repository and electronic supporting dataset.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Copolymer composition",
                "description": "Monomers and fractions"
              },
              {
                "name": "Architecture",
                "description": "Statistical connectivity and chain structure"
              },
              {
                "name": "EA / IP",
                "description": "Electron-affinity and ionization-potential targets"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d2sc02839e"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/coleygroup/polymer-chemprop-data"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "42,966种假想共聚物；不同链架构的计算电子亲和能与电离能。",
          "metrics": [
            {
              "value": "42,966种假想共聚物",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "共聚物是由不同序列和链长组成的分子集合，单个确定小分子的图表示无法充分编码配比、链架构及统计连接。",
            "problem": "VIPEA 对应研究检验带权图表示能否表达共聚物集合，并优于忽略配比和架构的常规分子表示。",
            "method": "作者用共聚单元、化学计量和连接权重建立分子集合图，并构建四万余共聚物的电子亲和能与电离势计算数据训练、比较预测模型。",
            "experiments": "公开数据包含 42,966 条候选，实验比较的是计算标签上的预测方法，不是四万种材料的实验合成。配比和链架构是样本身份的一部分。"
          },
          "dataset": {
            "scale": "42,966种假想共聚物；不同链架构的计算电子亲和能与电离能。",
            "unit": "具有指定组成与架构的共聚物集合",
            "representation": "加权分子图、共聚单元与化学计量",
            "format": "datasets/vipea 与论文电子补充数据",
            "labels": "计算电子亲和能与电离势",
            "tasks": [
              "分子集合图表示",
              "共聚物电子性质回归"
            ],
            "applications": [
              "比较序列 / 配比感知表示与普通 SMILES 图。",
              "筛选电子能级合适的共聚物组成。"
            ],
            "limitations": [
              "训练与测试共享单体时可能只测试组合插值，不能等同新单体外推。",
              "计算标签不能直接当器件光伏效率或实验体相能级。"
            ],
            "access": "公开仓库及论文电子补充数据，可按需求读取对应目录",
            "accessDescription": "公开仓库及论文电子补充数据，可按需求读取对应目录。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "共聚组成",
                "description": "单体与比例"
              },
              {
                "name": "架构",
                "description": "统计连接及链结构"
              },
              {
                "name": "EA / IP",
                "description": "电子亲和能与电离势目标"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d2sc02839e"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/coleygroup/polymer-chemprop-data"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "778 experimental records for 353 polymers and nearly 10 million screening candidates; gas-separation membrane permeability.",
          "metrics": [
            {
              "value": "778 experimental records for 353 polymers and nearly 10 million screening candidates",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Membrane design balances permeability and selectivity under sparse experimental supervision.",
            "problem": "The study learns interpretable chemistry–transport relationships for large-scale screening.",
            "method": "Experimental permeability, descriptors, imputation and prediction workflows support several candidate libraries.",
            "experiments": "Approximately 778 records across 353 polymers train screening over nearly ten million candidates; imputed and measured values differ."
          },
          "dataset": {
            "scale": "778 experimental records for 353 polymers and nearly 10 million screening candidates; gas-separation membrane permeability.",
            "unit": "Experimental polymer–gas record and virtual candidate counted separately",
            "representation": "Polymer SMILES, fingerprints and descriptors",
            "format": "datasets, pretrained_models and external large-file archives",
            "labels": "Measured/imputed permeability and candidate predictions",
            "tasks": [
              "Membrane transport regression",
              "Interpretable virtual screening"
            ],
            "applications": [
              "Prioritize candidates for independent transport measurements.",
              "Compare feature, imputation and generalization choices."
            ],
            "limitations": [
              "Fit imputers on training data to prevent leakage.",
              "Deduplicate candidates against training chemistry and check applicability."
            ],
            "access": "Public repository with external archives for some large features and candidates.",
            "accessDescription": "Public repository with external archives for some large features and candidates.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Material / gas",
                "description": "Structure and target gas"
              },
              {
                "name": "Value origin",
                "description": "Measured, imputed or predicted origin"
              },
              {
                "name": "Features / model",
                "description": "Descriptors and predictor version"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.science.org/doi/10.1126/sciadv.abn9545?referrer=https%3A%2F%2Fwww.google.com.hk%2F"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/jsunn-y/PolymerGasMembraneML"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "353种聚合物、778条实验记录及近千万种筛选候选结构；气体分离膜渗透率。",
          "metrics": [
            {
              "value": "353种聚合物、778条实验记录及近千万种筛选候选结构",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "膜材料要兼顾渗透率与选择性，其性能空间很大，但有测量标签的聚合物远少于可枚举候选。",
            "problem": "论文希望从聚合物化学结构学习可解释的输运关系，并把模型用于大规模候选筛选。",
            "method": "工作整理实验结构和渗透率，提供指纹 / 描述符、模型训练与插补流程，再对多个虚拟候选库进行预测并分析重要化学特征。",
            "experiments": "训练资料约 778 条记录、353 种聚合物，筛选空间接近一千万。库中插补值、模型筛选结果与实验值必须区分，不能把候选预测当作新增验证集。"
          },
          "dataset": {
            "scale": "353种聚合物、778条实验记录及近千万种筛选候选结构；气体分离膜渗透率。",
            "unit": "实验聚合物—气体记录与虚拟候选分别计数",
            "representation": "聚合物 SMILES、指纹与化学描述符",
            "format": "datasets、pretrained_models 与外部大文件归档",
            "labels": "实验 / 插补渗透率与候选模型预测",
            "tasks": [
              "膜气体输运回归",
              "可解释虚拟筛选"
            ],
            "applications": [
              "寻找可能突破性能折中的候选并安排独立测量。",
              "比较化学特征、缺失值插补与模型泛化。"
            ],
            "limitations": [
              "插补器只能在训练资料上拟合，避免把测试信息传播回训练。",
              "相似虚拟结构与训练聚合物重叠时需去重和适用域检查。"
            ],
            "access": "公开仓库，部分大体积特征和候选文件通过外部归档提供",
            "accessDescription": "公开仓库，部分大体积特征和候选文件通过外部归档提供。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "材料 / 气体",
                "description": "结构与目标气体"
              },
              {
                "name": "数值来源",
                "description": "实测、插补或预测"
              },
              {
                "name": "特征 / 模型",
                "description": "描述符与预测器版本"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.science.org/doi/10.1126/sciadv.abn9545?referrer=https%3A%2F%2Fwww.google.com.hk%2F"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/jsunn-y/PolymerGasMembraneML"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Size varies by subdatabase; reverse-osmosis and solvent-resistant nanofiltration membrane properties.",
          "metrics": [
            {
              "value": "Size varies by subdatabase",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Membrane comparisons often omit synthesis and testing context.",
            "problem": "OMD links synthesis, structure and performance in a continuously contributed platform.",
            "method": "Reverse-osmosis and solvent-resistant nanofiltration subsets organize literature and commercial membranes with filters and provenance.",
            "experiments": "The 2022 paper focuses on reverse osmosis; evolving portal totals are not the original study size."
          },
          "dataset": {
            "scale": "Size varies by subdatabase; reverse-osmosis and solvent-resistant nanofiltration membrane properties.",
            "unit": "Membrane specimen and test record, counted by subdatabase",
            "representation": "Membrane chemistry, fabrication, testing and separation performance",
            "format": "Dynamic tables and visualizations; verify exports within each subset",
            "labels": "Experimental transport, rejection/selectivity and structural context",
            "tasks": [
              "Membrane performance analysis",
              "Process–structure–performance modeling"
            ],
            "applications": [
              "Compare commercial and lab membranes under aligned conditions.",
              "Explore fabrication and chemistry effects."
            ],
            "limitations": [
              "Membrane performance is not solely an intrinsic repeat-unit property.",
              "The website states CC BY-NC; distinguish live and fixed-study data."
            ],
            "access": "Public browsing; verify export and bulk acquisition within dynamic subsets.",
            "accessDescription": "Public browsing; verify export and bulk acquisition within dynamic subsets.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Membrane / fabrication",
                "description": "Material, structure and fabrication conditions"
              },
              {
                "name": "Testing",
                "description": "Pressure, feed and measurement context"
              },
              {
                "name": "Separation performance",
                "description": "Transport, rejection and references"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1016/j.memsci.2021.119927"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://www.openmembranedatabase.org/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "规模因子库而异；反渗透与耐溶剂纳滤膜性质。",
          "metrics": [
            {
              "value": "规模因子库而异",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "膜论文中的合成条件、结构与测试表现散落且缺少统一格式，直接比较截留率或通量容易忽略压力、进料和膜类型差异。",
            "problem": "OMD 建立持续更新、可贡献的数据平台，把膜合成、结构与性能联系起来，促进公平比较和可追溯分析。",
            "method": "平台按反渗透与耐溶剂纳滤等子库整理文献和商业膜信息，提供筛选、可视化与关联文献，帮助识别结构和制备条件的影响。",
            "experiments": "2022 论文围绕反渗透膜的合成—结构—性能关系展示数据库用途；今天的网站覆盖面更大，实时总量不能替代论文当时的样本规模。"
          },
          "dataset": {
            "scale": "规模因子库而异；反渗透与耐溶剂纳滤膜性质。",
            "unit": "膜样品及其测试记录，依子库分别计数",
            "representation": "膜化学、制备工艺、测试条件与分离表现",
            "format": "动态网页数据表与可视化；导出流程需在各子库核验",
            "labels": "实验通量 / 渗透、截留 / 选择性及相关结构信息",
            "tasks": [
              "膜性能关系分析",
              "工艺—结构—性能建模"
            ],
            "applications": [
              "在一致测试条件下比较商业膜与实验室膜。",
              "从制备与化学特征中寻找性能差异。"
            ],
            "limitations": [
              "膜性能不只是聚合物重复单元的内禀性质。",
              "官网标注 CC BY-NC；实时资源与固定论文数据需区分。"
            ],
            "access": "公开浏览，动态子库的实际导出与批量获取仍需单独验证",
            "accessDescription": "公开浏览，动态子库的实际导出与批量获取仍需单独验证。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "膜 / 制备",
                "description": "材料、结构和制造条件"
              },
              {
                "name": "测试",
                "description": "压力、进料和测量状态"
              },
              {
                "name": "分离性能",
                "description": "输运、截留与参考文献"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1016/j.memsci.2021.119927"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://www.openmembranedatabase.org/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "5,225 conductivity measurements for 78 polymers and 655 compositions; dry solid polymer electrolytes.",
          "metrics": [
            {
              "value": "5,225 conductivity measurements for 78 polymers and 655 compositions",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Conductivity depends strongly on temperature, salt identity and concentration.",
            "problem": "The study curates literature measurements to identify general conductivity determinants.",
            "method": "Manual curation of 65 publications yields 655 compositions and 5,225 conductivity points for dry, additive-free electrolytes.",
            "experiments": "Visualization, regression and Arrhenius/VFT analyses show limited cross-chemistry predictive power from single features."
          },
          "dataset": {
            "scale": "5,225 conductivity measurements for 78 polymers and 655 compositions; dry solid polymer electrolytes.",
            "unit": "Formulation and temperature-dependent measurement counted separately",
            "representation": "Polymer, salt/anion, concentration and temperature",
            "format": "Spreadsheet compilation, cleaned CSVs and analysis notebooks",
            "labels": "Experimental ionic conductivity and fitted quantities",
            "tasks": [
              "Condition-aware conductivity regression",
              "Formulation and transport analysis"
            ],
            "applications": [
              "Compare formulations over matched temperatures.",
              "Evaluate temperature models across chemistries."
            ],
            "limitations": [
              "Split by formulation or publication rather than temperature points.",
              "Dry additive-free data do not directly represent gels or plasticized systems."
            ],
            "access": "Public author repository with original spreadsheet and cleaned CSVs.",
            "accessDescription": "Public author repository with original spreadsheet and cleaned CSVs.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Polymer / salt",
                "description": "Composition and anion identity"
              },
              {
                "name": "Temperature / concentration",
                "description": "Measurement conditions and formulation"
              },
              {
                "name": "Conductivity",
                "description": "Value, unit and provenance"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.chemmater.0c04767"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/nschauser/PolymerElectrolyte"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "78种聚合物、655种组成、5,225个电导率测量值；干态固体聚合物电解质。",
          "metrics": [
            {
              "value": "78种聚合物、655种组成、5,225个电导率测量值",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物锂电解质的电导率强烈依赖温度、盐种和盐浓度，单独汇总某种聚合物的一个数值会丢失关键物理信息。",
            "problem": "该研究从分散实验文献构建统一数据库，分析哪些材料特征真正帮助预测电导，而不局限于单个体系的经验。",
            "method": "作者人工整理 65 篇论文，聚焦无添加剂的干态固体电解质，得到 655 个聚合物—阴离子—浓度组成和 5,225 个温度相关电导点。",
            "experiments": "论文进行可视化、统计回归及 Arrhenius / VFT 分析，发现单一特征往往不足以解释跨化学体系电导；温度序列不能作为独立材料计数。"
          },
          "dataset": {
            "scale": "78种聚合物、655种组成、5,225个电导率测量值；干态固体聚合物电解质。",
            "unit": "配方组成与温度相关电导测量分别计数",
            "representation": "聚合物、盐 / 阴离子、浓度及温度",
            "format": "Excel 原始汇总与 cleaned CSV、分析 notebooks",
            "labels": "实验离子电导率与拟合相关量",
            "tasks": [
              "条件相关电导率回归",
              "配方与动力学分析"
            ],
            "applications": [
              "在固定温度区间比较不同盐和聚合物配方。",
              "研究温度模型与跨化学体系的适用性。"
            ],
            "limitations": [
              "同一配方的温度点高度相关，应按配方或文献划分。",
              "数据域是干态无添加体系，不能直接外推凝胶或增塑电解质。"
            ],
            "access": "公开作者仓库提供原始 Excel 与清洗 CSV",
            "accessDescription": "公开作者仓库提供原始 Excel 与清洗 CSV。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "聚合物 / 盐",
                "description": "组成和阴离子身份"
              },
              {
                "name": "温度 / 浓度",
                "description": "测量条件与配比"
              },
              {
                "name": "电导",
                "description": "数值、单位及来源"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.chemmater.0c04767"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/nschauser/PolymerElectrolyte"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Approximately 10,000 records covering 2,000+ polymer and composite systems; lithium-ion conductivity in solid polymer electrolytes.",
          "metrics": [
            {
              "value": "Approximately 10,000 records covering 2,000+ polymer and composite systems",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Ion motion need not follow only segmental dynamics; intuition may overlook glassy aromatic conductors.",
            "problem": "The study uses literature conductivity data and graph learning to propose experimentally tested candidates.",
            "method": "A roughly ten-thousand-record collection supports transfer-learned graph prediction and aromatic charge-transfer-complex design.",
            "experiments": "A prospective glassy conductor reaches approximately 10⁻³ S/cm at room temperature; this is not a dataset-wide result."
          },
          "dataset": {
            "scale": "Approximately 10,000 records covering 2,000+ polymer and composite systems; lithium-ion conductivity in solid polymer electrolytes.",
            "unit": "Conductivity record for a polymer/composite formulation under conditions",
            "representation": "Polymer, salt/additives, formulation and temperature",
            "format": "Original web database and later ion_predictor code/data",
            "labels": "Experimental conductivity across formulations",
            "tasks": [
              "Conductivity prediction and transfer learning",
              "Electrolyte candidate discovery"
            ],
            "applications": [
              "Test discovery outside conventional chemical intuition.",
              "Compare polymer-only and formulation-aware inputs."
            ],
            "limitations": [
              "The later repository states that its data/models differ from the paper.",
              "Record counts are not unique formulations; retain conditions."
            ],
            "access": "Original webpage unverified; a later public author repository differs in version.",
            "accessDescription": "Original webpage unverified; a later public author repository differs in version.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Formulation",
                "description": "Polymer and other components"
              },
              {
                "name": "Conductivity / temperature",
                "description": "Condition-dependent target"
              },
              {
                "name": "Version / provenance",
                "description": "Original-paper or later-release origin"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/jacs.9b11442"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://www.appchem.waseda.ac.jp/~polymer/PolymerDatabase/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/KanHatakeyama/ion_predictor"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "约1万条记录、2,000余种聚合物及复合体系；固态聚合物电解质的锂离子电导率。",
          "metrics": [
            {
              "value": "约1万条记录、2,000余种聚合物及复合体系",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "固体电解质的离子迁移不一定完全受链段运动控制，依赖经验直觉可能忽视玻璃态芳香结构中的高电导候选。",
            "problem": "论文利用大规模历史电导资料和图模型寻找出乎常规设计直觉的候选，并通过合成测量检验模型建议。",
            "method": "工作构建约一万条、两千余体系的电解质资料，并以迁移学习图网络联系结构与电导，进一步设计芳香聚合物电荷转移复合物。",
            "experiments": "论文报告独立制备的玻璃态体系具有约 10⁻³ S/cm 室温电导。该实例验证不意味着数据库里所有配方都可直接复现或具有相同性能。"
          },
          "dataset": {
            "scale": "约1万条记录、2,000余种聚合物及复合体系；固态聚合物电解质的锂离子电导率。",
            "unit": "聚合物 / 复合配方在特定条件下的电导记录",
            "representation": "聚合物、盐 / 添加组分、配方和温度",
            "format": "原网页数据库与作者后续 ion_predictor 代码 / 数据",
            "labels": "实验电导率，包含多种配方体系",
            "tasks": [
              "电导率预测与迁移学习",
              "电解质候选发现"
            ],
            "applications": [
              "检验结构模型是否能发现常规经验之外的候选。",
              "比较纯聚合物与复合配方的输入表示。"
            ],
            "limitations": [
              "后续公开仓库声明数据库与模型略异于原论文，不能无条件替代。",
              "记录数不是独立配方数，温度与配方组成必须保留。"
            ],
            "access": "原网页本次不可验证；另列作者公开仓库，但存在版本差异",
            "accessDescription": "原网页本次不可验证；另列作者公开仓库，但存在版本差异。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "配方",
                "description": "聚合物与其他组分"
              },
              {
                "name": "电导 / 温度",
                "description": "条件相关目标"
              },
              {
                "name": "版本 / 来源",
                "description": "原论文或后续公开版本"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/jacs.9b11442"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://www.appchem.waseda.ac.jp/~polymer/PolymerDatabase/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/KanHatakeyama/ion_predictor"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Approximately 350,000 copolymer candidates from 586 monomers; electronic properties and optical band gaps.",
          "metrics": [
            {
              "value": "Approximately 350,000 copolymer candidates from 586 monomers",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Binary copolymers offer tunable electronic properties but combinatorial calculations are expensive.",
            "problem": "The work uses tiered calculations and neural networks to map a larger optoelectronic space.",
            "method": "A tiered calculation strategy trains networks to predict electronic levels and optical gaps across about 350,000 candidates.",
            "experiments": "Reference-calculation evaluation is separate from the prediction library; the two CSV roles must remain distinct."
          },
          "dataset": {
            "scale": "Approximately 350,000 copolymer candidates from 586 monomers; electronic properties and optical band gaps.",
            "unit": "Binary copolymer candidate, separating reference and predicted rows",
            "representation": "Monomer combinations and copolymer structures",
            "format": "training-data.csv and neural-network-predictions.csv",
            "labels": "Calculated or predicted electronic levels and optical gaps",
            "tasks": [
              "Copolymer electronic-property regression",
              "Property-space exploration"
            ],
            "applications": [
              "Screen candidates for electronic-level combinations.",
              "Evaluate generalization with monomer-held-out splits."
            ],
            "limitations": [
              "The candidate count is not the number of high-level calculations.",
              "Gaps and energy levels do not directly determine device efficiency."
            ],
            "access": "Public repository with reference training and prediction tables.",
            "accessDescription": "Public repository with reference training and prediction tables.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Monomer / copolymer",
                "description": "Chemical identity of candidate components"
              },
              {
                "name": "Electronic properties",
                "description": "Energy levels and optical gap"
              },
              {
                "name": "Target provenance",
                "description": "Reference calculation versus model inference"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/C8SC05710A"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/ZwijnenburgGroup/2019-polymer-neural-network"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "由586种单体构建约35万种共聚物候选结构；电子性质与光学带隙。",
          "metrics": [
            {
              "value": "由586种单体构建约35万种共聚物候选结构",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "二元共聚能连续调节光电性质，但由大量单体两两组合构成的空间使逐个量子计算不现实。",
            "problem": "论文研究能否通过分层数据生成和神经网络，以少量高成本计算映射更大共聚物的光电性质空间。",
            "method": "作者从 586 个单体构建约 35 万候选，以分层量子化学数据训练网络，并对整个候选空间预测电子能级和光学带隙，分析主导单体。",
            "experiments": "研究比较模型与参考计算并进行性质空间分析。training-data.csv 和 neural-network-predictions.csv 的角色不同，后者不能作为独立量子真值。"
          },
          "dataset": {
            "scale": "由586种单体构建约35万种共聚物候选结构；电子性质与光学带隙。",
            "unit": "二元共聚候选；训练计算与预测候选分开",
            "representation": "单体组合与共聚结构表示",
            "format": "training-data.csv 与 neural-network-predictions.csv",
            "labels": "电子能级和光学带隙的计算 / 预测值",
            "tasks": [
              "共聚物电子性质回归",
              "性质空间探索"
            ],
            "applications": [
              "筛选具有目标能级组合的光电材料。",
              "按单体留出测试模型对新单体的泛化。"
            ],
            "limitations": [
              "约 35 万是候选预测规模，不是全部高精度计算数。",
              "带隙和分子能级不直接等于器件效率。"
            ],
            "access": "公开仓库提供训练参考表与大规模预测表",
            "accessDescription": "公开仓库提供训练参考表与大规模预测表。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "单体 / 共聚结构",
                "description": "构成候选的化学身份"
              },
              {
                "name": "电子性质",
                "description": "能级与光学带隙"
              },
              {
                "name": "标签来源",
                "description": "参考计算与模型推断区分"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/C8SC05710A"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/ZwijnenburgGroup/2019-polymer-neural-network"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Approximately 1,000 experimental records; conjugated-polymer structures and organic photovoltaic performance.",
          "metrics": [
            {
              "value": "Approximately 1,000 experimental records",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "OPV device performance depends on structure and device conditions, beyond energy levels alone.",
            "problem": "The study tests random-forest classification of OPV performance from curated structures and device records.",
            "method": "Approximately one thousand device records include SMILES, molecular weights and optoelectronic parameters for classification.",
            "experiments": "Classification uses performance groupings; the supporting TXT includes PCE, Jsc, Voc and FF with potentially repeated materials."
          },
          "dataset": {
            "scale": "Approximately 1,000 experimental records; conjugated-polymer structures and organic photovoltaic performance.",
            "unit": "Literature device record, not necessarily a unique material",
            "representation": "Polymer SMILES, molecular weight and optoelectronic descriptors",
            "format": "Free ACS supporting TXT; deep links may encounter access protection",
            "labels": "Experimental device PCE, Jsc, Voc and FF",
            "tasks": [
              "OPV classification/regression",
              "Structural fingerprint comparison"
            ],
            "applications": [
              "Separate structure and device-condition effects.",
              "Build a material-grouped OPV benchmark."
            ],
            "limitations": [
              "Repeated devices from one material can leak across splits.",
              "Efficiency depends on acceptor and processing, not only polymer chemistry."
            ],
            "access": "The paper declares free TXT data; direct-file access remains unverified.",
            "accessDescription": "The paper declares free TXT data; direct-file access remains unverified.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Polymer",
                "description": "SMILES, name and molecular weight"
              },
              {
                "name": "Device quantities",
                "description": "PCE, Jsc, Voc and FF"
              },
              {
                "name": "Source / conditions",
                "description": "Reference and available experimental context"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.jpclett.8b00635"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://pubs.acs.org/jpclcd/article-supplement/1471206/txt/jz8b00635_si_002/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://pubs.acs.org/doi/suppl/10.1021/acs.jpclett.8b00635/suppl_file/jz8b00635_si_002.txt"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "约1,000条实验记录；共轭聚合物结构与有机光伏性能。",
          "metrics": [
            {
              "value": "约1,000条实验记录",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "有机光伏器件表现受到聚合物结构和器件条件共同影响，单凭某个分子能级难以可靠预测最终效率。",
            "problem": "该论文研究随机森林是否能从结构指纹与整理的器件资料中分类光伏性能，并辅助候选设计。",
            "method": "作者整理约千条实验器件记录，附 SMILES、分子量和光电参数，对指纹分类进行比较，并通过设计合成候选进行示范。",
            "experiments": "论文的分类标签来源于 PCE 等器件表现分组；公开 TXT 还含 Jsc、Voc、FF 等信息。独立材料、器件记录和重复实验的计数应区分。"
          },
          "dataset": {
            "scale": "约1,000条实验记录；共轭聚合物结构与有机光伏性能。",
            "unit": "文献器件实验记录，不必一条对应一种材料",
            "representation": "聚合物 SMILES、分子量与光电描述",
            "format": "ACS 免费 TXT 补充数据；原深层地址可能受防爬限制",
            "labels": "PCE、Jsc、Voc、FF 等实验器件量",
            "tasks": [
              "光伏表现分类 / 回归",
              "结构指纹比较"
            ],
            "applications": [
              "研究结构表示与器件条件对效率预测的贡献。",
              "建立按材料分组的光伏基准。"
            ],
            "limitations": [
              "同材料的多个器件记录跨集合会造成泄漏。",
              "效率依赖受体和加工条件，不能解释为纯聚合物内禀常数。"
            ],
            "access": "论文声明补充 TXT 免费；本次文件直链受访问限制，不能声称已完成下载",
            "accessDescription": "论文声明补充 TXT 免费；本次文件直链受访问限制，不能声称已完成下载。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "聚合物",
                "description": "SMILES、名称与分子量"
              },
              {
                "name": "器件量",
                "description": "PCE、Jsc、Voc 和 FF"
              },
              {
                "name": "来源 / 条件",
                "description": "参考文献及有效实验上下文"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.jpclett.8b00635"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://pubs.acs.org/jpclcd/article-supplement/1471206/txt/jz8b00635_si_002/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://pubs.acs.org/doi/suppl/10.1021/acs.jpclett.8b00635/suppl_file/jz8b00635_si_002.txt"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "350 donor materials, including small molecules and a polymer subset; organic photovoltaic performance and electronic properties.",
          "metrics": [
            {
              "value": "350 donor materials, including small molecules and a polymer subset",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Quantum predictions need paired experimental data for OPV calibration.",
            "problem": "HOPV15 pairs experiments with multiple DFT methods for calibration.",
            "method": "Literature data for 350 donors are paired with multi-conformer, multi-functional quantum calculations.",
            "experiments": "The data paper enables calibration rather than a single ML ranking; donors include small molecules and polymer-related structures."
          },
          "dataset": {
            "scale": "350 donor materials, including small molecules and a polymer subset; organic photovoltaic performance and electronic properties.",
            "unit": "Donor material with multiple conformers and computational methods",
            "representation": "Donor structures, conformers and electronic properties",
            "format": "HOPV data files hosted on Figshare",
            "labels": "Literature experiments and multi-method quantum labels",
            "tasks": [
              "Experiment–calculation calibration",
              "Quantum-method comparison"
            ],
            "applications": [
              "Compare method-dependent errors in electronic properties.",
              "Create polymer-specific models after filtering."
            ],
            "limitations": [
              "Group conformers and methods by material.",
              "Record filtering rules for mixed donor types."
            ],
            "access": "Public Figshare download through the normalized dataset page.",
            "accessDescription": "Public Figshare download through the normalized dataset page.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Donor",
                "description": "Material structure and identity"
              },
              {
                "name": "Experiment",
                "description": "Literature measurement and device information"
              },
              {
                "name": "Quantum calculation",
                "description": "Conformer, method and electronic target"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1038/sdata.2016.86"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://figshare.com/articles/HOPV15_Dataset/1610063/4"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://figshare.com/articles/dataset/HOPV15_Dataset/1610063/4"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "350种给体材料，包含小分子与聚合物子集；有机光伏性能与电子性质。",
          "metrics": [
            {
              "value": "350种给体材料，包含小分子与聚合物子集",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "量子计算与真实光伏器件的性质不完全一致，缺少成对的实验—理论资料会妨碍校准和方法比较。",
            "problem": "HOPV15 建立统一的实验与多种 DFT 计算对照资源，研究计算方法如何映射到材料实际表现。",
            "method": "作者从文献汇集 350 个供体材料，为其多个构象进行多泛函量子计算，并与实验性质连接，保留分子及其计算层级。",
            "experiments": "这是一篇数据论文，重点是实验—计算的可比性而非统一 ML 排名。材料包含小分子和聚合物相关结构，完整库不能直接称为纯聚合物数据集。"
          },
          "dataset": {
            "scale": "350种给体材料，包含小分子与聚合物子集；有机光伏性能与电子性质。",
            "unit": "供体材料及对应多构象 / 多计算方法记录",
            "representation": "供体结构、构象与电子性质",
            "format": "Figshare 的 HOPV 数据文件",
            "labels": "文献实验与多方法量子化学标签",
            "tasks": [
              "实验—计算校准",
              "量子方法比较"
            ],
            "applications": [
              "量化不同计算方法对电子性质的偏差。",
              "提取聚合物子集后建立相应模型。"
            ],
            "limitations": [
              "同一材料的多个构象和泛函计算必须同组。",
              "供体材料类型混合，必须记录筛选规则。"
            ],
            "access": "Figshare 公开下载；规范化数据页面可替代旧版路径",
            "accessDescription": "Figshare 公开下载；规范化数据页面可替代旧版路径。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "供体",
                "description": "材料结构与身份"
              },
              {
                "name": "实验",
                "description": "文献测量与器件信息"
              },
              {
                "name": "量子计算",
                "description": "构象、方法与电子目标"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1038/sdata.2016.86"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://figshare.com/articles/HOPV15_Dataset/1610063/4"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://figshare.com/articles/dataset/HOPV15_Dataset/1610063/4"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "809 experiments covering 12 materials and 57 sources; electrospinning parameters and fiber morphology.",
          "metrics": [
            {
              "value": "809 experiments covering 12 materials and 57 sources",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Electrospun morphology depends jointly on material, solution, equipment and environment.",
            "problem": "The resource aligns process inputs with morphology outputs for traceable analysis.",
            "method": "Curation covers 809 experiments from 57 sources and twelve materials, with exploratory and material-specific regression notebooks.",
            "experiments": "Material-specific prediction examples do not establish generalization to new equipment or chemistry."
          },
          "dataset": {
            "scale": "809 experiments covering 12 materials and 57 sources; electrospinning parameters and fiber morphology.",
            "unit": "Electrospinning experiment with process and morphology records",
            "representation": "Polymer, solution, equipment settings and fiber descriptors",
            "format": "Repository data and EDA/regression notebooks",
            "labels": "Experimental process inputs and nanofiber morphology",
            "tasks": [
              "Process–morphology regression",
              "Multi-source process analysis"
            ],
            "applications": [
              "Estimate process windows for a specified material.",
              "Compare within-material and cross-material transfer."
            ],
            "limitations": [
              "Group experiments by publication/equipment.",
              "Missing conditions and measurement differences limit recommendations."
            ],
            "access": "Public repository with search strategies, data and analysis.",
            "accessDescription": "Public repository with search strategies, data and analysis.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Material / solution",
                "description": "Material type and formulation"
              },
              {
                "name": "Process",
                "description": "Available voltage, flow and geometry settings"
              },
              {
                "name": "Morphology / provenance",
                "description": "Fiber outcome and source reference"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41597-025-06520-5"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/taltechloc/Cogni-e-SpinDB"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "809条实验记录、12种材料、57个来源；静电纺丝参数与纤维形貌。",
          "metrics": [
            {
              "value": "809条实验记录、12种材料、57个来源",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "静电纺丝的纤维形貌同时受材料、溶液、设备与环境影响，分散的小型实验难以训练跨材料有效的模型。",
            "problem": "Cogni-e-SpinDB 希望统一工艺输入与纤维形貌输出，支持可追溯的加工参数分析，而非只发布无条件的纤维直径列表。",
            "method": "作者汇集 57 个来源的 809 次实验，覆盖 12 类材料，整理工艺与材料变量，并提供探索分析、尾部分布和分材料回归 notebooks。",
            "experiments": "配套分析包括 PVDF、PVA 等材料的预测。样本来源与材料分布不均，随机划分性能不能代表新设备或新材料泛化。"
          },
          "dataset": {
            "scale": "809条实验记录、12种材料、57个来源；静电纺丝参数与纤维形貌。",
            "unit": "一次静电纺丝实验及其工艺 / 形貌记录",
            "representation": "聚合物、溶液条件、设备设置与纤维描述",
            "format": "仓库 data 与 EDA / 回归 notebooks",
            "labels": "实验工艺输入与纳米纤维形貌",
            "tasks": [
              "工艺—形貌回归",
              "多来源加工数据分析"
            ],
            "applications": [
              "为指定材料估计工艺窗口和纤维尺寸变化。",
              "比较同材料跨来源与跨材料两种泛化。"
            ],
            "limitations": [
              "同文献 / 同设备实验应分组，以免学到来源特征。",
              "缺失条件与测量方法差异会限制工艺推荐。"
            ],
            "access": "公开仓库，包含检索策略、数据和分析代码",
            "accessDescription": "公开仓库，包含检索策略、数据和分析代码。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "材料 / 溶液",
                "description": "材料种类与配方条件"
              },
              {
                "name": "工艺",
                "description": "电压、流量与几何等有效设置"
              },
              {
                "name": "形貌 / 来源",
                "description": "纤维结果与文章出处"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41597-025-06520-5"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/taltechloc/Cogni-e-SpinDB"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Size not specified; ring-opening polymerization thermodynamics of polar cyclic monomers.",
          "metrics": [
            {
              "value": "Size not specified",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Chemical recycling requires comparable polymerization/depolymerization thermodynamics.",
            "problem": "TROPIC organizes ring-opening thermodynamics for polymerization and recycling analysis.",
            "method": "Enthalpy, entropy and ceiling temperature are linked to monomer structure, conditions and calculation methods via web/API access.",
            "experiments": "The resource supports analysis rather than one model ranking; ceiling temperatures depend on definitions and conditions."
          },
          "dataset": {
            "scale": "Size not specified; ring-opening polymerization thermodynamics of polar cyclic monomers.",
            "unit": "Monomer/reaction thermodynamic record under defined conditions",
            "representation": "Cyclic monomer, reaction and thermodynamic conditions",
            "format": "Web interface, REST JSON API and Python client",
            "labels": "Polymerization ΔH, ΔS, ceiling temperature and related quantities",
            "tasks": [
              "Thermodynamic prediction",
              "Recyclable-monomer screening"
            ],
            "applications": [
              "Compare polymerization/recycling tendencies within monomer classes.",
              "Build models retaining calculation-method and condition provenance."
            ],
            "limitations": [
              "Retain concentration, solvent, standard state and method.",
              "Thermodynamic feasibility does not guarantee fast kinetics or practical recycling."
            ],
            "access": "Public website/API with documented reactions queries and filters.",
            "accessDescription": "Public website/API with documented reactions queries and filters.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Monomer / reaction",
                "description": "Structure and ring-opening relationship"
              },
              {
                "name": "Thermodynamics",
                "description": "Enthalpy, entropy, temperature and units"
              },
              {
                "name": "Conditions / method",
                "description": "Experimental provenance or calculation level"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d5fd00098j"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://polytropic.org/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://polytropic.org/docs"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/virtualatoms/tropic"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "规模未注明；极性环状单体开环聚合热力学。",
          "metrics": [
            {
              "value": "规模未注明",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "化学回收设计需要考虑聚合与解聚的热力学平衡，而这些参数散落在不同实验方法与计算级别的研究中。",
            "problem": "TROPIC 汇集极性环状单体开环聚合的热力学信息，回答哪些单体在指定条件下更可能聚合或回收。",
            "method": "资源把聚合焓、聚合熵和上限温度等参数与单体结构、实验条件或计算方法关联，通过网页和 REST API 提供检索。",
            "experiments": "论文主要验证数据组织和分析价值，不是统一性质排行榜。上限温度依赖浓度等定义，实验与计算值不能在忽略条件时直接合并。"
          },
          "dataset": {
            "scale": "规模未注明；极性环状单体开环聚合热力学。",
            "unit": "一种单体 / 反应在指定方法与条件下的热力学记录",
            "representation": "环状单体结构、反应与热力学条件",
            "format": "网页、REST JSON API 与 Python 客户端",
            "labels": "聚合 ΔH、ΔS、上限温度等热力学量",
            "tasks": [
              "热力学性质预测",
              "可回收单体筛选"
            ],
            "applications": [
              "比较同类环状单体的聚合 / 解聚倾向。",
              "建立有计算方法和实验条件标记的多保真模型。"
            ],
            "limitations": [
              "需保留浓度、溶剂、标准态和计算方法。",
              "热力学可行不等于动力学快速或实际可回收。"
            ],
            "access": "公开网页与 API；文档说明 reactions 查询及筛选参数",
            "accessDescription": "公开网页与 API；文档说明 reactions 查询及筛选参数。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "单体 / 反应",
                "description": "结构和开环聚合关联"
              },
              {
                "name": "热力学量",
                "description": "焓、熵、温度与单位"
              },
              {
                "name": "条件 / 方法",
                "description": "实验来源或计算级别"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d5fd00098j"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://polytropic.org/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://polytropic.org/docs"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/virtualatoms/tropic"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Size not specified; styrene–MMA copolymerization experiments for multi-objective Bayesian optimization.",
          "metrics": [
            {
              "value": "Size not specified",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Copolymer molecular-weight and composition objectives can conflict.",
            "problem": "The study uses multi-objective Bayesian optimization for styrene–MMA experiments and interprets Pareto trade-offs.",
            "method": "Surrogate modeling iteratively selects experiments, with partial-dependence and quantum analyses interpreting trade-offs.",
            "experiments": "Optimization trajectories and Pareto analyses are demonstrated; per-round counts must be checked rather than assumed independent sampling."
          },
          "dataset": {
            "scale": "Size not specified; styrene–MMA copolymerization experiments for multi-objective Bayesian optimization.",
            "unit": "Experimental observation within an optimization round",
            "representation": "Copolymer formulation, reaction settings and multiple objectives",
            "format": "Repository files and notebooks organized by target and round",
            "labels": "Experimental objectives distinct from surrogate outputs",
            "tasks": [
              "Multi-objective experimental optimization",
              "Pareto trade-off interpretation"
            ],
            "applications": [
              "Compare acquisition-function sample efficiency.",
              "Explain competing responses to process changes."
            ],
            "limitations": [
              "Sequential data have acquisition bias.",
              "Respect chronology when replaying optimization."
            ],
            "access": "Public experimental workflow; locate observations within Target subdirectories.",
            "accessDescription": "Public experimental workflow; locate observations within Target subdirectories.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Conditions",
                "description": "Feed, formulation and reaction settings"
              },
              {
                "name": "Objectives",
                "description": "Measured responses and objective direction"
              },
              {
                "name": "Round",
                "description": "Chronology of observations and recommendations"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acsaenm.5c00309"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/MI-Lab-NAIST/Multi-objective_Bayesian_optimization_for_experimental_design_in_copolymerization"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "规模未注明；苯乙烯–MMA共聚实验与多目标贝叶斯优化。",
          "metrics": [
            {
              "value": "规模未注明",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "共聚物的分子量、组成等目标常相互制约，逐次单目标试验很难高效找到可接受的折中工艺。",
            "problem": "论文研究多目标贝叶斯优化怎样指导苯乙烯—MMA 共聚实验，并进一步解释 Pareto 前沿的化学来源。",
            "method": "以实验条件为输入建立代理模型，迭代推荐实验；再用偏依赖分析和量子化学计算解释目标间的折中，仓库按 Target_1、Target_2 保存流程。",
            "experiments": "研究展示目标性质优化与 Pareto 前沿分析。目录未给统一实验总数，应按每轮与各目标目录核对，不能把优化轨迹当作独立随机采样数据库。"
          },
          "dataset": {
            "scale": "规模未注明；苯乙烯–MMA共聚实验与多目标贝叶斯优化。",
            "unit": "一次实验 / 一轮优化中的观测",
            "representation": "共聚配方、反应条件和多目标性质",
            "format": "按目标和轮次组织的仓库文件与 notebooks",
            "labels": "实验目标性质与代理模型输出需区分",
            "tasks": [
              "多目标实验优化",
              "Pareto 折中解释"
            ],
            "applications": [
              "比较不同采集函数的样本效率。",
              "分析工艺变化为何改善一个目标却损害另一个目标。"
            ],
            "limitations": [
              "顺序优化数据存在选择偏差，不是均匀覆盖的随机实验。",
              "回放优化必须按时间顺序隔离未来实验。"
            ],
            "access": "作者仓库公开实验工作流；具体实验表需按 Target 子目录定位",
            "accessDescription": "作者仓库公开实验工作流；具体实验表需按 Target 子目录定位。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "实验条件",
                "description": "进料、配方和有效反应设置"
              },
              {
                "name": "目标",
                "description": "实验响应与优化方向"
              },
              {
                "name": "轮次",
                "description": "观察与推荐的时间顺序"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acsaenm.5c00309"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/MI-Lab-NAIST/Multi-objective_Bayesian_optimization_for_experimental_design_in_copolymerization"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "2,500 radical–monomer combinations from 50 monomers, with 24 descriptors; free-radical copolymerization.",
          "metrics": [
            {
              "value": "2,500 radical–monomer combinations from 50 monomers, with 24 descriptors",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Copolymer reactivity depends on mechanistic electronic, steric and energetic factors.",
            "problem": "CopDDB tests mechanistic descriptors for data-limited copolymer learning.",
            "method": "Calculations produce 24 descriptors for 2,500 directed radical–monomer pairs from fifty monomers.",
            "experiments": "The release supports copolymer ML applications; its pair count is a computational-descriptor count, not experimental labels."
          },
          "dataset": {
            "scale": "2,500 radical–monomer combinations from 50 monomers, with 24 descriptors; free-radical copolymerization.",
            "unit": "Directed radical–monomer pair",
            "representation": "Monomer SMILES, radical fragments and calculated structures",
            "format": "CSV descriptors, XYZ geometries and Python queries",
            "labels": "Computed reaction energies, barriers and related descriptors",
            "tasks": [
              "Mechanistic descriptor construction",
              "Copolymer property modeling"
            ],
            "applications": [
              "Join descriptors to CoPolDB experiments.",
              "Compare mechanistic and structural representations."
            ],
            "limitations": [
              "A-radical/B-monomer and the reverse are not equivalent.",
              "Calculated descriptors are not experimental reaction rates."
            ],
            "access": "Public CSV/XYZ and Python package with file links in README.",
            "accessDescription": "Public CSV/XYZ and Python package with file links in README.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Reaction pair",
                "description": "Radical/monomer identity and direction"
              },
              {
                "name": "Descriptors",
                "description": "Energetic and electronic descriptors"
              },
              {
                "name": "Geometry",
                "description": "Associated calculated structure"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d4dd00266k"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/hatanaka-lab/CopDDB"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "50种单体构成2,500组自由基–单体组合、24项描述符；自由基共聚反应。",
          "metrics": [
            {
              "value": "50种单体构成2,500组自由基–单体组合、24项描述符",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "共聚反应活性与单体电子、空间及反应能垒相关，纯结构指纹在小样本情况下未必能表达这些机制。",
            "problem": "CopDDB 研究高质量反应描述符是否能帮助小量实验下的共聚性质与活性比预测。",
            "method": "作者对 50 种单体形成的 2,500 个自由基—单体有向组合计算早期自由基聚合反应能、活化能等 24 类描述信息，并提供结构文件与查询工具。",
            "experiments": "论文将描述符用于共聚相关 ML 任务。该库首先是描述符库，2,500 个组合不是 2,500 次实验，也不是完整的实验活性比标签表。"
          },
          "dataset": {
            "scale": "50种单体构成2,500组自由基–单体组合、24项描述符；自由基共聚反应。",
            "unit": "有方向的自由基—单体组合",
            "representation": "单体 SMILES、自由基片段及计算结构",
            "format": "CSV 描述符、XYZ 几何与 Python 查询接口",
            "labels": "计算反应能、活化能与相关描述符",
            "tasks": [
              "机理描述符构建",
              "共聚性质建模"
            ],
            "applications": [
              "将计算描述符与 CoPolDB 实验记录配对。",
              "比较反应机理信息和纯结构指纹。"
            ],
            "limitations": [
              "A 自由基加 B 单体与反方向不一定相同。",
              "计算设置与缺失值处理需遵循文档，不能直接等同实验反应速率。"
            ],
            "access": "公开 CSV、XYZ 与 Python 包；README 提供具体文件链接",
            "accessDescription": "公开 CSV、XYZ 与 Python 包；README 提供具体文件链接。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "反应对",
                "description": "自由基和单体身份 / 方向"
              },
              {
                "name": "描述符",
                "description": "反应能垒和电子结构信息"
              },
              {
                "name": "几何",
                "description": "对应计算结构"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d4dd00266k"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/hatanaka-lab/CopDDB"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "795 curated cases, expanded to 3,932 HTA and 2,965 M2P records; polymerization and retrosynthesis prediction.",
          "metrics": [
            {
              "value": "795 curated cases, expanded to 3,932 HTA and 2,965 M2P records",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Polymerization data are scarce and differ from ordinary small-molecule reactions.",
            "problem": "The study tests transfer learning for polymerization reaction prediction.",
            "method": "A 795-case set is expanded through HTA/M2P representations for forward and reverse sequence modeling.",
            "experiments": "The release has 3,932 HTA and 2,965 M2P rows, with reported forward/reverse accuracy around 80%/60% under its protocol."
          },
          "dataset": {
            "scale": "795 curated cases, expanded to 3,932 HTA and 2,965 M2P records; polymerization and retrosynthesis prediction.",
            "unit": "Original reaction case versus expanded representation row",
            "representation": "Monomer/product reaction strings and polymer connections",
            "format": "Materials Cloud CSV files and trained_models.zip",
            "labels": "Reaction input/output pairs",
            "tasks": [
              "Forward polymerization prediction",
              "Monomer retrosynthesis"
            ],
            "applications": [
              "Evaluate pretraining in small polymerization datasets.",
              "Analyze errors across repeat-unit encodings."
            ],
            "limitations": [
              "Keep augmented representations of a reaction together.",
              "Accuracy depends on encoding and evaluation protocol."
            ],
            "access": "Public Materials Cloud CSVs, file description and model archive.",
            "accessDescription": "Public Materials Cloud CSVs, file description and model archive.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Reaction input",
                "description": "Monomer and available condition encoding"
              },
              {
                "name": "Reaction output",
                "description": "Target polymer or retrosynthetic monomers"
              },
              {
                "name": "Case linkage",
                "description": "Link original and expanded cases"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41524-024-01304-8"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://archive.materialscloud.org/record/2024.40"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "Curated reactions",
            "Polymer encoding",
            "Language-model transfer",
            "Forward / reverse prediction"
          ]
        },
        "zh-CN": {
          "summary": "795个整理案例，扩展为3,932条HTA与2,965条M2P记录；聚合反应与逆合成预测。",
          "metrics": [
            {
              "value": "795个整理案例，扩展为3,932条HTA与2,965条M2P记录",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合反应与普通小分子反应的表示不同，可用于训练正向和逆向模型的人工标注聚合数据有限。",
            "problem": "论文探索化学语言模型的迁移学习能否减少聚合反应预测所需的专用标注。",
            "method": "作者整理 795 条原始反应案例，按 HTA、M2P 等表示扩展为训练记录，在化学序列模型中执行从单体到聚合物及逆合成预测。",
            "experiments": "发布版含 3,932 条 HTA、2,965 条 M2P，论文给出正向约 80%、逆向约 60% 的准确率；扩展记录不代表新增独立实验案例。"
          },
          "dataset": {
            "scale": "795个整理案例，扩展为3,932条HTA与2,965条M2P记录；聚合反应与逆合成预测。",
            "unit": "原始反应案例与表示扩展记录分别计数",
            "representation": "单体 / 产物反应字符串及聚合连接表示",
            "format": "Materials Cloud CSV 与 trained_models.zip",
            "labels": "反应输入—输出配对",
            "tasks": [
              "聚合反应正向预测",
              "单体逆合成"
            ],
            "applications": [
              "比较预训练对小样本聚合反应任务的作用。",
              "分析不同重复单元表示的错误类型。"
            ],
            "limitations": [
              "同一反应的增强 / 扩展表示必须放同一划分。",
              "准确率依赖所用表示与评估协议，不能跨论文直接比较。"
            ],
            "access": "Materials Cloud 公开 CSV、文件说明和模型归档",
            "accessDescription": "Materials Cloud 公开 CSV、文件说明和模型归档。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "反应输入",
                "description": "单体及反应条件的有效表示"
              },
              {
                "name": "反应输出",
                "description": "目标聚合物或逆向单体"
              },
              {
                "name": "案例关联",
                "description": "追溯原始案例与扩展形式"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41524-024-01304-8"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://archive.materialscloud.org/record/2024.40"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "整理反应案例",
            "聚合反应表示",
            "语言模型迁移",
            "正向 / 逆向预测"
          ]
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
      },
      "detail": {
        "en": {
          "summary": "864 monomers, 1,954 copolymer pairs, and 2,991 records; copolymerization reactivity ratios.",
          "metrics": [
            {
              "value": "864 monomers, 1,954 copolymer pairs, and 2,991 records",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Copolymer reactivity ratios vary across studies and conditions.",
            "problem": "CoPolDB links monomers, copolymers and individual reactivity-ratio measurements.",
            "method": "Literature curation supports structure queries, composition curves, r1/r2 plots and similar-monomer suggestions.",
            "experiments": "The catalog version contains 864 monomers, 1,954 pairs and 2,991 records, representing different entity levels."
          },
          "dataset": {
            "scale": "864 monomers, 1,954 copolymer pairs, and 2,991 records; copolymerization reactivity ratios.",
            "unit": "Reactivity-ratio measurement for a monomer pair under reported conditions",
            "representation": "Monomer SMILES/InChI and binary-copolymer relationships",
            "format": "Online records/plots; help lists CSV/API downloads as planned",
            "labels": "Experimental r1/r2 with available confidence intervals",
            "tasks": [
              "Reactivity-ratio prediction",
              "Composition and alternative-monomer analysis"
            ],
            "applications": [
              "Compare repeat measurements for one monomer pair.",
              "Join experimental ratios with computed descriptors."
            ],
            "limitations": [
              "Swapping monomer order swaps r1/r2.",
              "Browsing does not imply a current full-database download."
            ],
            "access": "Public queries; check official help for actual CSV/API export availability.",
            "accessDescription": "Public queries; check official help for actual CSV/API export availability.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Monomer pair",
                "description": "Structures, ordering and names"
              },
              {
                "name": "Reactivity ratios",
                "description": "r1, r2 and uncertainty"
              },
              {
                "name": "Reference conditions",
                "description": "Reference, conditions and repeated measurements"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d3py01372c"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://copoldb.jp/help/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "864种单体、1,954种共聚物组合、2,991条记录；共聚反应活性比。",
          "metrics": [
            {
              "value": "864种单体、1,954种共聚物组合、2,991条记录",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "共聚活性比决定产物组成与序列趋势，但同一单体对在不同文献中的活性比可能不同，查阅和比较成本较高。",
            "problem": "CoPolDB 提供把单体、共聚物与具体活性比记录联起来的图形化入口，帮助比较同一对单体的多次实验。",
            "method": "数据库从文献整理二元自由基共聚信息，提供单体结构检索、组成曲线与 r1/r2 散点图，并可按结构相似性寻找替代单体。",
            "experiments": "目录对应版本记录 864 种单体、1,954 对共聚组合和 2,991 条记录。三种计数描述不同实体，重复材料对的多个测量是数据价值的一部分。"
          },
          "dataset": {
            "scale": "864种单体、1,954种共聚物组合、2,991条记录；共聚反应活性比。",
            "unit": "某单体对在具体文献条件下的活性比测量",
            "representation": "单体 SMILES / InChI 与二元共聚关联",
            "format": "在线查询、结构与交互图；帮助页将 CSV/API 下载列为计划功能",
            "labels": "实验 r1、r2 及可用置信区间",
            "tasks": [
              "活性比预测",
              "共聚组成与候选单体分析"
            ],
            "applications": [
              "比较同单体对在不同条件下的结果分散度。",
              "把实验比值与计算描述符结合建模。"
            ],
            "limitations": [
              "交换单体顺序会交换 r1/r2，须统一约定。",
              "在线可查询不意味着当前已提供整库下载。"
            ],
            "access": "公开查询；正式 CSV/API 导出状态以官方帮助页为准",
            "accessDescription": "公开查询；正式 CSV/API 导出状态以官方帮助页为准。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "单体对",
                "description": "结构、顺序与名称"
              },
              {
                "name": "活性比",
                "description": "r1、r2 和不确定性"
              },
              {
                "name": "参考条件",
                "description": "文献、实验条件与重复记录"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d3py01372c"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://copoldb.jp/help/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "745 records; PVDF electrospinning conditions and fiber properties.",
          "metrics": [
            {
              "value": "745 records",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "PVDF fiber behavior depends on solvents, concentration and electrospinning settings.",
            "problem": "FEAD combines literature and experimental observations for process–fiber analysis.",
            "method": "A 745-record compilation combines 52 references, experiments and computed solubility-related descriptors.",
            "experiments": "The release is a dataset, excluding surfactant- and electrolyte-modified spinning experiments."
          },
          "dataset": {
            "scale": "745 records; PVDF electrospinning conditions and fiber properties.",
            "unit": "PVDF electrospinning experiment or literature observation",
            "representation": "Material, solvent mixture, process and compatibility descriptors",
            "format": "07_metadata.xlsx spreadsheet",
            "labels": "Experimental fiber properties and computed auxiliary descriptors",
            "tasks": [
              "Process–fiber modeling",
              "Solvent-descriptor analysis"
            ],
            "applications": [
              "Analyze solvent selection and mixture effects.",
              "Compare process variables with compatibility features."
            ],
            "limitations": [
              "Check measurement differences and missingness by source.",
              "Do not directly extend conclusions to excluded additive systems."
            ],
            "access": "Public Zenodo spreadsheet release, approximately 424.5 kB.",
            "accessDescription": "Public Zenodo spreadsheet release, approximately 424.5 kB.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Solution / process",
                "description": "Concentration, solvent ratio and spinning settings"
              },
              {
                "name": "Fiber outcome",
                "description": "Experimental morphology/property observations"
              },
              {
                "name": "Computed descriptors",
                "description": "Compatibility parameters including RED"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://zenodo.org/records/13938532"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "745条记录；PVDF静电纺丝工艺与纤维性质。",
          "metrics": [
            {
              "value": "745条记录",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "PVDF 纤维性能受溶剂、浓度和纺丝设置多因素控制，单篇实验的数据量与条件覆盖通常不足以训练稳定模型。",
            "problem": "FEAD 将分散文献与实验记录整理为多因素数据，用于探索工艺和溶剂相容性与纤维结果之间的关系。",
            "method": "资料来自 52 个参考来源并辅以作者实验及计算，整理 745 条记录；部分工艺变量来自实验，溶解度参数、相互作用半径和 RED 等为计算量。",
            "experiments": "该发布是数据资源而非统一模型竞赛。其中特意不包含使用表面活性剂和电解质调节黏度 / 电导的实验，界定了适用数据域。"
          },
          "dataset": {
            "scale": "745条记录；PVDF静电纺丝工艺与纤维性质。",
            "unit": "一组 PVDF 纺丝实验 / 文献观测",
            "representation": "材料、溶剂组合、工艺参数与相容性描述",
            "format": "07_metadata.xlsx",
            "labels": "实验纤维性质与计算辅助描述符",
            "tasks": [
              "工艺—纤维性质建模",
              "溶剂描述符分析"
            ],
            "applications": [
              "分析溶剂选择和配比对纤维形成的影响。",
              "比较直接工艺变量与计算相容性特征。"
            ],
            "limitations": [
              "文献来源间测量和缺失情况不同，需进行分来源质量检查。",
              "排除的添加剂体系不应直接沿用该库结论。"
            ],
            "access": "Zenodo 公开 Excel 版本，约 424.5 kB",
            "accessDescription": "Zenodo 公开 Excel 版本，约 424.5 kB。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "溶液 / 工艺",
                "description": "浓度、溶剂比与纺丝设置"
              },
              {
                "name": "纤维结果",
                "description": "实验形貌 / 性质记录"
              },
              {
                "name": "计算描述符",
                "description": "相容性参数与 RED 等"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://zenodo.org/records/13938532"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "592 experiments from 52 papers; RAFT polymerization-induced self-assembly and morphology.",
          "metrics": [
            {
              "value": "592 experiments from 52 papers",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "PISA morphology depends on chemistry, composition and conditions, including coexisting phases.",
            "problem": "PISA_ML seeks interpretable calibrated morphology probabilities and tests new core/corona combinations.",
            "method": "A 592-experiment literature set supports linear, additive and rule/tree models with combined morphology probabilities.",
            "experiments": "Evaluation distinguishes new conditions from new chemistry; additive terms expose effects and accommodate morphology combinations."
          },
          "dataset": {
            "scale": "592 experiments from 52 papers; RAFT polymerization-induced self-assembly and morphology.",
            "unit": "PISA synthesis condition and observed morphology",
            "representation": "Core/corona chemistry, chain parameters and conditions",
            "format": "Data directory and Python/notebook modeling code",
            "labels": "Experimental morphology, including coexisting combinations",
            "tasks": [
              "Multilabel morphology prediction",
              "New-chemistry extrapolation"
            ],
            "applications": [
              "Map likely morphology windows for a core/corona system.",
              "Compare calibration and interpretability."
            ],
            "limitations": [
              "Retain source-dependent morphology definitions.",
              "Group papers or monomer combinations for extrapolation."
            ],
            "access": "Public code/data for curation, evaluation and phase-diagram computation.",
            "accessDescription": "Public code/data for curation, evaluation and phase-diagram computation.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Chemistry",
                "description": "Core, corona and chain information"
              },
              {
                "name": "Conditions",
                "description": "Formulation and synthesis variables"
              },
              {
                "name": "Morphology",
                "description": "Single or coexisting phase labels"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.jcim.3c00460"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/marioboley/PISA_ML"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "来自52篇论文的592组实验；RAFT聚合诱导自组装与形貌。",
          "metrics": [
            {
              "value": "来自52篇论文的592组实验",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合诱导自组装的形貌同时依赖单体化学、配比和实验条件，简单规则难以覆盖球、蠕虫、囊泡及共存形貌。",
            "problem": "PISA_ML 希望预测可解释且校准的形貌概率，并区分熟悉体系内的插值与新核 / 冠单体组合的外推。",
            "method": "作者从 52 篇文献整理 592 个 RAFT-PISA 实验，分别构造线性、广义加性及规则 / 树集成模型，再组合各形貌的概率。",
            "experiments": "论文比较已知单体组合中的新条件与未见组合两类预测；模型项可解释条件效应，混合形貌也不能简单强制成单一类别。"
          },
          "dataset": {
            "scale": "来自52篇论文的592组实验；RAFT聚合诱导自组装与形貌。",
            "unit": "一组 PISA 合成条件及观察形貌",
            "representation": "核 / 冠单体、链参数与实验条件",
            "format": "data 目录、数据处理与模型 notebooks / Python",
            "labels": "实验形貌，允许共存或组合标签",
            "tasks": [
              "形貌多标签预测",
              "新化学组合外推"
            ],
            "applications": [
              "为特定核 / 冠体系推荐可能的形貌窗口。",
              "比较可解释模型与黑箱分类器的校准。"
            ],
            "limitations": [
              "形貌类别及判定方法可能因文献不同，应保留出处。",
              "同文章或同单体组合的数据不应同时充当独立外推测试。"
            ],
            "access": "公开代码和数据，包含数据整理、评价和相图计算流程",
            "accessDescription": "公开代码和数据，包含数据整理、评价和相图计算流程。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "化学组成",
                "description": "核、冠与链信息"
              },
              {
                "name": "实验条件",
                "description": "配方与合成变量"
              },
              {
                "name": "形貌",
                "description": "单相或共存形貌标签"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.jcim.3c00460"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/marioboley/PISA_ML"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Size not specified; IUPAC-curated free-radical polymerization rate coefficients and kinetic parameters.",
          "metrics": [
            {
              "value": "Size not specified",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Kinetic modeling needs reliable rate coefficients with consistent conditions and units.",
            "problem": "The IUPAC resource makes recommended kinetic data searchable and machine-readable.",
            "method": "Committee curation links rate coefficients to conditions; the initial focus is propagation, accessible through web/Python interfaces.",
            "experiments": "The paper demonstrates software integration; raw points, fitted temperature laws and recommendations are distinct records."
          },
          "dataset": {
            "scale": "Size not specified; IUPAC-curated free-radical polymerization rate coefficients and kinetic parameters.",
            "unit": "Rate coefficient or parameterization for a monomer/reaction",
            "representation": "Monomer identity, reaction type, temperature and parameter definition",
            "format": "SQL-backed website and Python access; current endpoint unverified",
            "labels": "Evaluated or recommended kinetic parameters",
            "tasks": [
              "Kinetic-parameter retrieval",
              "Polymerization kinetic simulation"
            ],
            "applications": [
              "Choose sourced parameters within their validity ranges.",
              "Study sensitivity to temperature models and sources."
            ],
            "limitations": [
              "Check units, reaction definitions and temperature ranges.",
              "The endpoint timed out; article access does not verify current data access."
            ],
            "access": "Web/machine access service; current sql.polymatter.net connectivity is unverified.",
            "accessDescription": "Web/machine access service; current sql.polymatter.net connectivity is unverified.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Reaction / monomer",
                "description": "Chemical process associated with a parameter"
              },
              {
                "name": "Coefficient / fit",
                "description": "Rate value or temperature function"
              },
              {
                "name": "Validity range",
                "description": "Conditions, uncertainty and source"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/D1PY00544H"
            },
            {
              "label": "Data release and method documentation",
              "url": "http://sql.polymatter.net/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "规模未注明；IUPAC整理的自由基聚合速率系数与动力学参数。",
          "metrics": [
            {
              "value": "规模未注明",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "自由基聚合动力学模型需要可靠速率系数，但分散的测量、温度拟合和单位约定增加了重复查找与误用风险。",
            "problem": "该 IUPAC 资源将推荐动力学数据变成可检索、可机器读取的数据库，帮助模拟软件直接调用可信参数。",
            "method": "由专业委员会整理文献系数与适用条件，论文描述网页和 Python 查询方式；最初主体是链增长传播速率系数，后续可扩展其他参数。",
            "experiments": "论文展示数据库和代码集成能力，不是监督学习测试集。使用时需区别原始测点、温度关系拟合和推荐参数，避免把相关记录当作独立观测。"
          },
          "dataset": {
            "scale": "规模未注明；IUPAC整理的自由基聚合速率系数与动力学参数。",
            "unit": "单体 / 反应的速率系数或参数化关系",
            "representation": "单体身份、反应类型、温度与参数定义",
            "format": "SQL 网页和 Python 访问方式；当前网络端点不可验证",
            "labels": "实验评估 / 推荐的动力学参数",
            "tasks": [
              "动力学参数检索",
              "聚合反应动力学模拟"
            ],
            "applications": [
              "为反应模型选择带来源和适用范围的参数。",
              "分析不同温度关系和数据来源对模拟的影响。"
            ],
            "limitations": [
              "需核对单位、反应定义和温度范围。",
              "在线服务本次超时，公开论文并不能证明服务当前可下载。"
            ],
            "access": "网页 / 机器访问服务，当前 sql.polymatter.net 连通性待核验",
            "accessDescription": "网页 / 机器访问服务，当前 sql.polymatter.net 连通性待核验。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "反应 / 单体",
                "description": "参数所对应的化学过程"
              },
              {
                "name": "系数 / 拟合",
                "description": "速率值或温度函数"
              },
              {
                "name": "适用范围",
                "description": "条件、误差与出处"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/D1PY00544H"
            },
            {
              "label": "数据发布与方法文档",
              "url": "http://sql.polymatter.net/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "48 polyesters; experimental enzymatic biodegradation and biodegradability prediction.",
          "metrics": [
            {
              "value": "48 polyesters",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Ester bonds alone do not establish biodegradability; enzymes, morphology and chemistry matter.",
            "problem": "The study tests explainable random forests on small high-throughput polyester biodegradation data.",
            "method": "Forty-eight polyesters support descriptor modeling, applicability-domain checks, transfer learning and interpretation.",
            "experiments": "Four of seven prospectively synthesized polymers were classified correctly, illustrating limits beyond random splits."
          },
          "dataset": {
            "scale": "48 polyesters; experimental enzymatic biodegradation and biodegradability prediction.",
            "unit": "Polyester specimen under a defined enzyme and protocol",
            "representation": "Polyester structures and descriptors",
            "format": "Author data, trained models and reproduction code",
            "labels": "Enzymatic degradation under specific conditions",
            "tasks": [
              "Biodegradation classification",
              "Interpretability and applicability-domain analysis"
            ],
            "applications": [
              "Prioritize polyesters for comparable enzyme assays.",
              "Test feature explanations on prospective materials."
            ],
            "limitations": [
              "Enzyme assays do not establish marine, soil or compost degradation.",
              "Transfer-pretraining data have separate provenance and are not fully bundled."
            ],
            "access": "Public author data/models; obtain pretraining-source data separately.",
            "accessDescription": "Public author data/models; obtain pretraining-source data separately.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Polyester structure",
                "description": "Backbone and chemical descriptors"
              },
              {
                "name": "Degradation outcome",
                "description": "Experimental label and conditions"
              },
              {
                "name": "Validation group",
                "description": "Training, held-out and prospective specimens"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d5sc05380c"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/maddyparker01/MLPolyesterBiodegradability"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://pubs.rsc.org/en/content/articlehtml/2026/sc/d5sc05380c"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "48种聚酯；实验酶促生物降解与生物降解性预测。",
          "metrics": [
            {
              "value": "48种聚酯",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "生物降解性不能只凭酯键存在来判断，酶、材料形态与局部化学都会改变降解结果；实验数据又往往很少。",
            "problem": "论文研究随机森林能否在小型高通量聚酯数据上预测酶降解，并通过解释模型找出相关结构特征。",
            "method": "作者围绕 48 种聚酯建立实验标签与结构描述，比较模型、适用域及迁移学习，并用可解释分析联系局部结构与降解行为。",
            "experiments": "论文还报告前瞻合成的七种新聚合物中四种被正确分类，说明真实外推仍有限；这种独立验证比随机划分成绩更接近发现任务。"
          },
          "dataset": {
            "scale": "48种聚酯；实验酶促生物降解与生物降解性预测。",
            "unit": "在指定酶与实验条件下的聚酯样品",
            "representation": "聚酯结构与分子描述符",
            "format": "作者仓库 data、训练模型和复现代码",
            "labels": "特定实验条件下的酶降解表现",
            "tasks": [
              "生物降解分类",
              "解释与适用域分析"
            ],
            "applications": [
              "为同类酶实验筛选待测聚酯。",
              "检验解释特征是否在新合成样品上仍有效。"
            ],
            "limitations": [
              "酶实验结果不能直接等同海洋、土壤或堆肥中的可降解性。",
              "迁移预训练数据来自另一个来源，仓库未直接包含其原始全量数据。"
            ],
            "access": "公开作者数据与模型；预训练来源数据需另行取得",
            "accessDescription": "公开作者数据与模型；预训练来源数据需另行取得。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "聚酯结构",
                "description": "主链与化学描述符"
              },
              {
                "name": "降解结果",
                "description": "实验分类及其条件"
              },
              {
                "name": "验证集合",
                "description": "训练、留出和前瞻样品"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d5sc05380c"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/maddyparker01/MLPolyesterBiodegradability"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://pubs.rsc.org/en/content/articlehtml/2026/sc/d5sc05380c"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "One million candidate vitrimer structures, with Tg data for 8,424 materials; recyclable crosslinked polymers.",
          "metrics": [
            {
              "value": "One million candidate vitrimer structures, with Tg data for 8,424 materials",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Vitrimers balance dynamic-network recyclability and thermal performance across a large design space.",
            "problem": "The paper combines VAE and Bayesian optimization for Tg-targeted network design.",
            "method": "Carboxylic-acid/epoxy precursors generate a million candidates; MD-derived Tg for 8,424 systems supports calibrated generative modeling.",
            "experiments": "The author recommends calibrated Tg files over raw MD values; calibrated labels are experimental proxies, not measurements."
          },
          "dataset": {
            "scale": "One million candidate vitrimer structures, with Tg data for 8,424 materials; recyclable crosslinked polymers.",
            "unit": "Candidate network or simulation system defined by precursors",
            "representation": "Acid/epoxy precursors, network construction and latent representation",
            "format": "Candidate structures, MD density/temperature data, Tg CSV and model code",
            "labels": "Separate raw-MD and calibrated Tg labels",
            "tasks": [
              "Target-Tg inverse design",
              "Generative modeling and Bayesian search"
            ],
            "applications": [
              "Search precursor combinations for a target Tg.",
              "Compare calibration and candidate diversity."
            ],
            "limitations": [
              "A million candidates are not a million measured/MD-labeled materials.",
              "Calibration inherits its fitting domain and uncertainty."
            ],
            "access": "Public repository; consult Calibration and version notes before use.",
            "accessDescription": "Public repository; consult Calibration and version notes before use.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Precursor pair",
                "description": "Carboxylic-acid and epoxy structures"
              },
              {
                "name": "Tg provenance",
                "description": "Raw-MD or calibrated target"
              },
              {
                "name": "Simulation curves",
                "description": "Density/temperature relationship"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1002/advs.202411385"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/vashisth-lab/VitrimerVAE"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "100万种候选Vitrimer结构，其中8,424种有Tg数据；可回收交联聚合物。",
          "metrics": [
            {
              "value": "100万种候选Vitrimer结构，其中8,424种有Tg数据",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "vitrimer 需要兼顾可重加工的动态网络与足够高的使用温度，交联网络结构空间很大，逐个模拟或实验筛选成本高。",
            "problem": "论文探索 VAE 与贝叶斯优化能否从网络组成生成候选，并围绕目标 Tg 进行逆向设计。",
            "method": "工作由羧酸与环氧前体构建约百万候选，对 8,424 个体系进行 Tg 相关 MD 分析，利用校准标签训练生成模型并搜索目标区域。",
            "experiments": "作者特别提供未校准 MD Tg 与校准文件，并建议使用 Calibration/tg_vitrimer_calibrated.csv。校准值是实验代理，不代表每个体系做了真实实验。"
          },
          "dataset": {
            "scale": "100万种候选Vitrimer结构，其中8,424种有Tg数据；可回收交联聚合物。",
            "unit": "前体组合定义的候选网络 / 模拟体系",
            "representation": "酸与环氧前体、网络构造及潜空间表示",
            "format": "候选结构、MD 密度温度曲线、Tg CSV 与模型代码",
            "labels": "原始 MD Tg 与校准 Tg 分开",
            "tasks": [
              "目标 Tg 逆向设计",
              "生成模型与贝叶斯搜索"
            ],
            "applications": [
              "在可选前体中寻找目标 Tg 的组合。",
              "比较校准策略与生成候选多样性。"
            ],
            "limitations": [
              "百万候选不等于百万实测或 MD 标签。",
              "校准会引入其拟合数据的适用域与误差。"
            ],
            "access": "公开仓库；优先核对 Calibration 目录和版本说明",
            "accessDescription": "公开仓库；优先核对 Calibration 目录和版本说明。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "前体组合",
                "description": "羧酸和环氧结构"
              },
              {
                "name": "Tg 来源",
                "description": "原始 MD 或校准目标"
              },
              {
                "name": "模拟曲线",
                "description": "密度与温度关系"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1002/advs.202411385"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/vashisth-lab/VitrimerVAE"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "65,000+ records, 47,000+ plastic samples, and 3,600+ substances; chemical composition and environmental risks of plastics.",
          "metrics": [
            {
              "value": "65,000+ records, 47,000+ plastic samples, and 3,600+ substances",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Plastic chemicals affect recycling and safety, but measurements span fragmented product and waste studies.",
            "problem": "LitChemPlast links plastic samples to detected chemicals and concentration provenance.",
            "method": "Chemical-analysis literature is organized into relational and spreadsheet representations of samples, substances and measurements.",
            "experiments": "The catalog reports over 65,000 records, 47,000 samples and 3,600 substances, not polymer-level toxicity labels."
          },
          "dataset": {
            "scale": "65,000+ records, 47,000+ plastic samples, and 3,600+ substances; chemical composition and environmental risks of plastics.",
            "unit": "Plastic-sample/chemical analytical measurement",
            "representation": "Plastic type, product/specimen, chemical and analytical provenance",
            "format": "Relational database ZIP and LitChemPlast spreadsheet",
            "labels": "Detection, concentration and analytical information",
            "tasks": [
              "Plastic chemical-composition analysis",
              "Recycling/exposure evidence organization"
            ],
            "applications": [
              "Compare chemicals across products and life stages.",
              "Join separate hazard evidence for risk studies."
            ],
            "limitations": [
              "Do not equate nondetection, untested and missing data with zero.",
              "Detection/concentration does not alone establish exposure or risk."
            ],
            "access": "Public Zenodo relational and spreadsheet releases.",
            "accessDescription": "Public Zenodo relational and spreadsheet releases.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Sample",
                "description": "Material type, product and provenance"
              },
              {
                "name": "Substance",
                "description": "Chemical identity linked to samples"
              },
              {
                "name": "Measurement",
                "description": "Concentration, unit and analytical context"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.estlett.4c00355"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/13271346"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "6.5万余条记录、4.7万余个塑料样品、3,600余种物质；塑料化学组成与环境风险。",
          "metrics": [
            {
              "value": "6.5万余条记录、4.7万余个塑料样品、3,600余种物质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "塑料中的添加剂、杂质和污染物影响回收与环境安全，但化学测量分散于产品、原料和废物研究，难以系统比较。",
            "problem": "LitChemPlast 将塑料样品与其检出的化学物质连接起来，支持来源、浓度和产品类别层面的分析。",
            "method": "作者系统整理化学分析文献，以关系数据库和 Excel 两种形式组织材料、样品、物质及测量；覆盖原料、消费产品和废物等阶段。",
            "experiments": "目录记载六万余测量、四万七千余样品及三千六百余物质。它记录化学存在与含量，不是直接给每种聚合物一个毒性或风险等级。"
          },
          "dataset": {
            "scale": "6.5万余条记录、4.7万余个塑料样品、3,600余种物质；塑料化学组成与环境风险。",
            "unit": "塑料样品—化学物质分析测量",
            "representation": "塑料类型、产品 / 样品、化学物质与分析来源",
            "format": "关系数据库 ZIP 与 LitChemPlast Excel",
            "labels": "检测结果、浓度及分析信息",
            "tasks": [
              "塑料化学组成分析",
              "回收 / 环境暴露证据整理"
            ],
            "applications": [
              "比较产品类别或生命周期阶段的化学检出差异。",
              "关联物质危害资料开展后续风险研究。"
            ],
            "limitations": [
              "未检出、未测试与缺失不能统一编码为零。",
              "浓度检出并不等于暴露或风险，需独立场景与毒理信息。"
            ],
            "access": "Zenodo 公开关系数据库与 Excel 两种版本",
            "accessDescription": "Zenodo 公开关系数据库与 Excel 两种版本。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "样品",
                "description": "材料类型、产品和来源"
              },
              {
                "name": "物质",
                "description": "化学标识与关联样品"
              },
              {
                "name": "测量",
                "description": "浓度、单位及方法上下文"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.estlett.4c00355"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/13271346"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "94 monomers and 642 polyesters and polycarbonates; experimental polymer biodegradability and degradation rates.",
          "metrics": [
            {
              "value": "94 monomers and 642 polyesters and polycarbonates",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Biodegradation assays are slow and condition-sensitive, limiting systematic structural learning.",
            "problem": "High-throughput synthesis and clear-zone assays create comparative polyester/polycarbonate data.",
            "method": "Ninety-four monomers generate 642 polymers, with automated bacterial clear-zone observations and structural modeling.",
            "experiments": "Released CSVs and code accompany a 2024 correction to agar amount, diglycolic-acid SMILES and tables."
          },
          "dataset": {
            "scale": "94 monomers and 642 polyesters and polycarbonates; experimental polymer biodegradability and degradation rates.",
            "unit": "Polymer specimen under a specific culture/assay protocol",
            "representation": "Monomer/polymer structures, experimental identity and degradation observations",
            "format": "PNAS supporting CSVs and Zenodo analysis code",
            "labels": "Clear-zone degradation classification and related observations",
            "tasks": [
              "Experimental biodegradation classification",
              "Structure–degradation analysis"
            ],
            "applications": [
              "Build a condition-defined polyester degradation benchmark.",
              "Test degradation trends for new monomer combinations."
            ],
            "limitations": [
              "Clear-zone outcomes do not establish complete mineralization or environmental lifetime.",
              "Fix organism, medium and observation time; use corrected files."
            ],
            "access": "Public CSV/code; consult the 2024 correction.",
            "accessDescription": "Public CSV/code; consult the 2024 correction.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure",
                "description": "Monomer composition and polymer identity"
              },
              {
                "name": "Protocol",
                "description": "Organism, medium and duration"
              },
              {
                "name": "Degradation",
                "description": "Classification, rate-related observations and provenance"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1073/pnas.2220021120"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://www.pnas.org/doi/10.1073/pnas.2220021120#data-availability"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://doi.org/10.5281/zenodo.7348718"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://doi.org/10.1073/pnas.2321508121"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "94种单体、642种聚酯与聚碳酸酯；实验生物降解性与降解速率。",
          "metrics": [
            {
              "value": "94种单体、642种聚酯与聚碳酸酯",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "生物降解实验周期长且条件敏感，化学结构与降解之间缺少足够系统的实验数据来支撑预测。",
            "problem": "论文希望用高通量合成和透明圈降解测定快速获得多种聚酯 / 聚碳酸酯的对照数据，识别影响降解的结构特征。",
            "method": "作者使用 94 种单体构建 642 种聚合物，自动化观测细菌作用下聚合物颗粒周围透明区，并结合结构特征进行统计与 ML 分析。",
            "experiments": "论文发布 CSV 结果与分析代码，2024 更正修订了培养基琼脂用量、二甘醇酸 SMILES 及部分表格。复现应使用更正后的附件，而非旧下载副本。"
          },
          "dataset": {
            "scale": "94种单体、642种聚酯与聚碳酸酯；实验生物降解性与降解速率。",
            "unit": "特定培养与测试条件下的聚合物样品",
            "representation": "单体与聚合物结构、实验身份和降解观测",
            "format": "PNAS CSV 附件与 Zenodo 分析代码",
            "labels": "透明圈法的降解分类 / 相关观测",
            "tasks": [
              "实验生物降解分类",
              "结构—降解关联"
            ],
            "applications": [
              "建立明确实验条件下的聚酯降解基准。",
              "检验新单体组合是否改变降解趋势。"
            ],
            "limitations": [
              "透明圈结果不等于任意环境中的完全矿化或实际寿命。",
              "需固定细菌、培养基和观察时间，并使用更正版本。"
            ],
            "access": "公开 CSV 与代码；下载时一并查看 2024 更正",
            "accessDescription": "公开 CSV 与代码；下载时一并查看 2024 更正。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构",
                "description": "单体组成及聚合物身份"
              },
              {
                "name": "实验协议",
                "description": "细菌、培养基与时间"
              },
              {
                "name": "降解观测",
                "description": "分类、速率相关量与来源"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1073/pnas.2220021120"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://www.pnas.org/doi/10.1073/pnas.2220021120#data-availability"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://doi.org/10.5281/zenodo.7348718"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://doi.org/10.1073/pnas.2321508121"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "RaSPI: 402 Raman spectra/275 samples/14 plastic classes; RaMPI: 34 maps/33,119 spectra. Plastic and microplastic identification.",
          "metrics": [
            {
              "value": "RaSPI: 402 Raman spectra/275 samples/14 plastic classes",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Raman plastic identification is affected by color, fluorescence, aging and spatial mixing.",
            "problem": "RaSPI/RaMPI connect reference spectra with spatial Raman mapping.",
            "method": "Raw/processed CSV, metadata and processing notebooks accompany native mapping files and spectrum assignments.",
            "experiments": "RaSPI has 402 spectra from 275 samples; RaMPI has 33,119 spectra in 34 maps, with correlated observations."
          },
          "dataset": {
            "scale": "RaSPI: 402 Raman spectra/275 samples/14 plastic classes; RaMPI: 34 maps/33,119 spectra. Plastic and microplastic identification.",
            "unit": "Separate specimen, spectrum, map and pixel-spectrum counts",
            "representation": "Raman shift/intensity with spatial and specimen information",
            "format": "Raw/processed CSV, metadata, notebook and WiRE files",
            "labels": "Plastic identities and manual mapping assignments",
            "tasks": [
              "Plastic spectral classification",
              "Raman-map segmentation"
            ],
            "applications": [
              "Assess preprocessing effects on classification.",
              "Evaluate pixel models using held-out maps."
            ],
            "limitations": [
              "Random pixel splits within one map overstate generalization.",
              "Fit preprocessing on training data and use appropriate native-file tools."
            ],
            "access": "Public Borealis release; direct access encountered 403 and downloads remain untested.",
            "accessDescription": "Public Borealis release; direct access encountered 403 and downloads remain untested.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Spectrum",
                "description": "Shift axis and raw/processed intensity"
              },
              {
                "name": "Specimen",
                "description": "Identity, color, provenance and instrument settings"
              },
              {
                "name": "Map / assignment",
                "description": "Spatial location and plastic label"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41597-026-07103-8"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://borealisdata.ca/dataset.xhtml?persistentId=doi:10.5683/SP3/8UQQQN"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13194819/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "RaSPI含402条光谱、275个样品、14类塑料；RaMPI含34张光谱图、33,119条光谱；塑料与微塑料识别。",
          "metrics": [
            {
              "value": "RaSPI含402条光谱、275个样品、14类塑料",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "微塑料 Raman 识别受颜色、荧光、老化和空间混合影响，干净单点谱的分类能力不一定能迁移到真实成像。",
            "problem": "RaSPI / RaMPI 将参考单点谱与空间 Raman 图分别提供，支持从纯谱识别走向像素级塑料分布分析。",
            "method": "作者整理原始和处理后单谱 CSV、样品元数据与处理 notebook；成像数据保留 Renishaw WiRE 原始文件，并附逐谱 / 像素归属。",
            "experiments": "RaSPI 含 275 个样品、402 条谱和 14 类塑料；RaMPI 含 34 幅图、33,119 条谱。地图内像素及同样品重复谱不是独立材料样本。"
          },
          "dataset": {
            "scale": "RaSPI含402条光谱、275个样品、14类塑料；RaMPI含34张光谱图、33,119条光谱；塑料与微塑料识别。",
            "unit": "样品、单谱、成像地图与像素谱分层计数",
            "representation": "Raman 位移—强度与空间位置 / 样品信息",
            "format": "原始 / 处理 CSV、metadata、notebook 与 WiRE 文件",
            "labels": "塑料身份及成像谱的人工归属",
            "tasks": [
              "塑料光谱分类",
              "Raman 图像分区"
            ],
            "applications": [
              "检验原始谱预处理对分类的作用。",
              "按地图留出测试像素级模型的真实泛化。"
            ],
            "limitations": [
              "随机拆分同一地图的像素会严重高估泛化。",
              "预处理参数应由训练数据决定；原始格式读取需对应工具。"
            ],
            "access": "Borealis 公开发布；本次直接页面受 403 限制，文件下载未实测",
            "accessDescription": "Borealis 公开发布；本次直接页面受 403 限制，文件下载未实测。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "谱",
                "description": "位移轴与原始 / 处理强度"
              },
              {
                "name": "样品",
                "description": "身份、颜色、来源和仪器设置"
              },
              {
                "name": "地图 / 归属",
                "description": "空间位置与塑料标签"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41597-026-07103-8"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://borealisdata.ca/dataset.xhtml?persistentId=doi:10.5683/SP3/8UQQQN"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13194819/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "1,747 SEM images across three polymer systems and 180 preparation conditions; block copolymer self-assembly.",
          "metrics": [
            {
              "value": "1,747 SEM images across three polymer systems and 180 preparation conditions",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Block-copolymer images need linked preparation conditions for useful design models.",
            "problem": "The data paper links SEM morphology to preparation conditions.",
            "method": "Three systems and 180 preparation conditions are linked through image archives, database.csv and dictionary.md.",
            "experiments": "The 1,747 SEM images contain repeated views per preparation condition, not 1,747 independent experiments."
          },
          "dataset": {
            "scale": "1,747 SEM images across three polymer systems and 180 preparation conditions; block copolymer self-assembly.",
            "unit": "Preparation condition/specimen versus SEM field of view",
            "representation": "Images mapped to polymer systems and preparation conditions",
            "format": "CNR.zip, INRiM.zip, database.csv and dictionary.md",
            "labels": "Experimental morphology and process metadata, interpreted with the dictionary",
            "tasks": [
              "Self-assembly image characterization",
              "Process–morphology prediction"
            ],
            "applications": [
              "Aggregate views by condition to study morphology distributions.",
              "Test image representations across systems and sources."
            ],
            "limitations": [
              "Group images sharing preparation conditions.",
              "Account for resolution, scale and source differences."
            ],
            "access": "Public Zenodo image/data dictionary release of approximately 2.6 GB.",
            "accessDescription": "Public Zenodo image/data dictionary release of approximately 2.6 GB.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Image",
                "description": "SEM view and file identity"
              },
              {
                "name": "Preparation",
                "description": "Material and process variables"
              },
              {
                "name": "Mapping / dictionary",
                "description": "Image/specimen linkage and field meanings"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41597-025-05379-w"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/13927939"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "1,747张SEM图像、3类聚合物体系、180种制备条件；嵌段共聚物自组装。",
          "metrics": [
            {
              "value": "1,747张SEM图像、3类聚合物体系、180种制备条件",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "嵌段共聚物薄膜自组装形貌受制备工艺强烈控制，只有图像而缺乏条件对应关系时难以训练有用的设计模型。",
            "problem": "该数据论文把 SEM 图像与实验条件关联起来，为工艺—自组装形貌研究提供可复用、可追溯的数据基础。",
            "method": "作者整理三个聚合物体系和 180 组制备条件的图像，发布图像压缩包、database.csv 与 dictionary.md，将材料、过程与表征连接。",
            "experiments": "发布版含 1,747 张 SEM 图。一个条件可有多张视野，因此图像数高于独立制备条件数；相邻或同一样品视野不能当完全独立实验。"
          },
          "dataset": {
            "scale": "1,747张SEM图像、3类聚合物体系、180种制备条件；嵌段共聚物自组装。",
            "unit": "制备条件 / 样品与其 SEM 视野分别计数",
            "representation": "图像、聚合物体系与制备条件映射",
            "format": "CNR.zip、INRiM.zip、database.csv 与 dictionary.md",
            "labels": "实验形貌与过程元数据；具体任务标签依字典解释",
            "tasks": [
              "自组装图像表征",
              "工艺—形貌预测"
            ],
            "applications": [
              "按条件聚合多个视野，研究工艺对形貌分布的影响。",
              "测试跨体系、跨实验来源的图像表示。"
            ],
            "limitations": [
              "同制备条件的图像必须分组，防止视野级泄漏。",
              "图像分辨率、标尺和实验来源差异要纳入预处理。"
            ],
            "access": "Zenodo 公开图像、数据库表与字段说明，约 2.6 GB",
            "accessDescription": "Zenodo 公开图像、数据库表与字段说明，约 2.6 GB。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "图像",
                "description": "SEM 视野及其文件标识"
              },
              {
                "name": "制备条件",
                "description": "材料与过程变量"
              },
              {
                "name": "映射 / 字典",
                "description": "图像、样品和字段含义关联"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41597-025-05379-w"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/13927939"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "144 AFM images across 16 molecular-weight combinations; block copolymer thin-film morphology and phase separation.",
          "metrics": [
            {
              "value": "144 AFM images across 16 molecular-weight combinations",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Manual AFM segmentation is sensitive to thresholds, textures and noise.",
            "problem": "The workflow seeks unsupervised domain identification and domain-size distributions.",
            "method": "Image features, dimensionality reduction and clustering are tested on sixteen samples with nine AFM images each.",
            "experiments": "The 144-image dataset supports segmentation and size analysis; example PNG inputs require documented conversion from original ibw files."
          },
          "dataset": {
            "scale": "144 AFM images across 16 molecular-weight combinations; block copolymer thin-film morphology and phase separation.",
            "unit": "Specimen and associated AFM views",
            "representation": "AFM images, spatial scale and specimen parameters",
            "format": "Zenodo original ibw files; code currently accepts PNG",
            "labels": "Experimental images for unsupervised analysis, not a generic pixel-gold dataset",
            "tasks": [
              "Domain segmentation",
              "Domain-size and phase-separation analysis"
            ],
            "applications": [
              "Compare unsupervised features for stable boundaries and sizes.",
              "Study molecular-weight combination effects on film morphology."
            ],
            "limitations": [
              "Keep nine views of one specimen together.",
              "Retain physical pixel scale for size calculations."
            ],
            "access": "Original images are public on Zenodo with author code.",
            "accessDescription": "Original images are public on Zenodo with author code.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Signal / image",
                "description": "AFM data and conversion method"
              },
              {
                "name": "Specimen / scale",
                "description": "Material combination and spatial units"
              },
              {
                "name": "Domain statistics",
                "description": "Segmentation and size distributions"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/d4dd00215f"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/arthijayaraman-lab/Automated-Atomic-Force-Microscopy-Image-Analysis"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/11179874"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "144张AFM图像、16种分子量组合；嵌段共聚物薄膜形貌与相分离。",
          "metrics": [
            {
              "value": "144张AFM图像、16种分子量组合",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物薄膜的相分离形貌通常从 AFM 图像人工划分，主观阈值、纹理和噪声会影响相区尺寸统计。",
            "problem": "论文希望在无需逐像素人工标注的情况下识别两类聚合物域，并计算域尺寸分布以描述相分离状态。",
            "method": "方法结合图像 / 信号处理、局部特征、降维与聚类，比较不同分割策略；数据为 16 组材料样品各九张 AFM 图，原始格式为 ibw。",
            "experiments": "144 张图用于评价相域定位与尺寸分布。作者仓库说明原始数据在 Zenodo；示例代码目前以 PNG 输入，因此复现要明确 ibw 到图像的转换。"
          },
          "dataset": {
            "scale": "144张AFM图像、16种分子量组合；嵌段共聚物薄膜形貌与相分离。",
            "unit": "样品与其 AFM 视野分层计数",
            "representation": "AFM 图像、标尺与样品材料参数",
            "format": "Zenodo ibw 原始文件；代码输入为 PNG",
            "labels": "无监督分析原始实验图像，不是通用像素标注库",
            "tasks": [
              "相域分割",
              "域尺寸与相分离表征"
            ],
            "applications": [
              "比较不同无监督特征对域边界和尺寸的稳定性。",
              "研究分子量组合对薄膜形貌的作用。"
            ],
            "limitations": [
              "同一样品九张图不能随意跨训练测试。",
              "尺寸计算必须保留真实像素标尺，不能只对缩放图像统计。"
            ],
            "access": "原始图像公开于 Zenodo；代码公开于作者仓库",
            "accessDescription": "原始图像公开于 Zenodo；代码公开于作者仓库。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "原始信号 / 图像",
                "description": "AFM 数据及转换方式"
              },
              {
                "name": "样品 / 标尺",
                "description": "材料组合与空间单位"
              },
              {
                "name": "域统计",
                "description": "分割结果与尺寸分布"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/d4dd00215f"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/arthijayaraman-lab/Automated-Atomic-Force-Microscopy-Image-Analysis"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/11179874"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "6,000 FTIR spectra across six plastic types and two resolutions; plastic and microplastic classification.",
          "metrics": [
            {
              "value": "6,000 FTIR spectra across six plastic types and two resolutions",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Infrared classification requires benchmarks that expose resolution effects.",
            "problem": "FTIR-Plastics benchmarks six common plastics at two spectral resolutions.",
            "method": "PET, HDPE, PVC, LDPE, PP and PS are measured at 4/8 cm⁻¹ over approximately 4000–400 cm⁻¹.",
            "experiments": "Two 3,000-spectrum subsets form a 6,000-spectrum collection with distinct resolution domains."
          },
          "dataset": {
            "scale": "6,000 FTIR spectra across six plastic types and two resolutions; plastic and microplastic classification.",
            "unit": "FTIR spectrum with a plastic-class label",
            "representation": "Wavenumber and percentage transmittance",
            "format": "CSV and original instrument files in FTIR-PLASTIC.zip",
            "labels": "Six plastic classes: PET, HDPE, PVC, LDPE, PP and PS",
            "tasks": [
              "Six-class plastic classification",
              "Cross-resolution spectral transfer"
            ],
            "applications": [
              "Compare resampling and spectral-axis alignment.",
              "Hold out one resolution as an external domain."
            ],
            "limitations": [
              "Do not mix transmittance and absorbance without conversion.",
              "Six-class spectra do not represent all environmental aging and mixtures."
            ],
            "access": "Public Zenodo ZIP, approximately 265 MB.",
            "accessDescription": "Public Zenodo ZIP, approximately 265 MB.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Wavenumber",
                "description": "Spectral axis and resolution"
              },
              {
                "name": "Intensity",
                "description": "Percentage transmittance"
              },
              {
                "name": "Class / source",
                "description": "Plastic type and measurement provenance"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1016/j.dib.2024.110612"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://zenodo.org/records/10736650"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "6,000条FTIR光谱、6类塑料、2种分辨率；塑料与微塑料分类。",
          "metrics": [
            {
              "value": "6,000条FTIR光谱、6类塑料、2种分辨率",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "微塑料分类需要可复用的红外谱基准，而不同分辨率会改变光谱维度和细节，影响模型比较。",
            "problem": "FTIR-Plastics 为最常见六种工业塑料建立有类别标签的谱库，支持研究分辨率和预处理对自动识别的影响。",
            "method": "作者在 4 与 8 cm⁻¹ 分辨率下测量 PET、HDPE、PVC、LDPE、PP、PS，统一记录约 4000–400 cm⁻¹ 范围的透射谱并发布 CSV。",
            "experiments": "两子集各 3,000 条，总计 6,000 条谱。它们是两个分辨率数据域，不应在忽略同源样品与采样关系时简单混合作独立大样本。"
          },
          "dataset": {
            "scale": "6,000条FTIR光谱、6类塑料、2种分辨率；塑料与微塑料分类。",
            "unit": "带塑料类别的一条 FTIR 谱",
            "representation": "波数与百分透射率",
            "format": "FTIR-PLASTIC.zip 内 CSV 与仪器原始文件",
            "labels": "PET、HDPE、PVC、LDPE、PP、PS 六类",
            "tasks": [
              "六类塑料分类",
              "跨分辨率光谱迁移"
            ],
            "applications": [
              "比较降采样和谱轴对齐对分类的影响。",
              "将一个分辨率作为外部域检验模型。"
            ],
            "limitations": [
              "透射率与吸光度不能不经转换直接混用。",
              "六类常见塑料不代表真实环境所有污染、老化和混合谱。"
            ],
            "access": "Zenodo 公开 ZIP，约 265 MB",
            "accessDescription": "Zenodo 公开 ZIP，约 265 MB。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "波数",
                "description": "谱轴及分辨率"
              },
              {
                "name": "强度",
                "description": "百分透射率"
              },
              {
                "name": "类别 / 来源",
                "description": "塑料类型及测量来源"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1016/j.dib.2024.110612"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://zenodo.org/records/10736650"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "HDPE under three sample-preparation conditions; solid-state MAS-NMR spectra, relaxation, and crystalline microstructure.",
          "metrics": [
            {
              "value": "HDPE under three sample-preparation conditions",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "HDPE performance depends on local crystalline/amorphous structure and dynamics.",
            "problem": "Solid-state MAS NMR probes preparation-dependent structure in formulated HDPE.",
            "method": "Spectra and relaxation measurements across three preparations are released with a README for reprocessing.",
            "experiments": "This is a focused characterization study, not a multi-polymer classifier; three preparations do not mean three spectra."
          },
          "dataset": {
            "scale": "HDPE under three sample-preparation conditions; solid-state MAS-NMR spectra, relaxation, and crystalline microstructure.",
            "unit": "Specimen condition and associated NMR/relaxation experiment",
            "representation": "Chemical-shift spectra, relaxation data and preparation context",
            "format": "NMR_HDPE_DataCat.zip and included README",
            "labels": "Experimental spectroscopic signals and structural interpretation",
            "tasks": [
              "NMR processing and relaxation analysis",
              "Preparation–microstructure comparison"
            ],
            "applications": [
              "Compare spectral fitting choices for component analysis.",
              "Study preparation-dependent HDPE dynamics."
            ],
            "limitations": [
              "Do not generalize a specific HDPE study to all polymers.",
              "Retain acquisition, MAS and processing parameters."
            ],
            "access": "Public Liverpool DataCat ZIP under the stated CC BY 4.0 license.",
            "accessDescription": "Public Liverpool DataCat ZIP under the stated CC BY 4.0 license.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Specimen",
                "description": "Formulation and preparation"
              },
              {
                "name": "Spectrum / time",
                "description": "Chemical-shift and relaxation observations"
              },
              {
                "name": "Method",
                "description": "Sequence, acquisition and processing context"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "http://dx.doi.org/10.1039/d4py00010b"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://datacat.liverpool.ac.uk/2623/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "HDPE的3种制样条件；固态MAS-NMR光谱、弛豫与晶体微观结构。",
          "metrics": [
            {
              "value": "HDPE的3种制样条件",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "HDPE 的结晶和非晶组分、分子运动及配方处理会共同影响性能，仅靠常规宏观测试难以区分局部微结构变化。",
            "problem": "论文使用固体魔角旋转 NMR 表征配方化 HDPE，关注样品制备如何改变谱学响应与微结构。",
            "method": "研究比较三种样品制备条件下的谱与弛豫信息，公开原始实验数据及 README，供重新处理谱线和检验结构解释。",
            "experiments": "该资源是针对特定材料体系的表征数据，不是多聚合物分类基准；三种条件也不能理解成只有三条 NMR 谱。"
          },
          "dataset": {
            "scale": "HDPE的3种制样条件；固态MAS-NMR光谱、弛豫与晶体微观结构。",
            "unit": "样品条件与对应 NMR / 弛豫实验",
            "representation": "化学位移谱、时间 / 弛豫信息与制备条件",
            "format": "NMR_HDPE_DataCat.zip 与内置 README",
            "labels": "实验谱学信号与微结构解释",
            "tasks": [
              "NMR 谱处理与弛豫分析",
              "制备—微结构比较"
            ],
            "applications": [
              "比较不同谱拟合方式对组分分析的影响。",
              "结合制备条件研究 HDPE 局部运动差异。"
            ],
            "limitations": [
              "不能将特定 HDPE 体系结论外推到所有聚合物。",
              "实验序列、MAS 和处理参数必须与信号一起保留。"
            ],
            "access": "Liverpool DataCat 公开 ZIP；发布页注明 CC BY 4.0",
            "accessDescription": "Liverpool DataCat 公开 ZIP；发布页注明 CC BY 4.0。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "样品",
                "description": "配方与制备条件"
              },
              {
                "name": "谱 / 时间",
                "description": "化学位移和弛豫观测"
              },
              {
                "name": "方法",
                "description": "脉冲序列、采集和处理信息"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "http://dx.doi.org/10.1039/d4py00010b"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://datacat.liverpool.ac.uk/2623/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "FLOPP: 186 spectra/14 polymer classes; FLOPP-e: 195 spectra/15 classes. μATR-FTIR plastic identification.",
          "metrics": [
            {
              "value": "FLOPP: 186 spectra/14 polymer classes",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Aged environmental plastics differ spectrally from pristine commercial references.",
            "problem": "FLOPP/FLOPP-e provide microplastic-relevant μATR-FTIR references for identification.",
            "method": "Common objects and environmental particles populate separate libraries with sample context and documentation.",
            "experiments": "FLOPP contains 186 spectra/14 classes and FLOPP-e 195/15, representing complementary rather than identical domains."
          },
          "dataset": {
            "scale": "FLOPP: 186 spectra/14 polymer classes; FLOPP-e: 195 spectra/15 classes. μATR-FTIR plastic identification.",
            "unit": "Reference spectrum linked to an object or particle",
            "representation": "μATR-FTIR spectra with polymer/specimen metadata",
            "format": "Spectral-library files and documentation from the author laboratory",
            "labels": "Experimentally assigned plastic identities and context",
            "tasks": [
              "Reference-spectrum matching",
              "Aging-domain transfer and plastic identification"
            ],
            "applications": [
              "Supplement idealized commercial reference libraries.",
              "Test recognition across pristine/environmental plastics."
            ],
            "limitations": [
              "ATR, transmission and Raman intensities are not interchangeable.",
              "The laboratory states free research and noncommercial use."
            ],
            "access": "The author laboratory provides file downloads beyond the paper DOI.",
            "accessDescription": "The author laboratory provides file downloads beyond the paper DOI.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Spectrum / mode",
                "description": "μATR-FTIR signal and acquisition mode"
              },
              {
                "name": "Identity",
                "description": "Plastic class and source object"
              },
              {
                "name": "State",
                "description": "Environmental provenance, morphology and aging context"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.analchem.1c02549"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://rochmanlab.wordpress.com/spectral-libraries-for-microplastics-research/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "FLOPP含186条光谱、14类聚合物；FLOPP-e含195条光谱、15类聚合物；μATR-FTIR塑料识别。",
          "metrics": [
            {
              "value": "FLOPP含186条光谱、14类聚合物",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "环境塑料经过老化和污染后，其红外谱与纯净商业参考样品不同，只用理想谱库可能漏判真实颗粒。",
            "problem": "FLOPP 与 FLOPP-e 提供贴近微塑料样品形态和老化状态的 μATR-FTIR 参考，改善谱匹配与材料身份确认。",
            "method": "作者分别从常见塑料物件与环境颗粒建立谱库，记录聚合物类别、形态等上下文，并发布整库文件与使用说明。",
            "experiments": "FLOPP 有 186 条谱、14 类聚合物，FLOPP-e 有 195 条谱、15 类。它们是互补参考库，不应把环境老化谱当纯净材料重复测量。"
          },
          "dataset": {
            "scale": "FLOPP含186条光谱、14类聚合物；FLOPP-e含195条光谱、15类聚合物；μATR-FTIR塑料识别。",
            "unit": "具有物件 / 颗粒来源的参考谱",
            "representation": "μATR-FTIR 谱与聚合物 / 样品元数据",
            "format": "作者实验室提供谱库下载与读取说明",
            "labels": "实验鉴定的塑料类别与样品背景",
            "tasks": [
              "参考谱匹配",
              "老化域迁移与塑料识别"
            ],
            "applications": [
              "补充商业谱库中缺乏的真实颗粒参考。",
              "检验识别器对原生与环境塑料的差异。"
            ],
            "limitations": [
              "ATR、透射与 Raman 属不同测量模式，不能混合强度直接训练。",
              "作者声明谱库供研究免费使用且非商业，需核对条款。"
            ],
            "access": "作者实验室提供直接下载入口，比单独 DOI 更便于定位文件",
            "accessDescription": "作者实验室提供直接下载入口，比单独 DOI 更便于定位文件。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "谱 / 模式",
                "description": "μATR-FTIR 数据与采集方式"
              },
              {
                "name": "身份",
                "description": "塑料类别和来源物件"
              },
              {
                "name": "状态",
                "description": "环境来源、形态与老化背景"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.analchem.1c02549"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://rochmanlab.wordpress.com/spectral-libraries-for-microplastics-research/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "148 SLoPP and 113 SLoPP-E Raman spectra; plastic and environmentally aged microplastic identification.",
          "metrics": [
            {
              "value": "148 SLoPP and 113 SLoPP-E Raman spectra",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Color, morphology and aging limit pristine Raman reference coverage.",
            "problem": "SLoPP/SLoPP-E reference real objects and environmentally aged particles.",
            "method": "The release combines specimen inventories, full libraries and individual spectra across plastic types and states.",
            "experiments": "The 148- and 113-spectrum libraries support matching validation, not population-level environmental sampling."
          },
          "dataset": {
            "scale": "148 SLoPP and 113 SLoPP-E Raman spectra; plastic and environmentally aged microplastic identification.",
            "unit": "Raman reference spectrum linked to a particle/object",
            "representation": "Raman shift/intensity, polymer identity and sample attributes",
            "format": "sdbx library, individual txt/l6s spectra and spreadsheet inventory",
            "labels": "Polymer identity and aging/morphology context",
            "tasks": [
              "Microplastic Raman matching",
              "Cross-state identification"
            ],
            "applications": [
              "Compare pristine-only and environment-augmented references.",
              "Develop traceable matching and anomaly detection."
            ],
            "limitations": [
              "A spectral match does not identify the unknown particle’s original product.",
              "The laboratory specifies noncommercial use; processing affects scores."
            ],
            "access": "Public laboratory downloads for full libraries and inventories.",
            "accessDescription": "Public laboratory downloads for full libraries and inventories.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Spectrum",
                "description": "Shift axis and signal"
              },
              {
                "name": "Specimen identity",
                "description": "Polymer, color and morphology"
              },
              {
                "name": "Acquisition",
                "description": "Instrument context and library identifier"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/acs.analchem.9b03626"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://www.plastiverse.org/tools/slopp-and-slopp-e-raman-library"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://rochmanlab.wordpress.com/spectral-libraries-for-microplastics-research/"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "SLoPP含148条、SLoPP-E含113条拉曼光谱；塑料与环境老化微塑料识别。",
          "metrics": [
            {
              "value": "SLoPP含148条、SLoPP-E含113条拉曼光谱",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "微塑料 Raman 信号受颜色、形态和老化影响，纯试剂参考谱往往不足以覆盖环境颗粒的复杂性。",
            "problem": "SLoPP 和 SLoPP-E 为塑料颗粒识别建立包含实际物件与环境老化样品的开放参考体系。",
            "method": "作者采集并整理多种类型、颜色与形态的 Raman 谱，提供样品清单、整库文件与单条谱；兼顾商业分析软件导入和逐谱处理。",
            "experiments": "SLoPP 有 148 条、SLoPP-E 有 113 条参考谱。论文以匹配验证展示加入环境谱的价值，但参考数量不是独立环境采样总体。"
          },
          "dataset": {
            "scale": "SLoPP含148条、SLoPP-E含113条拉曼光谱；塑料与环境老化微塑料识别。",
            "unit": "与来源颗粒 / 物件关联的 Raman 参考谱",
            "representation": "Raman 位移—强度、聚合物类别及样品属性",
            "format": "sdbx 整库、单谱 txt / l6s 与 Excel 清单",
            "labels": "聚合物身份及老化 / 形态背景",
            "tasks": [
              "微塑料 Raman 匹配",
              "跨样品状态识别"
            ],
            "applications": [
              "对比只用原生谱库与加入环境谱后的识别。",
              "开发可追溯的谱匹配与异常检测。"
            ],
            "limitations": [
              "库中的聚合物 / 物件标识不应被误作待测样品的来源判断。",
              "作者注明非商业用途；仪器与预处理会影响匹配分数。"
            ],
            "access": "作者实验室公开整库与清单下载，另有可视化入口",
            "accessDescription": "作者实验室公开整库与清单下载，另有可视化入口。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "谱",
                "description": "位移轴与信号"
              },
              {
                "name": "样品身份",
                "description": "聚合物、颜色与形态"
              },
              {
                "name": "采集信息",
                "description": "仪器设置和库内标识"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/acs.analchem.9b03626"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://www.plastiverse.org/tools/slopp-and-slopp-e-raman-library"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://rochmanlab.wordpress.com/spectral-libraries-for-microplastics-research/"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "15 documents, 2,784 sentences, and 304 atomic events; document-level polymer biodegradation event extraction.",
          "metrics": [
            {
              "value": "15 documents, 2,784 sentences, and 304 atomic events",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Biodegradation events span sentences and can conflict across experimental conditions.",
            "problem": "PolyBD-EE evaluates document-level extraction and experimental compatibility rather than surface mentions alone.",
            "method": "Structured atomic events and contradiction-aware alignment evaluate zero-shot LLM extraction at different participant-specificity levels.",
            "experiments": "The study has fifteen documents and 304 events; best strict/lenient F1 is 0.492/0.557, but only four documents’ gold annotations are public."
          },
          "dataset": {
            "scale": "15 documents, 2,784 sentences, and 304 atomic events; document-level polymer biodegradation event extraction.",
            "unit": "Separate document, sentence and atomic-event counts",
            "representation": "Document text, event participants, outcomes and evidence",
            "format": "Metadata CSV, data/gold, predictions and evaluation notebooks",
            "labels": "Human event annotations and participant-specificity levels",
            "tasks": [
              "Document-level event extraction",
              "Contradiction-aware event evaluation"
            ],
            "applications": [
              "Detect cross-experiment participant mixing.",
              "Compare strict and lenient scientific-fact matching."
            ],
            "limitations": [
              "Full-study and public-gold sizes differ.",
              "Remaining annotations require lawful source access and author contact."
            ],
            "access": "Partial release: four documents’ gold is public; remaining data have source-license constraints.",
            "accessDescription": "Partial release: four documents’ gold is public; remaining data have source-license constraints.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Document / evidence",
                "description": "Article, sentence and textual evidence"
              },
              {
                "name": "Participants",
                "description": "Polymer, biological agent and conditions"
              },
              {
                "name": "Event outcome",
                "description": "Degradation finding and matching level"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1080/27660400.2026.2745582"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/sl-633/polybd-ee-caef"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "Full text",
            "Atomic-event extraction",
            "Participant alignment",
            "Contradiction-aware scoring"
          ]
        },
        "zh-CN": {
          "summary": "15篇文档、2,784个句子、304个原子事件；文档级聚合物生物降解事件抽取。",
          "metrics": [
            {
              "value": "15篇文档、2,784个句子、304个原子事件",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "生物降解结论中的聚合物、微生物、环境和结果常跨句分布，相同材料在不同条件下甚至会出现相反结论。",
            "problem": "PolyBD-EE 研究文档级事件抽取，并评价预测事件是否与真实实验参与者及结果兼容，而非只比较表面实体名称。",
            "method": "作者设计结构化原子事件及文本依据扩展，建立 contradiction-aware 评价框架，在不同参与者细化层级对齐预测与金标准，并测试零样本 LLM 抽取。",
            "experiments": "完整研究含 15 文档、2,784 句及 304 原子事件；论文最佳设置的严格 / 宽松 F1 为 0.492 / 0.557。公开仓库仅分发四篇允许再分发文章的金标。"
          },
          "dataset": {
            "scale": "15篇文档、2,784个句子、304个原子事件；文档级聚合物生物降解事件抽取。",
            "unit": "文章、句子与原子生物降解事件分别计数",
            "representation": "文档文本、事件参与者、结果与原文依据",
            "format": "元数据 CSV、data/gold、预测与评价 notebooks",
            "labels": "人工事件标注及参与者具体性层级",
            "tasks": [
              "文档级事件抽取",
              "矛盾感知事件评估"
            ],
            "applications": [
              "评估模型是否把不同实验的材料和条件错误组合。",
              "研究严格与宽松匹配对科学事实抽取的影响。"
            ],
            "limitations": [
              "完整论文规模与公开金标规模不同，不能声称可下载全部 15 篇标注。",
              "剩余标注需合法原文访问并联系作者；不同文章许可不同。"
            ],
            "access": "部分公开：四篇金标可直接取得，其余受原文许可约束",
            "accessDescription": "部分公开：四篇金标可直接取得，其余受原文许可约束。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "文档 / 依据",
                "description": "来源文章、句子及文本证据"
              },
              {
                "name": "参与者",
                "description": "聚合物、生物因子与条件"
              },
              {
                "name": "事件结果",
                "description": "降解结论与匹配层级"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1080/27660400.2026.2745582"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/sl-633/polybd-ee-caef"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "论文全文",
            "原子事件抽取",
            "参与者细化对齐",
            "矛盾感知评估"
          ]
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
      },
      "detail": {
        "en": {
          "summary": "10 property prediction tasks and computational screening of 199,160 polymers; standardized polymer informatics benchmarks.",
          "metrics": [
            {
              "value": "10 property prediction tasks and computational screening of 199,160 polymers",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Different splits and target definitions confound polymer-model comparisons.",
            "problem": "POINT² unifies prediction, uncertainty, interpretation and synthesis-template checks.",
            "method": "Ten fixed-split tasks compare QRF, dropout MLPs, graph models and language-model baselines with multi-seed scripts.",
            "experiments": "Screening covers 199,160 candidates; PoLyInfo tasks require users to obtain their own structures/labels and join supplied IDs."
          },
          "dataset": {
            "scale": "10 property prediction tasks and computational screening of 199,160 polymers; standardized polymer informatics benchmarks.",
            "unit": "Structure record within a task, separate from screening candidates",
            "representation": "SMILES, PID, fixed splits and model features",
            "format": "Task CSVs, scripts, environment and separate prediction archive",
            "labels": "Tg, Tm, density, conductivity, free volume and five gas permeabilities",
            "tasks": [
              "Standardized property benchmarking",
              "Uncertainty and interpretation evaluation"
            ],
            "applications": [
              "Compare model families under identical splits/seeds.",
              "Assess prediction intervals and synthesis-template coverage."
            ],
            "limitations": [
              "Restricted labels prevent turnkey reproduction of every task.",
              "Screening predictions are not experimental labels; templates do not prove synthesis."
            ],
            "access": "Partial release; PoLyInfo values are withheld and screening artifacts are archived separately.",
            "accessDescription": "Partial release; PoLyInfo values are withheld and screening artifacts are archived separately.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Sample / PID",
                "description": "Structure or restricted-data identity"
              },
              {
                "name": "Task / split",
                "description": "Property, unit and fixed partition"
              },
              {
                "name": "Prediction / interval",
                "description": "Model estimate and uncertainty"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1039/D5DD00447K"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/tengfeiluo/POINT2"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://doi.org/10.5281/zenodo.23252833"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "10项性质预测任务、199,160种聚合物计算筛选；标准化聚合物信息学基准。",
          "metrics": [
            {
              "value": "10项性质预测任务、199,160种聚合物计算筛选",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物性质模型常使用不同数据划分和目标，难以判断性能提升来自算法还是训练数据、重复结构与评估协议差异。",
            "problem": "POINT² 将训练、测试、不确定性、解释和合成模板检查组织为统一协议，支持可复现的性质预测比较。",
            "method": "仓库给出十个性质任务的固定划分、QRF、MC-dropout MLP、图模型和语言模型基线，并配套多随机种子训练与结果汇总脚本。",
            "experiments": "研究另对 199,160 个候选进行筛选。PoLyInfo 的 Tg、Tm、密度任务仅分发 PID 与划分，需要自行合法取得 SMILES 和标签；候选预测另有归档。"
          },
          "dataset": {
            "scale": "10项性质预测任务、199,160种聚合物计算筛选；标准化聚合物信息学基准。",
            "unit": "性质任务中的结构记录；筛选候选另行计数",
            "representation": "SMILES、PID、固定划分与模型特征",
            "format": "任务 CSV、脚本、环境文件及独立预测归档",
            "labels": "Tg、Tm、密度、热导率、自由体积及五种气体渗透率",
            "tasks": [
              "标准化性质基准",
              "不确定性与解释评估"
            ],
            "applications": [
              "用相同划分和种子比较不同模型家族。",
              "评估筛选候选的预测区间与合成模板覆盖。"
            ],
            "limitations": [
              "缺失受限标签时不能直接运行所有任务或复现整张成绩表。",
              "候选预测不是额外实验标签，模板匹配也不是合成成功证明。"
            ],
            "access": "部分公开；PoLyInfo 数值不分发，筛选模型与结果另见 Zenodo",
            "accessDescription": "部分公开；PoLyInfo 数值不分发，筛选模型与结果另见 Zenodo。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "样本 / PID",
                "description": "结构或受限数据的关联标识"
              },
              {
                "name": "任务 / 划分",
                "description": "性质、单位与固定训练测试"
              },
              {
                "name": "预测 / 区间",
                "description": "模型结果与不确定性"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1039/D5DD00447K"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/tengfeiluo/POINT2"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://doi.org/10.5281/zenodo.23252833"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Approximately 250,000 records across eight properties and four polymer architectures; polymer property prediction benchmarks.",
          "metrics": [
            {
              "value": "Approximately 250,000 records across eight properties and four polymer architectures",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Benchmarks often neglect architecture transfer and data-size effects.",
            "problem": "PolyBench26 evaluates homo-, alternating, random and block copolymers across scaling and complexity regimes.",
            "method": "Approximately 250,000 records support PSMILES, weighted encodings, descriptors and embeddings across model families.",
            "experiments": "Four evaluation regimes are distinct; current public files exclude PoLyInfo and regenerate permitted derived datasets."
          },
          "dataset": {
            "scale": "Approximately 250,000 records across eight properties and four polymer architectures; polymer property prediction benchmarks.",
            "unit": "Cross-task property record, not a unique-material count",
            "representation": "PSMILES, wPSMILES, RDKit descriptors and polyBERT embeddings",
            "format": "Compact sources, construction scripts and fixed evaluation splits",
            "labels": "Eight properties with experimental/DFT/MD provenance",
            "tasks": [
              "Architecture transfer",
              "Scaling and complexity evaluation"
            ],
            "applications": [
              "Test whether model gains survive small data and new architectures.",
              "Compare representation cost and predictive benefit."
            ],
            "limitations": [
              "Public permissions do not cover all study sources; obtain PoLyInfo separately.",
              "Retain source licenses and check overlap."
            ],
            "access": "Partial, build-based release; restricted PoLyInfo data prevent turnkey full reproduction.",
            "accessDescription": "Partial, build-based release; restricted PoLyInfo data prevent turnkey full reproduction.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure / architecture",
                "description": "Composition and connectivity"
              },
              {
                "name": "Task provenance",
                "description": "Property and computation/experiment origin"
              },
              {
                "name": "Split configuration",
                "description": "Scaling, complexity and architecture holdouts"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://arxiv.org/abs/2609.27036"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/rlearsch/PolymerBenchmark2026"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "约25万条记录、8项性质、4类聚合物架构；聚合物性质预测基准。",
          "metrics": [
            {
              "value": "约25万条记录、8项性质、4类聚合物架构",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "多数聚合物基准偏重均聚物和分布内预测，难以评价新架构、新复杂度及训练数据规模变化的影响。",
            "problem": "PolyBench26 比较不同模型在均聚、交替、无规与嵌段共聚物上的泛化，并将数据规模和重复单元复杂度作为独立问题。",
            "method": "工作整合实验、DFT、MD 来源的约 25 万性质记录，提供 PSMILES、加权 PSMILES、RDKit 描述符和 polyBERT 表示，比较语言、图和特征模型。",
            "experiments": "论文的四类评估包括分布内、数据规模、结构复杂度和未见架构迁移。当前仓库明确排除 PoLyInfo 原始数据，部分派生训练集需从许可允许的源文件生成。"
          },
          "dataset": {
            "scale": "约25万条记录、8项性质、4类聚合物架构；聚合物性质预测基准。",
            "unit": "跨任务性质记录，不能直接当独立材料总数",
            "representation": "PSMILES、wPSMILES、RDKit 描述符和 polyBERT 向量",
            "format": "紧凑源数据、构建脚本与固定评估划分",
            "labels": "八项性质，实验 / DFT / MD 来源混合",
            "tasks": [
              "架构迁移",
              "规模与复杂度评估"
            ],
            "applications": [
              "检验模型优势是否在小样本和新架构上持续。",
              "比较不同表示的计算代价与预测收益。"
            ],
            "limitations": [
              "公开许可范围不等同论文完整来源集合，PoLyInfo 须另申请。",
              "复用 polyVERSE 等来源时保留原许可与重叠检查。"
            ],
            "access": "部分公开且需构建；不包括受限 PoLyInfo 数据，不能直接下载即复现全部结果",
            "accessDescription": "部分公开且需构建；不包括受限 PoLyInfo 数据，不能直接下载即复现全部结果。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构 / 架构",
                "description": "共聚比例与连接关系"
              },
              {
                "name": "任务来源",
                "description": "性质与计算 / 实验来源"
              },
              {
                "name": "划分配置",
                "description": "规模、复杂度与架构留出"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://arxiv.org/abs/2609.27036"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/rlearsch/PolymerBenchmark2026"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "42,169 property records, 14,717 repeating units, and 39 tasks; polymer property prediction benchmarks.",
          "metrics": [
            {
              "value": "42,169 property records, 14,717 repeating units, and 39 tasks",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Repeat-unit prediction needs reproducible datasets and clearly scoped leaderboard results.",
            "problem": "PolyBench links task data, implementations and versioned archives for reproducible open-test references.",
            "method": "Thirty-nine tasks share model scripts and an end-to-end raw-Tg-CSV reproduction example.",
            "experiments": "The catalog lists 42,169 records/14,717 repeat units; leaderboard values are open-test references, not hidden-test competition scores."
          },
          "dataset": {
            "scale": "42,169 property records, 14,717 repeating units, and 39 tasks; polymer property prediction benchmarks.",
            "unit": "Repeat unit versus task-specific property record",
            "representation": "Repeat-unit structures, fingerprints and model inputs",
            "format": "Versioned Figshare task CSVs and GitHub scripts/environment",
            "labels": "Property-task labels with task-dependent coverage",
            "tasks": [
              "Unified property-prediction comparison",
              "Reproducible training and output validation"
            ],
            "applications": [
              "Compare new representations on fixed task versions.",
              "Separate curation/split effects from modeling gains."
            ],
            "limitations": [
              "Repeated open-test tuning introduces selection bias.",
              "Repeat-unit representations omit chain length, processing and morphology."
            ],
            "access": "Public Figshare task archive and GitHub reproduction code.",
            "accessDescription": "Public Figshare task archive and GitHub reproduction code.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure",
                "description": "Repeat-unit identity and encoding"
              },
              {
                "name": "Task target",
                "description": "Property, unit and valid samples"
              },
              {
                "name": "Evaluation output",
                "description": "Split, predictions and model configuration"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1021/polymscitech.6c00094"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/wzfeng768/PolyBench"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://doi.org/10.6084/m9.figshare.30917717"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "42,169条性质记录、14,717种重复单元、39项任务；聚合物性质预测基准。",
          "metrics": [
            {
              "value": "42,169条性质记录、14,717种重复单元、39项任务",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "重复单元性质预测缺少统一训练脚本、清洗和可追溯版本，在线排行榜分数也容易被误认为隐藏测试成绩。",
            "problem": "PolyBench 将多性质任务、模型实现与数据归档连接起来，提供可复现的开放测试参考，而非仅展示单个模型。",
            "method": "平台整理 39 个任务，并提供传统 ML、神经网络与图模型脚本；当前仓库有从原始 Tg CSV 到特征、训练和输出校验的完整示例。",
            "experiments": "目录对应 42,169 条性质记录和 14,717 个重复单元。作者明确当前排行榜是公开测试参考结果，不是隐藏测试竞赛分数，跨版本比较需固定任务与划分。"
          },
          "dataset": {
            "scale": "42,169条性质记录、14,717种重复单元、39项任务；聚合物性质预测基准。",
            "unit": "重复单元与任务级性质记录分别计数",
            "representation": "重复单元结构、指纹与模型输入",
            "format": "Figshare 版本化任务 CSV；GitHub 脚本和环境",
            "labels": "多性质任务标签，完整程度依任务不同",
            "tasks": [
              "统一性质预测比较",
              "可复现训练与结果校验"
            ],
            "applications": [
              "在固定版本任务上比较新的表示或模型。",
              "区分清洗、划分与模型本身带来的改进。"
            ],
            "limitations": [
              "开放测试集上反复调参会产生选择偏差。",
              "重复单元表示省略了链长、加工和形态信息。"
            ],
            "access": "公开 Figshare 任务归档与 GitHub 复现脚本，网站和归档版本要区分",
            "accessDescription": "公开 Figshare 任务归档与 GitHub 复现脚本，网站和归档版本要区分。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构",
                "description": "重复单元标识与编码"
              },
              {
                "name": "任务值",
                "description": "性质、单位与有效样本"
              },
              {
                "name": "评估输出",
                "description": "划分、预测和模型配置"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1021/polymscitech.6c00094"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/wzfeng768/PolyBench"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://doi.org/10.6084/m9.figshare.30917717"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "545 multimodal question–answer pairs across eight subfields; AI evaluation for polymer research workflows.",
          "metrics": [
            {
              "value": "545 multimodal question–answer pairs across eight subfields",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "General multimodal models can know facts yet fail on experimental workflows.",
            "problem": "PolyReal evaluates the practical polymer-experiment lifecycle beyond isolated knowledge questions.",
            "method": "The 545-question benchmark spans eight subfields and five experimental capabilities with references and evaluation criteria.",
            "experiments": "Model comparisons reveal knowledge/practice imbalance; images, spectra and CSV inputs are required for full reproduction."
          },
          "dataset": {
            "scale": "545 multimodal question–answer pairs across eight subfields; AI evaluation for polymer research workflows.",
            "unit": "Question with source inputs, reference and evaluation criteria",
            "representation": "Text, laboratory images, spectra/data files and task types",
            "format": "Hugging Face data, images/files and evaluation code",
            "labels": "Reference answers, criteria and capability classes",
            "tasks": [
              "Scientific multimodal question answering",
              "Workflow capability evaluation"
            ],
            "applications": [
              "Identify safety, mechanism and data-reading weaknesses.",
              "Compare tool-assisted and unassisted scientific agents."
            ],
            "limitations": [
              "Questions are not independent material-property measurements.",
              "Retain task-specific criteria and attachments, beyond text similarity."
            ],
            "access": "Public project page, Hugging Face dataset and author code.",
            "accessDescription": "Public project page, Hugging Face dataset and author code.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Input",
                "description": "Question and multimodal attachments"
              },
              {
                "name": "Capability",
                "description": "Workflow capability and scientific subfield"
              },
              {
                "name": "Reference / evaluation",
                "description": "Answer, criteria and scoring"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://arxiv.org/abs/2604.02934"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://polyreal-benchmark.github.io/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://huggingface.co/datasets/weidawang/PolyReal"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "545组多模态问答、8个子领域；聚合物科研工作流程的AI评估。",
          "metrics": [
            {
              "value": "545组多模态问答、8个子领域",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "通用多模态模型可能会回答材料知识题，却无法可靠处理真实实验中的谱图、仪器信号、机理和实验安全。",
            "problem": "PolyReal 检验模型能否跨越聚合物实验的完整工作流，而不只完成孤立知识问答或性质回归。",
            "method": "作者构建 545 组多模态问题，覆盖八个子领域和五类能力：基础知识、安全、实验机理、原始数据分析及性能应用，配套参考答案与评分依据。",
            "experiments": "论文比较多种多模态模型，发现知识与实践能力不均衡。评测含图像、光谱和 CSV 等输入，单独问题文本不足以完整复现任务。"
          },
          "dataset": {
            "scale": "545组多模态问答、8个子领域；聚合物科研工作流程的AI评估。",
            "unit": "一个带输入资料、参考答案和评分依据的问答任务",
            "representation": "文本、实验图像、光谱 / 数据文件及问题类型",
            "format": "Hugging Face 数据、图像 / 数据文件与评测代码",
            "labels": "参考答案、关键点及任务类别",
            "tasks": [
              "科研多模态问答",
              "工作流能力评估"
            ],
            "applications": [
              "定位模型在安全、机理或数据读取上的具体短板。",
              "比较有工具和无工具的科研代理能力。"
            ],
            "limitations": [
              "545 个问题不是 545 个独立材料实验数据点。",
              "评价应保留题型规则与输入附件，避免只用自动文本相似度。"
            ],
            "access": "公开项目页、Hugging Face 数据与作者代码",
            "accessDescription": "公开项目页、Hugging Face 数据与作者代码。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "输入",
                "description": "问题与多模态附件"
              },
              {
                "name": "任务类型",
                "description": "五类工作流能力与子领域"
              },
              {
                "name": "参考评价",
                "description": "答案、关键点与评分"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://arxiv.org/abs/2604.02934"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://polyreal-benchmark.github.io/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://huggingface.co/datasets/weidawang/PolyReal"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Size not specified; uncertainty quantification and reliability in polymer property prediction.",
          "metrics": [
            {
              "value": "Size not specified",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Low point error does not guarantee reliable uncertainty on new polymers.",
            "problem": "PolUQBench evaluates uncertainty beyond point prediction, separating epistemic and aleatoric effects.",
            "method": "Methods are compared using point and distributional metrics including MAE, correlation, CRPS and calibration area.",
            "experiments": "The study compares accuracy and calibration, but a reproducible public data/split/code release remains unconfirmed."
          },
          "dataset": {
            "scale": "Size not specified; uncertainty quantification and reliability in polymer property prediction.",
            "unit": "Task sample and predictive distribution",
            "representation": "Polymer input, target and uncertainty output",
            "format": "Paper retrievable; standalone data and full reproduction release unconfirmed",
            "labels": "Property references and model predictive distributions",
            "tasks": [
              "Uncertainty quantification",
              "Calibration and distribution evaluation"
            ],
            "applications": [
              "Evaluate error, interval quality and calibration together.",
              "Design reliability tests for screening decisions."
            ],
            "limitations": [
              "Missing splits and predictions prevent independent ranking verification.",
              "Wide intervals can improve coverage while reducing utility."
            ],
            "access": "No confirmed public dataset download; the paper remains the source.",
            "accessDescription": "No confirmed public dataset download; the paper remains the source.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Reference target",
                "description": "Property reference and task"
              },
              {
                "name": "Predictive distribution",
                "description": "Point estimate, interval or distribution parameters"
              },
              {
                "name": "Calibration",
                "description": "Coverage and probabilistic-quality metrics"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://openreview.net/forum?id=IwK92SHcvQ"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://openreview.net/pdf/e473e51ab5ca8191aa732a459a88516e7c1715b6.pdf"
            }
          ],
          "reviewedAt": "2026-12-01",
          "evidence": "Based on retrievable paper content; dataset release, sample counts and reproducibility remain unconfirmed."
        },
        "zh-CN": {
          "summary": "规模未注明；聚合物性质预测的不确定性量化与可靠性评估。",
          "metrics": [
            {
              "value": "规模未注明",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "单点预测误差小不代表模型知道自己何时会错；对新聚合物筛选而言，预测区间与校准同样重要。",
            "problem": "PolUQBench 将聚合物性质预测的不确定性作为独立评价对象，区分模型知识不足和数据噪声导致的不确定性。",
            "method": "论文比较多种 UQ 思路，在相同性质任务上评价预测值和分布，指标包括 MAE、相关系数、CRPS 与校准面积等。",
            "experiments": "评测关注准确性与校准是否同时改善。当前目录未确认可复现的数据、划分与完整代码发布，不能据论文成绩自行推断下载规模或最终最优方法。"
          },
          "dataset": {
            "scale": "规模未注明；聚合物性质预测的不确定性量化与可靠性评估。",
            "unit": "性质任务中的样本及其预测分布",
            "representation": "聚合物输入、真实目标及不确定性输出",
            "format": "论文可检索；独立数据包 / 完整复现入口未确认",
            "labels": "性质参考值与模型预测分布",
            "tasks": [
              "不确定性量化",
              "校准与分布预测评估"
            ],
            "applications": [
              "同时衡量点误差、区间质量和校准，而非只排 MAE。",
              "设计用于筛选决策的可靠性测试。"
            ],
            "limitations": [
              "没有数据划分与预测文件，不能独立复核论文排行榜。",
              "更宽区间可能提高覆盖率但降低实用性，需要多指标比较。"
            ],
            "access": "尚无确认的公开数据下载地址；保留论文来源，不虚构数据链接",
            "accessDescription": "尚无确认的公开数据下载地址；保留论文来源，不虚构数据链接。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "参考目标",
                "description": "性质真值及任务"
              },
              {
                "name": "预测分布",
                "description": "点估计、区间或分布参数"
              },
              {
                "name": "校准结果",
                "description": "覆盖与概率质量指标"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://openreview.net/forum?id=IwK92SHcvQ"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://openreview.net/pdf/e473e51ab5ca8191aa732a459a88516e7c1715b6.pdf"
            }
          ],
          "reviewedAt": "2026-12-01",
          "evidence": "根据可检索论文内容整理；数据发布、样本规模和复现状态尚未确认。"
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
      },
      "detail": {
        "en": {
          "summary": "3,985 curated polymer–property records across 26 experimental properties; polymer property prediction benchmarks.",
          "metrics": [
            {
              "value": "3,985 curated polymer–property records across 26 experimental properties",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Virtual and simulated libraries do not replace scarce experimental property benchmarks.",
            "problem": "OpenPoly compares learning paradigms using curated experimental-property tasks.",
            "method": "Literature mining and manual checks produce PSMILES/property records with diverse baseline implementations.",
            "experiments": "There are 3,985 property pairs across 26 targets, not a complete 3,985-by-26 measurement matrix."
          },
          "dataset": {
            "scale": "3,985 curated polymer–property records across 26 experimental properties; polymer property prediction benchmarks.",
            "unit": "Polymer–experimental-property pair",
            "representation": "PSMILES and model-specific structural features",
            "format": "Data, training code and results; weights separately on Zenodo",
            "labels": "Twenty-six experimental properties with uneven coverage",
            "tasks": [
              "Experimental property prediction",
              "Learning-paradigm comparison"
            ],
            "applications": [
              "Test pretraining gains on small experimental tasks.",
              "Compare errors and curation effects per target."
            ],
            "limitations": [
              "Do not equate structure and property-pair counts.",
              "Check potential overlap with pretraining corpora."
            ],
            "access": "Public data/code; pretrained weights use a separate Zenodo record.",
            "accessDescription": "Public data/code; pretrained weights use a separate Zenodo record.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure",
                "description": "PSMILES and material identity"
              },
              {
                "name": "Property",
                "description": "Target, unit and measurement source"
              },
              {
                "name": "Task result",
                "description": "Split, model and error metrics"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://doi.org/10.1007/s10118-025-3402-y"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/WangGroupFDU/Openpoly_benchmark"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://doi.org/10.5281/zenodo.15551637"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "3,985条整理后的聚合物–性质记录、26项实验性质；聚合物性质预测基准。",
          "metrics": [
            {
              "value": "3,985条整理后的聚合物–性质记录、26项实验性质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "很多大规模聚合物库以虚拟结构或模拟标签为主，真实实验多性质数据仍稀缺且不易公平比较模型。",
            "problem": "OpenPoly 整理文献实验性质，并在同一框架下比较不同学习范式，关注小数据条件下的多性质预测。",
            "method": "作者通过文献挖掘和人工核验构建 PSMILES—性质记录，提供图模型、语言模型、三维表示与传统 ML 等训练流程及逐任务结果。",
            "experiments": "公开数据含 3,985 个性质配对，覆盖 26 项性质。并非每种结构都有 26 个标签，任务大小不同，模型优劣应按目标与划分解释。"
          },
          "dataset": {
            "scale": "3,985条整理后的聚合物–性质记录、26项实验性质；聚合物性质预测基准。",
            "unit": "聚合物—实验性质配对",
            "representation": "PSMILES 及各模型需要的结构特征",
            "format": "data 目录、训练代码、results；模型权重另存 Zenodo",
            "labels": "26 项文献实验性质，覆盖不均",
            "tasks": [
              "实验性质预测",
              "不同学习范式比较"
            ],
            "applications": [
              "评估预训练模型是否真的改善实验小样本任务。",
              "按相同目标核对误差与数据清洗影响。"
            ],
            "limitations": [
              "结构数和性质配对数不可混用。",
              "预训练模型可能见过相关结构，应检查潜在语料重叠。"
            ],
            "access": "公开数据与训练代码，预训练权重通过独立 Zenodo 记录取得",
            "accessDescription": "公开数据与训练代码，预训练权重通过独立 Zenodo 记录取得。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构",
                "description": "PSMILES 与材料身份"
              },
              {
                "name": "性质",
                "description": "目标、单位与测量来源"
              },
              {
                "name": "任务结果",
                "description": "划分、模型与误差指标"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://doi.org/10.1007/s10118-025-3402-y"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/WangGroupFDU/Openpoly_benchmark"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://doi.org/10.5281/zenodo.15551637"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Approximately 10,000 polymers and five MD-derived properties; polymer property prediction competition.",
          "metrics": [
            {
              "value": "Approximately 10,000 polymers and five MD-derived properties",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Realistic polymer screening involves scarce, incomplete and heterogeneous labels.",
            "problem": "The competition compares representations, transfer and ensembles for multitask prediction.",
            "method": "Approximately ten thousand polymers have five MD-derived targets under a common competition protocol.",
            "experiments": "The report analyzes competition methods and releases test data; leaderboard and post-competition visibility differ."
          },
          "dataset": {
            "scale": "Approximately 10,000 polymers and five MD-derived properties; polymer property prediction competition.",
            "unit": "Polymer with available labels among five targets",
            "representation": "Polymer structure and partially observed multitask targets",
            "format": "Kaggle competition files and post-competition test data",
            "labels": "Five MD-derived properties, not comprehensive experimental measurements",
            "tasks": [
              "Incomplete-label multitask regression",
              "Competition generalization and ensembling"
            ],
            "applications": [
              "Compare representation gains across five targets.",
              "Study ensembling, pretraining and augmentation under scarce labels."
            ],
            "limitations": [
              "Heterogeneous simulations can introduce domain shifts.",
              "Post-release tuning is no longer the original blind evaluation."
            ],
            "access": "Available through Kaggle with possible account/rule requirements and a separate test release.",
            "accessDescription": "Available through Kaggle with possible account/rule requirements and a separate test release.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure",
                "description": "Polymer identity and input representation"
              },
              {
                "name": "Target / missingness",
                "description": "Five targets and validity masks"
              },
              {
                "name": "Split / source",
                "description": "Competition partition and simulation origin"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://arxiv.org/abs/2512.08896"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://open-polymer-challenge.github.io/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://www.kaggle.com/competitions/neurips-open-polymer-prediction-2025/data"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://www.kaggle.com/datasets/alexliu99/neurips-open-polymer-prediction-2025-test-data"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "约1万种聚合物、5项MD计算性质；聚合物性质预测竞赛。",
          "metrics": [
            {
              "value": "约1万种聚合物、5项MD计算性质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物模型需要在标签稀缺、缺失严重和多来源模拟条件下比较，单个实验室的小型基准不足以反映实际筛选流程。",
            "problem": "Open Polymer Challenge 将多任务性质预测设为社区竞赛，检验多种表示、迁移学习和集成方法的实用性。",
            "method": "组织者发布约一万种聚合物的 MD 衍生热导率、回转半径、密度、自由体积及 Tg，参赛者在规定数据与测试协议下训练。",
            "experiments": "赛后报告分析参赛方法与数据不均衡，并公开额外测试数据。竞赛公开 / 私有分数、赛后可见标签与开发阶段数据权限要区分。"
          },
          "dataset": {
            "scale": "约1万种聚合物、5项MD计算性质；聚合物性质预测竞赛。",
            "unit": "聚合物及其可用的五类性质标签",
            "representation": "聚合物结构与多任务标签矩阵",
            "format": "Kaggle 竞赛文件与赛后测试数据",
            "labels": "MD 衍生的五项性质，不是全量实验实测",
            "tasks": [
              "缺失标签多任务回归",
              "竞赛泛化与模型集成"
            ],
            "applications": [
              "比较不同表示对五类目标的共同增益。",
              "研究集成、预训练和数据增强对小样本的作用。"
            ],
            "limitations": [
              "模拟来源差异可能形成域偏移，应保留来源信息。",
              "赛后标签可见时反复调参不再是原始盲测。"
            ],
            "access": "经 Kaggle 获取，可能需要账号和规则确认；赛后测试数据有独立发布",
            "accessDescription": "经 Kaggle 获取，可能需要账号和规则确认；赛后测试数据有独立发布。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构",
                "description": "聚合物身份与输入表示"
              },
              {
                "name": "目标 / 缺失",
                "description": "五项性质及有效标签掩码"
              },
              {
                "name": "划分 / 来源",
                "description": "竞赛集合与模拟来源"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://arxiv.org/abs/2512.08896"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://open-polymer-challenge.github.io/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://www.kaggle.com/competitions/neurips-open-polymer-prediction-2025/data"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://www.kaggle.com/datasets/alexliu99/neurips-open-polymer-prediction-2025-test-data"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "146 annotated full-text papers with four entity types; polymer literature information extraction.",
          "metrics": [
            {
              "value": "146 annotated full-text papers with four entity types",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Scientific extraction must link materials, properties, values and conditions across text.",
            "problem": "POLYIE benchmarks polymer full-text entities and structured relations.",
            "method": "Annotations cover 146 full texts with compound, property, value and condition entities linked into tuples.",
            "experiments": "Entity recognition and complete relation extraction are distinct evaluations requiring document-level splits."
          },
          "dataset": {
            "scale": "146 annotated full-text papers with four entity types; polymer literature information extraction.",
            "unit": "Document, entity span and relation tuple counted separately",
            "representation": "Full text, entity spans and relation links",
            "format": "NER/relation annotation directories and processing/training code",
            "labels": "Four human entity types and property-fact relations",
            "tasks": [
              "Polymer named-entity recognition",
              "Condition-aware property relation extraction"
            ],
            "applications": [
              "Compare tagging and generative extraction.",
              "Build evidence-linked property extraction pipelines."
            ],
            "limitations": [
              "Split by article, not sentence.",
              "Keep PDF parsing, normalization and span offsets consistent."
            ],
            "access": "Public code/annotations; inspect source-article permissions for text reuse.",
            "accessDescription": "Public code/annotations; inspect source-article permissions for text reuse.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Text / document",
                "description": "Source and full-text context"
              },
              {
                "name": "Entity",
                "description": "Type, span and mention"
              },
              {
                "name": "Relation",
                "description": "Material–property–value–condition linkage"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://aclanthology.org/2024.naacl-long.131/"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/jerry3027/PolyIE"
            }
          ],
          "reviewedAt": "2026-12-01"
        },
        "zh-CN": {
          "summary": "146篇标注全文文献、4类实体；聚合物文献信息抽取。",
          "metrics": [
            {
              "value": "146篇标注全文文献、4类实体",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "从材料论文得到可训练数据不仅需要认出数值，还要把材料、性质、值和条件正确关联，全文中的跨句关系尤其困难。",
            "problem": "POLYIE 提供人工标注的聚合物全文信息抽取基准，支持从实体识别走向可用于数据库的结构化关系。",
            "method": "作者对 146 篇全文进行实体与关系标注，实体包括化合物名、性质名、性质值和条件；关系把这些实体连接成性质事实元组。",
            "experiments": "论文及仓库比较多种抽取基线。NER 的实体 F1 与完整关系元组的正确率不是同一个任务，应分开评价并按文档划分。"
          },
          "dataset": {
            "scale": "146篇标注全文文献、4类实体；聚合物文献信息抽取。",
            "unit": "文档、实体片段与关系元组分别统计",
            "representation": "全文文本、实体跨度及关系连接",
            "format": "Annotation/Data/Ner、Relation 与清洗 / 训练代码",
            "labels": "四类人工实体及性质事实关系",
            "tasks": [
              "聚合物命名实体识别",
              "条件相关性质关系抽取"
            ],
            "applications": [
              "比较基于序列标注和生成式抽取的方法。",
              "构建带原文证据的性质数据库流程。"
            ],
            "limitations": [
              "按文章而非句子划分，防止同文档信息泄漏。",
              "PDF 解析、文本规范化与实体跨度必须保持一致。"
            ],
            "access": "公开代码和标注文件；复用全文须核对原文来源许可",
            "accessDescription": "公开代码和标注文件；复用全文须核对原文来源许可。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "文本 / 文档",
                "description": "来源与正文上下文"
              },
              {
                "name": "实体",
                "description": "类别、跨度和原文内容"
              },
              {
                "name": "关系",
                "description": "材料—性质—值—条件的连接"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://aclanthology.org/2024.naacl-long.131/"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/jerry3027/PolyIE"
            }
          ],
          "reviewedAt": "2026-12-01"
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
      },
      "detail": {
        "en": {
          "summary": "Approximately one million polymers, five million augmented sequences, and 10 downstream properties; polymer language modeling and property prediction.",
          "metrics": [
            {
              "value": "Approximately one million polymers, five million augmented sequences, and 10 downstream properties",
              "label": "Reported size and scope (check the counting unit)"
            }
          ],
          "paper": {
            "background": "Unlabeled structures can support transferable representations under limited property labels.",
            "problem": "TransPolymer tests chemical tokenization, masked pretraining and downstream fine-tuning.",
            "method": "A Transformer pretrains on PI1M with masked modeling and SMILES augmentation, then fine-tunes on ten property tasks.",
            "experiments": "Pretraining/scaling comparisons use augmented sequences; five million sequences do not mean five million independent polymers."
          },
          "dataset": {
            "scale": "Approximately one million polymers, five million augmented sequences, and 10 downstream properties; polymer language modeling and property prediction.",
            "unit": "Separate polymer, augmented-sequence and property-sample counts",
            "representation": "Chemically tokenized polymer SMILES",
            "format": "Original/processed data, weights and training configurations",
            "labels": "Unlabeled pretraining structures and ten downstream properties",
            "tasks": [
              "Masked-language pretraining",
              "Property fine-tuning and representation analysis"
            ],
            "applications": [
              "Study pretraining size versus downstream data requirements.",
              "Compare language, graph and fingerprint models under fixed structural splits."
            ],
            "limitations": [
              "Keep augmented SMILES of one structure together.",
              "Report pretraining/downstream structure overlap."
            ],
            "access": "Public author repository provides original/processed data and modeling resources.",
            "accessDescription": "Public author repository provides original/processed data and modeling resources.",
            "license": "Download availability does not imply unrestricted reuse; check the release and original-source licenses.",
            "fields": [
              {
                "name": "Structure / sequence",
                "description": "Original structure and augmented text linkage"
              },
              {
                "name": "Property task",
                "description": "Target value and data source"
              },
              {
                "name": "Training configuration",
                "description": "Pretraining, fine-tuning and split settings"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "Original paper / resource description",
              "url": "https://www.nature.com/articles/s41524-023-01016-5"
            },
            {
              "label": "Data release and method documentation",
              "url": "https://github.com/ChangwenXu98/TransPolymer"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "Structure / augmentation",
            "Chemical tokens",
            "Masked pretraining",
            "Property fine-tuning"
          ]
        },
        "zh-CN": {
          "summary": "约100万种聚合物、500万条增强序列、10项下游性质；聚合物语言模型与性质预测。",
          "metrics": [
            {
              "value": "约100万种聚合物、500万条增强序列、10项下游性质",
              "label": "数据规模与范围（注意统计口径）"
            }
          ],
          "paper": {
            "background": "聚合物标注性质有限，但可获得大量无标签结构，自监督语言模型有机会学习可迁移的化学规律而减少任务特征工程。",
            "problem": "TransPolymer 检验化学感知 tokenizer、掩码语言预训练和微调能否提高多类聚合物性质预测。",
            "method": "模型采用 Transformer，对 PI1M 结构进行掩码预训练，利用 SMILES 增强扩展序列，再针对十项下游性质微调并分析自注意力。",
            "experiments": "论文比较预训练、数据量和模型设置，报告预训练收益。约五百万是增强序列，不是五百万独立材料；同结构的增强文本必须保持在同一数据划分。"
          },
          "dataset": {
            "scale": "约100万种聚合物、500万条增强序列、10项下游性质；聚合物语言模型与性质预测。",
            "unit": "独立聚合物结构、增强序列和性质样本分别计数",
            "representation": "化学感知分词后的聚合物 SMILES",
            "format": "原始 / 处理后的 data、模型权重与训练配置",
            "labels": "预训练无标签结构及十项下游性质",
            "tasks": [
              "掩码语言预训练",
              "性质微调与表示分析"
            ],
            "applications": [
              "检验预训练规模与下游样本量的关系。",
              "在固定结构划分上比较语言模型与图 / 指纹模型。"
            ],
            "limitations": [
              "同结构不同 SMILES 增强不能跨训练测试。",
              "预训练语料与下游结构重合应明确报告。"
            ],
            "access": "公开作者仓库提供原始与处理数据、代码及模型相关资源",
            "accessDescription": "公开作者仓库提供原始与处理数据、代码及模型相关资源。",
            "license": "文件可取得不等于授权无限制；使用与再分发前请核对发布页及原始数据来源的许可。",
            "fields": [
              {
                "name": "结构 / 序列",
                "description": "原始结构与增强文本对应"
              },
              {
                "name": "性质任务",
                "description": "目标值与数据来源"
              },
              {
                "name": "训练配置",
                "description": "预训练、微调与划分参数"
              }
            ],
            "fieldType": "conceptual"
          },
          "sources": [
            {
              "label": "原始论文 / 资源说明",
              "url": "https://www.nature.com/articles/s41524-023-01016-5"
            },
            {
              "label": "数据发布与方法文档",
              "url": "https://github.com/ChangwenXu98/TransPolymer"
            }
          ],
          "reviewedAt": "2026-12-01",
          "workflow": [
            "结构与 SMILES 增强",
            "化学分词",
            "掩码预训练",
            "性质微调"
          ]
        }
      }
    }
  ]
};
