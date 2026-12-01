# Awesome-PolymerAI-Dataset

[English](README.md) | **简体中文**

有机高分子材料与 PolymerAI 数据集资源目录。贡献者只需修改 `data/categories/` 中的英文条目；README 和网页会同步生成。

[贡献指南](contribution.md) · [维护与部署](.github/MAINTENANCE.md)

共 **9** 个类别、**78** 条资源记录（非去重后的独立数据集数）。

## 目录

- [综合性聚合物性质数据库](#category-01-properties)
- [虚拟聚合物结构库](#category-02-virtual-structures)
- [计算模拟与三维结构数据库](#category-03-simulation-3d)
- [溶解性与相行为数据库](#category-04-solubility-phases)
- [功能聚合物性质数据库](#category-05-functional-materials)
- [合成与加工工艺数据库](#category-06-synthesis-processing)
- [可持续与可降解聚合物数据库](#category-07-sustainability)
- [实验表征数据库](#category-08-characterization)
- [AI 评估基准](#category-09-ai-benchmarks)

<a id="category-01-properties"></a>

## 综合性聚合物性质数据库

已知一种聚合物，它具有哪些物理、化学及功能性质？

| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |
| --- | --- | --- | --- | --- |
| 2026.06 | Digital Discovery | [ADEPT\-PolyGraphMT](https://doi.org/10.1039/d6dd00206d) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/sobinalosious/PolyGraphMT) | 约61,730条记录、28项性质；多保真度聚合物性质预测。 |
| 2025.11 | arXiv | [PolyOmics](https://arxiv.org/abs/2511.11626) | [![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/datasets/yhayashi1986/PolyOmics) | 10万余种聚合物、20类体系、62项计算性质；分子动力学聚合物性质数据。 |
| 2025.10 | Computational Materials | [PolyMetriX](https://www.nature.com/articles/s41524-025-01823-y) | [Website](https://lamalab-org.github.io/PolyMetriX/datasets/)<br>[Zenodo](https://zenodo.org/records/14980914) | 8,992条来源记录、清洗后7,367组唯一PSMILES–Tg配对；聚合物玻璃化转变温度。 |
| 2025.02 | Chemical Science | [OMG\_PhysicalProperties](https://doi.org/10.1039/d4sc08617a) | [Zenodo](https://zenodo.org/records/13863778) | 约1,200万种重复单元、25项计算性质；聚合物单体级化学与物理性质。 |
| 2024.12 | Computations Materials | [MaterialsBERT](https://www.nature.com/articles/s43246-024-00708-9) | [![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/pranav-s/MaterialsBERT) | 超过100万条记录、10.6万种聚合物、24项性质；文献挖掘的聚合物性质数据。 |
| 2024.11 | Angew\. Chem\. Int\. Ed\. | [PolyAGM](https://doi.org/10.1002/anie.202411097) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/davidkmarzagao/polyAGM) | 91种生物基ABA三嵌段共聚物；热塑性弹性体的热学与力学性质。 |
| 2024.08 | \- | [polyVERSE](https://zenodo.org/records/13352644) | [Zenodo](https://zenodo.org/records/13352644) | 规模因子数据集而异；虚拟聚合物结构及实验、模拟与预测性质。 |
| 2024.07 | Sci\. technol\. adv\. material, Meth\. | [PoLyInfo](https://doi.org/10.1080/27660400.2024.2354649) | [Website](https://polymer.nims.go.jp/en/) | 超过50万条记录；聚合物结构、加工与物理性质。 |
| 2023.10 | Macromolecules | [PolyID](https://doi.org/10.1021/acs.macromol.3c00994) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/NatLabRockies/polyID) | 1,791种实验聚合物及约140万种候选结构；8项性质与可持续材料设计。 |
| 2018.11 | APL Materials | [NanoMine schema](https://doi.org/10.1063/1.5046839) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/Duke-MatSci/nanomine-schema) | 规模未注明；聚合物纳米复合材料的组成、加工、微观结构与性质数据标准。 |
| 2018.07 | J\. Phys\. Chem\. C | [Polymer Genome](https://doi.org/10.1021/acs.jpcc.8b02913) | [Website](https://www.polymergenome.org/) | 规模未注明；聚合物性质预测与材料筛选。 |
| 2011.09 | IEEE EIDWT | [PolyInfo](https://ieeexplore.ieee.org/document/6076416) | [Website](https://polymer.nims.go.jp/) | 约100种性质；聚合物热学、电学、力学与光学实验数据。 |

<a id="category-02-virtual-structures"></a>

## 虚拟聚合物结构库

理论上能够构建哪些新的聚合物？

| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |
| --- | --- | --- | --- | --- |
| 2026.05 | preprints | [Exploring the Reaction\-Guided](https://www.preprints.org/manuscript/202605.0977) | [Zenodo](https://zenodo.org/records/21878520) | 生成超过2.89亿种重复单元，公开子集约1,000万种；反应引导的聚合物生成。 |
| 2025.06 | npj computational materials | [An informatics framework for the design](https://www.nature.com/articles/s41524-025-01683-6) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/Ramprasad-Group/polyVERSE) | 超过700万种假想聚合物、9类结构；可合成与可回收聚合物设计。 |
| 2024.10 | Digital Discovery | [PolyUniverse](https://doi.org/10.1039/d4dd00196f) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/ytl0410/PolyUniverse) | 9类聚合物：8类各超过100万种，PBI为1万种；虚拟聚合物设计。 |
| 2023.09 | JCIM | [SMiPoly](https://doi.org/10.1021/acs.jcim.3c00329) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/PEJpOhno/SMiPoly) | 169,347种虚拟结构、7类聚合物；基于规则的聚合物结构生成。 |
| 2023.08 | ACS Polymers Au | [Open Macromolecular Genome \(OMG\)](https://doi.org/10.1021/acspolymersau.3c00003) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/TheJacksonLab/OpenMacromolecularGenome) | 由77,281种单体生成近1,200万种重复单元；可合成聚合物结构与反应路径。 |
| 2023.07 | Nature Communication | [polyBert](https://www.nature.com/articles/s41467-023-39868-6) / PolyOne Data | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/menghaoyoung/polyBERT)<br>[Zenodo](https://zenodo.org/records/7766806) | 1亿种假想聚合物结构、29项预测性质；聚合物表征与结构–性质建模。 |
| 2020.10 | JCIM | [PI1M v1/v2](https://acs.figshare.com/articles/journal_contribution/PI1M_A_Benchmark_Database_for_Polymer_Informatics/13067572?file=25002061) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/RUIMINMA1996/PI1M) | 超过100万种虚拟聚合物结构；基于p-SMILES的聚合物化学空间。 |

<a id="category-03-simulation-3d"></a>

## 计算模拟与三维结构数据库

聚合物在原子及分子尺度下如何排列、运动、相互作用并产生宏观性质？

| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |
| --- | --- | --- | --- | --- |
| 2026.11 | NC | [SimPoly](https://doi.org/10.1038/s41467-026-78736-x) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/microsoft/simpoly) | 130种聚合物实验基准及配套量子计算；聚合物原子间势与物理性质。 |
| 2026.08 | Scientific Data | [Polymer MD](https://www.nature.com/articles/s41597-026-08045-x) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/apaudelx/PolyMD) | 来自198篇论文的1,095条记录、6项性质；文献整理的聚合物分子动力学性质。 |
| 2026.04 | arXiv | [OPoly26](https://arxiv.org/abs/2512.23117) | [![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/facebook/OMol25) | 超过657万种结构、12亿个原子；聚合物原子间势的DFT能量与原子力数据。 |
| 2025.10 | Soft Matter | [Effect of shear flow and precursor](https://doi.org/10.1039/d5sm00729a) | [Zenodo](https://zenodo.org/records/17203738) | 10,800次分子动力学模拟、216,000个快照；剪切条件下的单链纳米粒子形貌。 |
| 2025.09 | Chemistry of Materials | [polyChainStructures](https://doi.org/10.1021/acs.chemmater.5c01644) | [Website](https://khazana.gatech.edu/dataset/) | 3,855种DFT优化的周期聚合物链，每种最多208个原子；原子结构与带隙。 |
| 2025.05 | Macromolecules | [ToPoRg\-18k](https://pubs.acs.org/mamobx/article-abstract/58/10/4971/3748053/Physics-Guided-Neural-Networks-for-Transferable?redirectedFrom=fulltext) | [Zenodo](https://zenodo.org/records/13619701) | 18,450种聚合物结构；拓扑相关构象与回转半径分布。 |
| 2025.04 | ICML2025 | [PolyConf](https://arxiv.org/abs/2504.08859) | [![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/datasets/liuganghuggingface/polyconf) | 超过5万种构象，平均每种约2,000个原子；聚合物三维结构生成。 |
| 2024.06 | computational materials | [ToPoRg\-1342](https://www.nature.com/articles/s41524-024-01328-0) | [Zenodo](https://zenodo.org/records/10672434) | 1,342条聚合物链、6类拓扑；粗粒化构象与回转半径。 |
| 2023.11 | APL Machine Learning | [A cloud platform for sharing ](https://doi.org/10.1063/5.0160937) | [Website](https://data.matr.io/htp/) | 5,962种聚合物–锂盐体系；聚合物电解质的分子动力学轨迹与离子传输性质。 |
| 2023.06 | ACS Polymers Au | [Sequence Patterning, Morphology](https://doi.org/10.1021/acspolymersau.3c00007) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/webbtheosim/scnp_public) | 7,680个单链纳米粒子；粗粒化模拟的聚合物序列、拓扑与形貌。 |
| 2022.11 | computational materials | [RadonPy](https://www.nature.com/articles/s41524-022-00906-4) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/RadonPy/RadonPy) | 2022年研究包含1,138种均聚物、15项计算性质；自动化聚合物分子动力学。 |
| 2016.04 | Scientific Data | [A polymer dataset for accelerated](https://www.nature.com/articles/sdata201612) | [Website](https://khazana.gatech.edu/dataset/) | 1,073种聚合物及相关材料、4,292项DFT计算；晶体结构、介电性质与带隙。 |

<a id="category-04-solubility-phases"></a>

## 溶解性与相行为数据库

聚合物与溶剂或其他聚合物能否相容，以及会形成什么相结构？

| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |
| --- | --- | --- | --- | --- |
| 2025.01 | Digital Discovery | [PolySol](https://doi.org/10.1039/d4dd00290c) | [Zenodo](https://zenodo.org/records/14376749) | 1,818组均聚物–溶剂组合、270组共聚物–溶剂组合；聚合物溶解性分类。 |
| 2025.01 | Polymer Science | [Diblock SAXS phase\-identification data](https://onlinelibrary.wiley.com/doi/full/10.1002/pol.20241063) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/UncertaintyQuantification/automated_polymer_phase_identification) | 364条SAXS曲线、4类聚合物、6种纳米相；二嵌段共聚物相结构识别。 |
| 2024.12 | The Journal of Physical Chemistry B | [Polymer\-Solubility\-Data\_Crystal](https://doi.org/10.1021/acs.jpcb.4c06500) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/mona2442/Polymer-Solubility-Data_Crystal16) | 30种聚合物、45种溶剂；实验溶解性、浊度与溶液加工数据。 |
| 2024.08 | JCIM | [BCDB](https://doi.org/10.1021/acs.jcim.4c00242) | [Website](https://acdc.alcf.anl.gov/mdf/detail/bcdb_v1.3/) | 超过5,400条实验记录及SCFT相图；嵌段共聚物自组装与相行为。 |
| 2023.07 | Macromolecules / Figshare | [MTL\_ChiParameter](https://doi.org/10.1021/acs.macromol.2c02600) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/yoshida-lab/MTL_ChiParameter) | 9,575组计算聚合物–溶剂配对及实验数据；Flory–Huggins相互作用参数与溶解性。 |
| 2022.03 | Macromolecules | [Predicting Phase Behavior of Linear](https://doi.org/10.1021/acs.macromol.2c00245) | [DOI](https://doi.org/10.1021/acs.macromol.2c00245)<br>[Website](https://pppdb.uchicago.edu/) | 97组聚合物–溶剂配对、6,524个浊点观测值；二元聚合物溶液相行为。 |
| 2016.05 | Procedia Computer Science | [PPPDB](https://doi.org/10.1016/j.procs.2016.05.338) | [Website](https://pppdb.uchicago.edu/) | 早期χDB含388个相互作用参数、120种聚合物、30种溶剂；聚合物溶液热力学，其他子库规模另计。 |

<a id="category-05-functional-materials"></a>

## 功能聚合物性质数据库

聚合物能否满足电池、光伏、膜分离等特定应用的性能要求？

| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |
| --- | --- | --- | --- | --- |
| 2026.09 | Membrane Science | [polymer membrane](https://www.sciencedirect.com/science/article/pii/S0376738826010653) | [Website](https://researchportal.bath.ac.uk/en/datasets/dataset-for-from-ftir-spectra-to-gas-permeability-machine-learnin/) | 仓库版本含204种膜、860条光谱；聚合物膜的ATR-FTIR表征与气体渗透率。 |
| 2024.08 | Computational materials | [Gas permeability](https://www.nature.com/articles/s41524-024-01373-9) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/Ramprasad-Group/polyVERSE/tree/main/Other/Gas_permeability_solubility_diffusivity) | 820种聚合物、5,007条实验记录、6种气体；气体渗透率、扩散系数与溶解度。 |
| 2022.08 | Chemical Science | [VIPEA](https://doi.org/10.1039/d2sc02839e) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/coleygroup/polymer-chemprop-data) | 42,966种假想共聚物；不同链架构的计算电子亲和能与电离能。 |
| 2022.07 | Science Advancs | [PolymerGasMembraneML](https://www.science.org/doi/10.1126/sciadv.abn9545?referrer=https%3A%2F%2Fwww.google.com.hk%2F) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/jsunn-y/PolymerGasMembraneML) | 353种聚合物、778条实验记录及近千万种筛选候选结构；气体分离膜渗透率。 |
| 2022.01 | Journal of Membrane Science | [Open Membrane Database](https://doi.org/10.1016/j.memsci.2021.119927) | [Website](https://www.openmembranedatabase.org/) | 规模因子库而异；反渗透与耐溶剂纳滤膜性质。 |
| 2021.06 | Chemistry of Materials | [PolymerElectrolyte](https://doi.org/10.1021/acs.chemmater.0c04767) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/nschauser/PolymerElectrolyte) | 78种聚合物、655种组成、5,225个电导率测量值；干态固体聚合物电解质。 |
| 2020.01 | JACS | [PE\-I conductivity data](https://doi.org/10.1021/jacs.9b11442) | [Website](https://www.appchem.waseda.ac.jp/~polymer/PolymerDatabase/) | 约1万条记录、2,000余种聚合物及复合体系；固态聚合物电解质的锂离子电导率。 |
| 2019.04 | Chemical Science | [Mapping binary copolymer property](https://doi.org/10.1039/C8SC05710A) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/ZwijnenburgGroup/2019-polymer-neural-network) | 由586种单体构建约35万种共聚物候选结构；电子性质与光学带隙。 |
| 2018.05 | JPCL | [Conjugated\-polymer OPV data](https://doi.org/10.1021/acs.jpclett.8b00635) | [Supplement](https://pubs.acs.org/jpclcd/article-supplement/1471206/txt/jz8b00635_si_002/) | 约1,000条实验记录；共轭聚合物结构与有机光伏性能。 |
| 2016.09 | Scientific Data | [The Harvard organic photovoltaic dataset](https://doi.org/10.1038/sdata.2016.86) | [Figshare](https://figshare.com/articles/HOPV15_Dataset/1610063/4) | 350种给体材料，包含小分子与聚合物子集；有机光伏性能与电子性质。 |

<a id="category-06-synthesis-processing"></a>

## 合成与加工工艺数据库

使用哪些原料、反应条件和加工参数，能够得到所需材料及微观结构？

| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |
| --- | --- | --- | --- | --- |
| 2026.01 | Scientifc Data | [Cogni\-e\-SpinDB 1\.0](https://www.nature.com/articles/s41597-025-06520-5) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/taltechloc/Cogni-e-SpinDB) | 809条实验记录、12种材料、57个来源；静电纺丝参数与纤维形貌。 |
| 2026.01 | Faraday Discussions | [TROPIC](https://doi.org/10.1039/d5fd00098j) | [Website](https://polytropic.org/) | 规模未注明；极性环状单体开环聚合热力学。 |
| 2025.08 | Applied Engineering Materials | [Multi\-objective Bayesian Optimization](https://doi.org/10.1021/acsaenm.5c00309) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/MI-Lab-NAIST/Multi-objective_Bayesian_optimization_for_experimental_design_in_copolymerization) | 规模未注明；苯乙烯–MMA共聚实验与多目标贝叶斯优化。 |
| 2025.01 | Digital Discovery | [CopDDB](https://doi.org/10.1039/d4dd00266k) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/hatanaka-lab/CopDDB) | 50种单体构成2,500组自由基–单体组合、24项描述符；自由基共聚反应。 |
| 2024.06 | Computational Materials | [Predicting polymerization reactions](https://www.nature.com/articles/s41524-024-01304-8) | [Materials Cloud](https://archive.materialscloud.org/record/2024.40) | 795个整理案例，扩展为3,932条HTA与2,965条M2P记录；聚合反应与逆合成预测。 |
| 2024.03 | Polymer Chemistry | [CoPolDB](https://doi.org/10.1039/d3py01372c) | [Website](https://copoldb.jp/help/) | 864种单体、1,954种共聚物组合、2,991条记录；共聚反应活性比。 |
| 2023.12 | \- | [FEAD](https://zenodo.org/records/13938532) | [Zenodo](https://zenodo.org/records/13938532) | 745条记录；PVDF静电纺丝工艺与纤维性质。 |
| 2023.05 | JCIM | [PISA\_ML](https://doi.org/10.1021/acs.jcim.3c00460) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/marioboley/PISA_ML) | 来自52篇论文的592组实验；RAFT聚合诱导自组装与形貌。 |
| 2021.07 | Polymer Chemistry<br> | [A machine\-readable online database](https://doi.org/10.1039/D1PY00544H) | [Website](http://sql.polymatter.net/) | 规模未注明；IUPAC整理的自由基聚合速率系数与动力学参数。 |

<a id="category-07-sustainability"></a>

## 可持续与可降解聚合物数据库

材料是否具有可降解、可回收、低环境风险等特征？

| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |
| --- | --- | --- | --- | --- |
| 2025.11 | Chemical Science | [Explainable random forest predictions](https://doi.org/10.1039/d5sc05380c) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/maddyparker01/MLPolyesterBiodegradability) | 48种聚酯；实验酶促生物降解与生物降解性预测。 |
| 2024.12 | Advanced Science | [VitrimerVAE](https://doi.org/10.1002/advs.202411385) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/vashisth-lab/VitrimerVAE) | 100万种候选Vitrimer结构，其中8,424种有Tg数据；可回收交联聚合物。 |
| 2024.10 | Environmental Science \& Technology Letters | [LitChemPlast](https://doi.org/10.1021/acs.estlett.4c00355) | [Zenodo](https://zenodo.org/records/13271346) | 6.5万余条记录、4.7万余个塑料样品、3,600余种物质；塑料化学组成与环境风险。 |
| 2023.03 | PNAS | [High\-throughput experimentati](https://doi.org/10.1073/pnas.2220021120) | [Website](https://www.pnas.org/doi/10.1073/pnas.2220021120#data-availability) | 94种单体、642种聚酯与聚碳酸酯；实验生物降解性与降解速率。 |

<a id="category-08-characterization"></a>

## 实验表征数据库

能否通过光谱、图像及实验信号识别聚合物种类或微观结构？

| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |
| --- | --- | --- | --- | --- |
| 2026.03 | Scientific Data | [RaSPI / RaMPI](https://www.nature.com/articles/s41597-026-07103-8) | [Borealis](https://borealisdata.ca/dataset.xhtml?persistentId=doi:10.5683/SP3/8UQQQN) | RaSPI含402条光谱、275个样品、14类塑料；RaMPI含34张光谱图、33,119条光谱；塑料与微塑料识别。 |
| 2025.06 | Scientific Data | [Enabling data\-driven design of](https://www.nature.com/articles/s41597-025-05379-w) | [Zenodo](https://zenodo.org/records/13927939) | 1,747张SEM图像、3类聚合物体系、180种制备条件；嵌段共聚物自组装。 |
| 2024.12 | Digital Discovery | [Polymer\-blend AFM images](https://doi.org/10.1039/d4dd00215f) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/arthijayaraman-lab/Automated-Atomic-Force-Microscopy-Image-Analysis) | 144张AFM图像、16种分子量组合；嵌段共聚物薄膜形貌与相分离。 |
| 2024.08 | Data in Brief | [FTIR\-Plastics](https://doi.org/10.1016/j.dib.2024.110612) | [Zenodo](https://zenodo.org/records/10736650) | 6,000条FTIR光谱、6类塑料、2种分辨率；塑料与微塑料分类。 |
| 2024.04 | Polymer Chemistry | [HDPE / MAS\-NMR](http://dx.doi.org/10.1039/d4py00010b) | [Dataset](https://datacat.liverpool.ac.uk/2623/) | HDPE的3种制样条件；固态MAS-NMR光谱、弛豫与晶体微观结构。 |
| 2021.11 | Analytical Chemistry | [μATR\-FTIR](https://doi.org/10.1021/acs.analchem.1c02549) | [DOI](https://doi.org/10.1021/acs.analchem.1c02549) | FLOPP含186条光谱、14类聚合物；FLOPP-e含195条光谱、15类聚合物；μATR-FTIR塑料识别。 |
| 2020.02 | Analytical Chemistry | [SLoPP](https://doi.org/10.1021/acs.analchem.9b03626) | [Website](https://www.plastiverse.org/tools/slopp-and-slopp-e-raman-library) | SLoPP含148条、SLoPP-E含113条拉曼光谱；塑料与环境老化微塑料识别。 |

<a id="category-09-ai-benchmarks"></a>

## AI 评估基准

人工智能模型能否准确完成聚合物科研相关任务？

| 日期 | Journal / Venue | 标题[链接] | 数据集地址 | Notes |
| --- | --- | --- | --- | --- |
| 2026.11 | Science and Technology of Advanced Materials: Methods | [polybd\-ee\-caef](https://doi.org/10.1080/27660400.2026.2745582) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/sl-633/polybd-ee-caef) | 15篇文档、2,784个句子、304个原子事件；文档级聚合物生物降解事件抽取。 |
| 2026.11 | Digital Discovery | [POINT²](https://doi.org/10.1039/D5DD00447K) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/tengfeiluo/POINT2) | 10项性质预测任务、199,160种聚合物计算筛选；标准化聚合物信息学基准。 |
| 2026.09 | arXiv | [PolyBench26](https://arxiv.org/abs/2609.27036) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/rlearsch/PolymerBenchmark2026) | 约25万条记录、8项性质、4类聚合物架构；聚合物性质预测基准。 |
| 2026.08 | Polymer Science \& Technology | [PolyBench](https://doi.org/10.1021/polymscitech.6c00094) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/wzfeng768/PolyBench) | 42,169条性质记录、14,717种重复单元、39项任务；聚合物性质预测基准。 |
| 2026.04 | CVPR2026 | [PolyReal](https://arxiv.org/abs/2604.02934) | [Website](https://polyreal-benchmark.github.io/) | 545组多模态问答、8个子领域；聚合物科研工作流程的AI评估。 |
| 2025.09 | NeurIPS 2025 AI4Mat Workshop | [PolUQBench](https://openreview.net/forum?id=IwK92SHcvQ) | 暂无 | 规模未注明；聚合物性质预测的不确定性量化与可靠性评估。 |
| 2025.06 | Chinese Journal of Polymer Science | [OpenPoly](https://doi.org/10.1007/s10118-025-3402-y) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/WangGroupFDU/Openpoly_benchmark) | 3,985条整理后的聚合物–性质记录、26项实验性质；聚合物性质预测基准。 |
| 2025.06 | NeurIPS 2025 Competition | [Open Polymer Challenge](https://arxiv.org/abs/2512.08896) | [Website](https://open-polymer-challenge.github.io/) | 约1万种聚合物、5项MD计算性质；聚合物性质预测竞赛。 |
| 2024.06 | NAACL\-HLT | [POLYIE](https://aclanthology.org/2024.naacl-long.131/) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/jerry3027/PolyIE) | 146篇标注全文文献、4类实体；聚合物文献信息抽取。 |
| 2023.04 | Computational Materials | [TransPolymer](https://www.nature.com/articles/s41524-023-01016-5) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/ChangwenXu98/TransPolymer) | 约100万种聚合物、500万条增强序列、10项下游性质；聚合物语言模型与性质预测。 |
