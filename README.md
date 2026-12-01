<!-- Generated from data/categories/. README and website are built together. -->
# Awesome-PolymerAI-Dataset

**English** | [简体中文](README.zh-CN.md)

A curated collection of datasets for organic polymer materials and PolymerAI, covering polymer structures, synthesis and processing, experimental characterization, physical and chemical properties, computational simulations, and AI evaluation benchmarks. URL: https://125jx.github.io/Awesome-PolymerAI-Dataset/

**Contribute by editing only the Markdown files in `data/categories/`.** After a PR is merged, GitHub Actions regenerates the README and website, verifies that their content matches, and deploys the site to GitHub Pages. Entries within each category are sorted by `YYYY.MM`, newest first. See [contribution.md](contribution.md) for contribution formats and examples.

- [Contribution guide](contribution.md)
- [Offline website](polymer-atlas.html) · [Deployment entry point](dist/index.html)
- [Maintenance and GitHub Pages setup](.github/MAINTENANCE.md)

**9** categories · **78** resource entries (not a deduplicated dataset count).

## Contents

- [General Polymer Property Databases](#category-01-properties)
- [Virtual Polymer Structure Libraries](#category-02-virtual-structures)
- [Computational Simulation and 3D Structure Databases](#category-03-simulation-3d)
- [Solubility and Phase Behavior Databases](#category-04-solubility-phases)
- [Functional Polymer Property Databases](#category-05-functional-materials)
- [Synthesis and Processing Databases](#category-06-synthesis-processing)
- [Sustainable and Biodegradable Polymer Databases](#category-07-sustainability)
- [Experimental Characterization Databases](#category-08-characterization)
- [AI Evaluation Benchmarks](#category-09-ai-benchmarks)

<a id="category-01-properties"></a>

## General Polymer Property Databases

What physical, chemical, and functional properties does a given polymer have?

| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2026.06 | Digital Discovery | [ADEPT\-PolyGraphMT](https://doi.org/10.1039/d6dd00206d) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/sobinalosious/PolyGraphMT) | Approximately 61,730 records across 28 properties; multi-fidelity polymer property prediction. |
| 2025.11 | arXiv | [PolyOmics](https://arxiv.org/abs/2511.11626) | [![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/datasets/yhayashi1986/PolyOmics) | 100,000+ polymers, 20 system classes, and 62 computed properties; MD-based polymer property data. |
| 2025.10 | Computational Materials | [PolyMetriX](https://www.nature.com/articles/s41524-025-01823-y) | [Website](https://lamalab-org.github.io/PolyMetriX/datasets/)<br>[Zenodo](https://zenodo.org/records/14980914) | 8,992 source records, yielding 7,367 unique PSMILES–Tg pairs; polymer glass transition temperatures. |
| 2025.02 | Chemical Science | [OMG\_PhysicalProperties](https://doi.org/10.1039/d4sc08617a) | [Zenodo](https://zenodo.org/records/13863778) | Approximately 12 million repeating units and 25 computed properties; monomer-level polymer chemical and physical properties. |
| 2024.12 | Computations Materials | [MaterialsBERT](https://www.nature.com/articles/s43246-024-00708-9) | [![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/pranav-s/MaterialsBERT) | Over one million records for 106,000+ polymers and 24 properties; literature-derived polymer property data. |
| 2024.11 | Angew\. Chem\. Int\. Ed\. | [PolyAGM](https://doi.org/10.1002/anie.202411097) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/davidkmarzagao/polyAGM) | 91 bio-based ABA triblock copolymers; thermal and mechanical properties of thermoplastic elastomers. |
| 2024.08 | \- | [polyVERSE](https://zenodo.org/records/13352644) | [Zenodo](https://zenodo.org/records/13352644) | Size varies by subdataset; virtual structures and experimental, simulated, and predicted polymer properties. |
| 2024.07 | Sci\. technol\. adv\. material, Meth\. | [PoLyInfo](https://doi.org/10.1080/27660400.2024.2354649) | [Website](https://polymer.nims.go.jp/en/) | Over 500,000 records; polymer structures, processing, and physical properties. |
| 2023.10 | Macromolecules | [PolyID](https://doi.org/10.1021/acs.macromol.3c00994) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/NatLabRockies/polyID) | 1,791 experimental polymers and approximately 1.4 million candidates; eight polymer properties and sustainable materials design. |
| 2018.11 | APL Materials | [NanoMine schema](https://doi.org/10.1063/1.5046839) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/Duke-MatSci/nanomine-schema) | Size not specified; standardized composition, processing, microstructure, and property data for polymer nanocomposites. |
| 2018.07 | J\. Phys\. Chem\. C | [Polymer Genome](https://doi.org/10.1021/acs.jpcc.8b02913) | [Website](https://www.polymergenome.org/) | Size not specified; polymer property prediction and materials screening. |
| 2011.09 | IEEE EIDWT | [PolyInfo](https://ieeexplore.ieee.org/document/6076416) | [Website](https://polymer.nims.go.jp/) | Approximately 100 property types; experimental thermal, electrical, mechanical, and optical polymer data. |

<a id="category-02-virtual-structures"></a>

## Virtual Polymer Structure Libraries

Which new polymer structures can be constructed in principle?

| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2026.05 | preprints | [Exploring the Reaction\-Guided](https://www.preprints.org/manuscript/202605.0977) | [Zenodo](https://zenodo.org/records/21878520) | Over 289 million generated repeating units, with an approximately 10-million-structure public subset; reaction-guided polymer generation. |
| 2025.06 | npj computational materials | [An informatics framework for the design](https://www.nature.com/articles/s41524-025-01683-6) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/Ramprasad-Group/polyVERSE) | Over seven million hypothetical polymers across nine classes; synthesizable and recyclable polymer design. |
| 2024.10 | Digital Discovery | [PolyUniverse](https://doi.org/10.1039/d4dd00196f) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/ytl0410/PolyUniverse) | Nine polymer classes: eight with over one million structures each and 10,000 PBI structures; virtual polymer design. |
| 2023.09 | JCIM | [SMiPoly](https://doi.org/10.1021/acs.jcim.3c00329) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/PEJpOhno/SMiPoly) | 169,347 virtual structures across seven polymer classes; rule-based polymer structure generation. |
| 2023.08 | ACS Polymers Au | [Open Macromolecular Genome \(OMG\)](https://doi.org/10.1021/acspolymersau.3c00003) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/TheJacksonLab/OpenMacromolecularGenome) | Nearly 12 million repeating units from 77,281 monomers; synthetically accessible polymer structures and reaction pathways. |
| 2023.07 | Nature Communication | [polyBert](https://www.nature.com/articles/s41467-023-39868-6) / PolyOne Data | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/menghaoyoung/polyBERT)<br>[Zenodo](https://zenodo.org/records/7766806) | 100 million hypothetical polymer structures with 29 predicted properties; polymer representations and structure–property modeling. |
| 2020.10 | JCIM | [PI1M v1/v2](https://acs.figshare.com/articles/journal_contribution/PI1M_A_Benchmark_Database_for_Polymer_Informatics/13067572?file=25002061) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/RUIMINMA1996/PI1M) | Over one million virtual polymer structures; p-SMILES-based polymer chemical space. |

<a id="category-03-simulation-3d"></a>

## Computational Simulation and 3D Structure Databases

How do polymers arrange, move, and interact at atomic and molecular scales to produce macroscopic properties?

| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2026.11 | NC | [SimPoly](https://doi.org/10.1038/s41467-026-78736-x) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/microsoft/simpoly) | 130-polymer experimental benchmark with associated quantum calculations; polymer interatomic potentials and physical properties. |
| 2026.08 | Scientific Data | [Polymer MD](https://www.nature.com/articles/s41597-026-08045-x) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/apaudelx/PolyMD) | 1,095 records from 198 papers across six properties; literature-derived polymer MD property data. |
| 2026.04 | arXiv | [OPoly26](https://arxiv.org/abs/2512.23117) | [![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/facebook/OMol25) | Over 6.57 million structures and 1.2 billion atoms; DFT energies and forces for polymer interatomic potentials. |
| 2025.10 | Soft Matter | [Effect of shear flow and precursor](https://doi.org/10.1039/d5sm00729a) | [Zenodo](https://zenodo.org/records/17203738) | 10,800 MD simulations and 216,000 snapshots; shear-dependent single-chain nanoparticle morphology. |
| 2025.09 | Chemistry of Materials | [polyChainStructures](https://doi.org/10.1021/acs.chemmater.5c01644) | [Website](https://khazana.gatech.edu/dataset/) | 3,855 DFT-optimized periodic polymer chains, up to 208 atoms each; atomic structures and band gaps. |
| 2025.05 | Macromolecules | [ToPoRg\-18k](https://pubs.acs.org/mamobx/article-abstract/58/10/4971/3748053/Physics-Guided-Neural-Networks-for-Transferable?redirectedFrom=fulltext) | [Zenodo](https://zenodo.org/records/13619701) | 18,450 polymer structures; topology-dependent conformations and radius-of-gyration distributions. |
| 2025.04 | ICML2025 | [PolyConf](https://arxiv.org/abs/2504.08859) | [![Hugging Face](https://img.shields.io/badge/Hugging_Face-FFD21E?logo=huggingface&logoColor=black)](https://huggingface.co/datasets/liuganghuggingface/polyconf) | Over 50,000 conformations, averaging approximately 2,000 atoms each; 3D polymer structure generation. |
| 2024.06 | computational materials | [ToPoRg\-1342](https://www.nature.com/articles/s41524-024-01328-0) | [Zenodo](https://zenodo.org/records/10672434) | 1,342 polymer chains across six topologies; coarse-grained conformations and radii of gyration. |
| 2023.11 | APL Machine Learning | [A cloud platform for sharing ](https://doi.org/10.1063/5.0160937) | [Website](https://data.matr.io/htp/) | 5,962 polymer–lithium salt systems; MD trajectories and ion transport properties of polymer electrolytes. |
| 2023.06 | ACS Polymers Au | [Sequence Patterning, Morphology](https://doi.org/10.1021/acspolymersau.3c00007) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/webbtheosim/scnp_public) | 7,680 single-chain nanoparticles; polymer sequence, topology, and morphology from coarse-grained simulations. |
| 2022.11 | computational materials | [RadonPy](https://www.nature.com/articles/s41524-022-00906-4) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/RadonPy/RadonPy) | 1,138 homopolymers and 15 computed properties in the 2022 study; automated polymer molecular dynamics. |
| 2016.04 | Scientific Data | [A polymer dataset for accelerated](https://www.nature.com/articles/sdata201612) | [Website](https://khazana.gatech.edu/dataset/) | 1,073 polymers and related materials, with 4,292 DFT calculations; crystal structures, dielectric properties, and band gaps. |

<a id="category-04-solubility-phases"></a>

## Solubility and Phase Behavior Databases

Are polymers compatible with solvents or other polymers, and which phase structures do they form?

| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2025.01 | Digital Discovery | [PolySol](https://doi.org/10.1039/d4dd00290c) | [Zenodo](https://zenodo.org/records/14376749) | 1,818 homopolymer–solvent and 270 copolymer–solvent combinations; polymer solubility classification. |
| 2025.01 | Polymer Science | [Diblock SAXS phase\-identification data](https://onlinelibrary.wiley.com/doi/full/10.1002/pol.20241063) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/UncertaintyQuantification/automated_polymer_phase_identification) | 364 SAXS curves across four polymer classes and six nanophases; diblock copolymer phase identification. |
| 2024.12 | The Journal of Physical Chemistry B | [Polymer\-Solubility\-Data\_Crystal](https://doi.org/10.1021/acs.jpcb.4c06500) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/mona2442/Polymer-Solubility-Data_Crystal16) | 30 polymers and 45 solvents; experimental solubility, turbidity, and solution-processing data. |
| 2024.08 | JCIM | [BCDB](https://doi.org/10.1021/acs.jcim.4c00242) | [Website](https://acdc.alcf.anl.gov/mdf/detail/bcdb_v1.3/) | Over 5,400 experimental records, plus SCFT phase diagrams; block copolymer self-assembly and phase behavior. |
| 2023.07 | Macromolecules / Figshare | [MTL\_ChiParameter](https://doi.org/10.1021/acs.macromol.2c02600) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/yoshida-lab/MTL_ChiParameter) | 9,575 computed polymer–solvent pairs, plus experimental data; Flory–Huggins interaction parameters and solubility. |
| 2022.03 | Macromolecules | [Predicting Phase Behavior of Linear](https://doi.org/10.1021/acs.macromol.2c00245) | [DOI](https://doi.org/10.1021/acs.macromol.2c00245)<br>[Website](https://pppdb.uchicago.edu/) | 6,524 cloud-point observations for 97 polymer–solvent pairs; binary polymer solution phase behavior. |
| 2016.05 | Procedia Computer Science | [PPPDB](https://doi.org/10.1016/j.procs.2016.05.338) | [Website](https://pppdb.uchicago.edu/) | Early χDB: 388 interaction parameters for 120 polymers and 30 solvents; polymer solution thermodynamics. Other subdatabases differ in size. |

<a id="category-05-functional-materials"></a>

## Functional Polymer Property Databases

Can polymers meet the performance requirements of batteries, photovoltaics, membrane separation, and other applications?

| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2026.09 | Membrane Science | [polymer membrane](https://www.sciencedirect.com/science/article/pii/S0376738826010653) | [Website](https://researchportal.bath.ac.uk/en/datasets/dataset-for-from-ftir-spectra-to-gas-permeability-machine-learnin/) | Repository version: 860 spectra from 204 membranes; ATR-FTIR characterization and gas permeability of polymer membranes. |
| 2024.08 | Computational materials | [Gas permeability](https://www.nature.com/articles/s41524-024-01373-9) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/Ramprasad-Group/polyVERSE/tree/main/Other/Gas_permeability_solubility_diffusivity) | 820 polymers and 5,007 experimental records for six gases; polymer gas permeability, diffusivity, and solubility. |
| 2022.08 | Chemical Science | [VIPEA](https://doi.org/10.1039/d2sc02839e) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/coleygroup/polymer-chemprop-data) | 42,966 hypothetical copolymers; computed electron affinities and ionization potentials across chain architectures. |
| 2022.07 | Science Advancs | [PolymerGasMembraneML](https://www.science.org/doi/10.1126/sciadv.abn9545?referrer=https%3A%2F%2Fwww.google.com.hk%2F) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/jsunn-y/PolymerGasMembraneML) | 778 experimental records for 353 polymers and nearly 10 million screening candidates; gas-separation membrane permeability. |
| 2022.01 | Journal of Membrane Science | [Open Membrane Database](https://doi.org/10.1016/j.memsci.2021.119927) | [Website](https://www.openmembranedatabase.org/) | Size varies by subdatabase; reverse-osmosis and solvent-resistant nanofiltration membrane properties. |
| 2021.06 | Chemistry of Materials | [PolymerElectrolyte](https://doi.org/10.1021/acs.chemmater.0c04767) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/nschauser/PolymerElectrolyte) | 5,225 conductivity measurements for 78 polymers and 655 compositions; dry solid polymer electrolytes. |
| 2020.01 | JACS | [PE\-I conductivity data](https://doi.org/10.1021/jacs.9b11442) | [Website](https://www.appchem.waseda.ac.jp/~polymer/PolymerDatabase/) | Approximately 10,000 records covering 2,000+ polymer and composite systems; lithium-ion conductivity in solid polymer electrolytes. |
| 2019.04 | Chemical Science | [Mapping binary copolymer property](https://doi.org/10.1039/C8SC05710A) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/ZwijnenburgGroup/2019-polymer-neural-network) | Approximately 350,000 copolymer candidates from 586 monomers; electronic properties and optical band gaps. |
| 2018.05 | JPCL | [Conjugated\-polymer OPV data](https://doi.org/10.1021/acs.jpclett.8b00635) | [Supplement](https://pubs.acs.org/jpclcd/article-supplement/1471206/txt/jz8b00635_si_002/) | Approximately 1,000 experimental records; conjugated-polymer structures and organic photovoltaic performance. |
| 2016.09 | Scientific Data | [The Harvard organic photovoltaic dataset](https://doi.org/10.1038/sdata.2016.86) | [Figshare](https://figshare.com/articles/HOPV15_Dataset/1610063/4) | 350 donor materials, including small molecules and a polymer subset; organic photovoltaic performance and electronic properties. |

<a id="category-06-synthesis-processing"></a>

## Synthesis and Processing Databases

Which feedstocks, reaction conditions, and processing parameters produce the desired materials and microstructures?

| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2026.01 | Scientifc Data | [Cogni\-e\-SpinDB 1\.0](https://www.nature.com/articles/s41597-025-06520-5) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/taltechloc/Cogni-e-SpinDB) | 809 experiments covering 12 materials and 57 sources; electrospinning parameters and fiber morphology. |
| 2026.01 | Faraday Discussions | [TROPIC](https://doi.org/10.1039/d5fd00098j) | [Website](https://polytropic.org/) | Size not specified; ring-opening polymerization thermodynamics of polar cyclic monomers. |
| 2025.08 | Applied Engineering Materials | [Multi\-objective Bayesian Optimization](https://doi.org/10.1021/acsaenm.5c00309) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/MI-Lab-NAIST/Multi-objective_Bayesian_optimization_for_experimental_design_in_copolymerization) | Size not specified; styrene–MMA copolymerization experiments for multi-objective Bayesian optimization. |
| 2025.01 | Digital Discovery | [CopDDB](https://doi.org/10.1039/d4dd00266k) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/hatanaka-lab/CopDDB) | 2,500 radical–monomer combinations from 50 monomers, with 24 descriptors; free-radical copolymerization. |
| 2024.06 | Computational Materials | [Predicting polymerization reactions](https://www.nature.com/articles/s41524-024-01304-8) | [Materials Cloud](https://archive.materialscloud.org/record/2024.40) | 795 curated cases, expanded to 3,932 HTA and 2,965 M2P records; polymerization and retrosynthesis prediction. |
| 2024.03 | Polymer Chemistry | [CoPolDB](https://doi.org/10.1039/d3py01372c) | [Website](https://copoldb.jp/help/) | 864 monomers, 1,954 copolymer pairs, and 2,991 records; copolymerization reactivity ratios. |
| 2023.12 | \- | [FEAD](https://zenodo.org/records/13938532) | [Zenodo](https://zenodo.org/records/13938532) | 745 records; PVDF electrospinning conditions and fiber properties. |
| 2023.05 | JCIM | [PISA\_ML](https://doi.org/10.1021/acs.jcim.3c00460) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/marioboley/PISA_ML) | 592 experiments from 52 papers; RAFT polymerization-induced self-assembly and morphology. |
| 2021.07 | Polymer Chemistry<br> | [A machine\-readable online database](https://doi.org/10.1039/D1PY00544H) | [Website](http://sql.polymatter.net/) | Size not specified; IUPAC-curated free-radical polymerization rate coefficients and kinetic parameters. |

<a id="category-07-sustainability"></a>

## Sustainable and Biodegradable Polymer Databases

Are the materials biodegradable, recyclable, or associated with lower environmental risks?

| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2025.11 | Chemical Science | [Explainable random forest predictions](https://doi.org/10.1039/d5sc05380c) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/maddyparker01/MLPolyesterBiodegradability) | 48 polyesters; experimental enzymatic biodegradation and biodegradability prediction. |
| 2024.12 | Advanced Science | [VitrimerVAE](https://doi.org/10.1002/advs.202411385) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/vashisth-lab/VitrimerVAE) | One million candidate vitrimer structures, with Tg data for 8,424 materials; recyclable crosslinked polymers. |
| 2024.10 | Environmental Science \& Technology Letters | [LitChemPlast](https://doi.org/10.1021/acs.estlett.4c00355) | [Zenodo](https://zenodo.org/records/13271346) | 65,000+ records, 47,000+ plastic samples, and 3,600+ substances; chemical composition and environmental risks of plastics. |
| 2023.03 | PNAS | [High\-throughput experimentati](https://doi.org/10.1073/pnas.2220021120) | [Website](https://www.pnas.org/doi/10.1073/pnas.2220021120#data-availability) | 94 monomers and 642 polyesters and polycarbonates; experimental polymer biodegradability and degradation rates. |

<a id="category-08-characterization"></a>

## Experimental Characterization Databases

Can spectra, images, and other experimental signals identify polymer types or microstructures?

| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2026.03 | Scientific Data | [RaSPI / RaMPI](https://www.nature.com/articles/s41597-026-07103-8) | [Borealis](https://borealisdata.ca/dataset.xhtml?persistentId=doi:10.5683/SP3/8UQQQN) | RaSPI: 402 Raman spectra/275 samples/14 plastic classes; RaMPI: 34 maps/33,119 spectra. Plastic and microplastic identification. |
| 2025.06 | Scientific Data | [Enabling data\-driven design of](https://www.nature.com/articles/s41597-025-05379-w) | [Zenodo](https://zenodo.org/records/13927939) | 1,747 SEM images across three polymer systems and 180 preparation conditions; block copolymer self-assembly. |
| 2024.12 | Digital Discovery | [Polymer\-blend AFM images](https://doi.org/10.1039/d4dd00215f) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/arthijayaraman-lab/Automated-Atomic-Force-Microscopy-Image-Analysis) | 144 AFM images across 16 molecular-weight combinations; block copolymer thin-film morphology and phase separation. |
| 2024.08 | Data in Brief | [FTIR\-Plastics](https://doi.org/10.1016/j.dib.2024.110612) | [Zenodo](https://zenodo.org/records/10736650) | 6,000 FTIR spectra across six plastic types and two resolutions; plastic and microplastic classification. |
| 2024.04 | Polymer Chemistry | [HDPE / MAS\-NMR](http://dx.doi.org/10.1039/d4py00010b) | [Dataset](https://datacat.liverpool.ac.uk/2623/) | HDPE under three sample-preparation conditions; solid-state MAS-NMR spectra, relaxation, and crystalline microstructure. |
| 2021.11 | Analytical Chemistry | [μATR\-FTIR](https://doi.org/10.1021/acs.analchem.1c02549) | [DOI](https://doi.org/10.1021/acs.analchem.1c02549) | FLOPP: 186 spectra/14 polymer classes; FLOPP-e: 195 spectra/15 classes. μATR-FTIR plastic identification. |
| 2020.02 | Analytical Chemistry | [SLoPP](https://doi.org/10.1021/acs.analchem.9b03626) | [Website](https://www.plastiverse.org/tools/slopp-and-slopp-e-raman-library) | 148 SLoPP and 113 SLoPP-E Raman spectra; plastic and environmentally aged microplastic identification. |

<a id="category-09-ai-benchmarks"></a>

## AI Evaluation Benchmarks

How accurately can AI models perform polymer research tasks?

| Date | Journal / Venue | Title [link] | Dataset | Notes |
| --- | --- | --- | --- | --- |
| 2026.11 | Science and Technology of Advanced Materials: Methods | [polybd\-ee\-caef](https://doi.org/10.1080/27660400.2026.2745582) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/sl-633/polybd-ee-caef) | 15 documents, 2,784 sentences, and 304 atomic events; document-level polymer biodegradation event extraction. |
| 2026.11 | Digital Discovery | [POINT²](https://doi.org/10.1039/D5DD00447K) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/tengfeiluo/POINT2) | 10 property prediction tasks and computational screening of 199,160 polymers; standardized polymer informatics benchmarks. |
| 2026.09 | arXiv | [PolyBench26](https://arxiv.org/abs/2609.27036) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/rlearsch/PolymerBenchmark2026) | Approximately 250,000 records across eight properties and four polymer architectures; polymer property prediction benchmarks. |
| 2026.08 | Polymer Science \& Technology | [PolyBench](https://doi.org/10.1021/polymscitech.6c00094) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/wzfeng768/PolyBench) | 42,169 property records, 14,717 repeating units, and 39 tasks; polymer property prediction benchmarks. |
| 2026.04 | CVPR2026 | [PolyReal](https://arxiv.org/abs/2604.02934) | [Website](https://polyreal-benchmark.github.io/) | 545 multimodal question–answer pairs across eight subfields; AI evaluation for polymer research workflows. |
| 2025.09 | NeurIPS 2025 AI4Mat Workshop | [PolUQBench](https://openreview.net/forum?id=IwK92SHcvQ) | Not available | Size not specified; uncertainty quantification and reliability in polymer property prediction. |
| 2025.06 | Chinese Journal of Polymer Science | [OpenPoly](https://doi.org/10.1007/s10118-025-3402-y) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/WangGroupFDU/Openpoly_benchmark) | 3,985 curated polymer–property records across 26 experimental properties; polymer property prediction benchmarks. |
| 2025.06 | NeurIPS 2025 Competition | [Open Polymer Challenge](https://arxiv.org/abs/2512.08896) | [Website](https://open-polymer-challenge.github.io/) | Approximately 10,000 polymers and five MD-derived properties; polymer property prediction competition. |
| 2024.06 | NAACL\-HLT | [POLYIE](https://aclanthology.org/2024.naacl-long.131/) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/jerry3027/PolyIE) | 146 annotated full-text papers with four entity types; polymer literature information extraction. |
| 2023.04 | Computational Materials | [TransPolymer](https://www.nature.com/articles/s41524-023-01016-5) | [![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/ChangwenXu98/TransPolymer) | Approximately one million polymers, five million augmented sequences, and 10 downstream properties; polymer language modeling and property prediction. |
