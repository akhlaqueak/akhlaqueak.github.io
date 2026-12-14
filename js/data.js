// All site content lives here. Edit this file to update the site.
window.SITE = {
  themes: [
    {
      title: "Dense subgraph mining",
      text: "Finding cohesive structure such as k-plexes, k-cores and dense directed subgraphs in very large graphs, and showing which pruning techniques actually matter.",
      tags: ["VLDB 2025", "ICDE 2023", "CIKM 2024"],
      caption: "Reorder the vertices and dense groups appear as solid blocks. The densest one, in blue, is the kind of structure a k-plex search finds.",
    },
    {
      title: "GPU graph algorithms",
      text: "Memory-efficient, subgraph-centric frameworks and depth-first subgraph matching that make subgraph finding fast on GPUs.",
      tags: ["ICDE 2024 ×2", "ICDE 2023"],
      caption: "On a GPU the matrix is split into tiles, and thousands of threads work on tiles in parallel. Highlighted tiles are being processed.",
    },
    {
      title: "Out-of-core spatial systems",
      text: "Parallel spatial joins on SSDs that outperform in-memory systems, using a hybrid BFS-DFS model with bounded memory.",
      tags: ["HPDC 2025 · Best Paper"],
      caption: "When data is too big for memory, only a band of pages is loaded from the SSD at a time. The highlighted band is what is in memory now.",
    },
    {
      title: "Geospatial AI",
      text: "Active learning for elevation-guided flood mapping on Earth imagery, and how elevation data helps geo-foundation models.",
      tags: ["IJCAI 2025", "SIGSpatial 2025 ×2"],
      caption: "Active learning asks for labels only where the model is least sure. Green marks show the few cells it chooses to query.",
    },
  ],

  pubs: [
    { y: 2025, t: "ALFA: Elevation-Guided 3D Flood Map Annotation on Earth Imagery by Consistency-Enhanced Active Learning", a: "S. Adhikari, D. Yan, N. Nimbale, A. Ahmad, J. Han, L. Yuan", v: ["SIGSpatial 2025"] },
    { y: 2025, t: "EvaMAE: How Helpful Are DEM Data in Enhancing Geo-Foundation Models for Earth Imagery?", a: "S. Adhikari, D. Yan, N. Nimbale, W. Liu, X. Yu, A. Ahmad, L. Yuan, J. Han, Z. Jiang", v: ["SIGSpatial 2025"] },
    { y: 2025, t: "Maximum k-Plex Finding: Choices of Pruning Techniques Matter!", a: "A. Ahmad, D. Yan, X. Chen, L. Yuan, Q. Zhang, S. Adhikari", v: ["VLDB Endowment 2025"] },
    { y: 2025, t: "Faster Annotation for Elevation-Guided Flood Extent Mapping by Consistency-Enhanced Active Learning", a: "S. Adhikari, D. Yan, T. Wang, L. Dyken, S. Kumar, L. Yuan, A. Ahmad, J. Han, Y. Zhou, S. Petruzza", v: ["IJCAI 2025"] },
    { y: 2025, t: "Out-of-Core Parallel Spatial Join Outperforming In-Memory Systems: A BFS-DFS Hybrid Approach", a: "L. Yuan, D. Yan, A. Ahmad, J. Han, S. Adhikari, Y. Zhou", v: ["HPDC 2025"], award: "Best Paper Award" },
    { y: 2025, t: "Systems for Scalable Graph Analytics and Machine Learning: Trends and Methods", a: "D. Yan, L. Yuan, A. Ahmad, S. Adhikari", v: ["VLDB 2025", "EDBT 2025", "SDM 2025"] },
    { y: 2024, t: "DirDense: A Tool for Mining Dense Subgraphs From a Big Directed Graph", a: "J. Khalil, A. Ahmad, D. Yan, L. Yuan, S. Adhikari, Y. Zhou, Z. Jiang", v: ["CIKM 2024"] },
    { y: 2024, t: "Systems for Scalable Graph Analytics and Machine Learning: Trends and Methods", a: "D. Yan, L. Yuan, A. Ahmad, S. Adhikari", v: ["CIKM 2024"] },
    { y: 2024, t: "Systems for Scalable Graph Analytics and Machine Learning: Trends and Methods", a: "D. Yan, L. Yuan, A. Ahmad, C. Zheng, H. Chen, J. Cheng", v: ["KDD 2024"] },
    { y: 2024, t: "G2-AIMD: A Memory-Efficient Subgraph-Centric Framework for Efficient Subgraph Finding on GPUs", a: "L. Yuan, A. Ahmad, D. Yan, J. Han, S. Adhikari, X. Yu, Y. Zhou", v: ["ICDE 2024"] },
    { y: 2024, t: "Faster Depth-First Subgraph Matching on GPUs", a: "L. Yuan, D. Yan, J. Han, A. Ahmad, Y. Zhou, Z. Jiang", v: ["ICDE 2024"] },
    { y: 2023, t: "Merging Engine Implementation for Intra-Frame Sharing in Multi-Tenant Virtual Passive Optical Networks", a: "A. Ahmad, A. Ahmed, A. Al-Dweik, S. T. Ali, A. Ahmad", v: ["JOCN 2023"] },
    { y: 2023, t: "Accelerating k-Core Decomposition by a GPU", a: "A. Ahmad, L. Yuan, D. Yan, G. Guo, J. Chen, C. Zhang", v: ["ICDE 2023"] },
    { y: 2023, t: "Joint Trajectory, Power Profile and Harvested Energy Management in Cooperative UAVs", a: "A. Ahmed, M. Naeem, A. Ahmad, S. Ahmed", v: ["SNAMS 2023"] },
    { y: 2021, t: "Merging Engine Implementation With Co-Existence of Independent Dynamic Bandwidth Allocation Algorithms in Virtual Passive Optical Networks", a: "G. Malik, A. Ahmad, A. Ahmad", v: ["ACP 2021"] },
    { y: 2019, t: "Evolution-Based Deployment Scheme for Green Internet of Things", a: "A. Hussain, F. A. Khan, A. Ahmad", v: ["WF-IoT 2019"] },
    { y: 2019, t: "Underground Soil Sensing Using Subsurface Radio Wave Propagation", a: "A. Salam, A. Ahmad", v: ["Technical Report 2019"] },
    { y: 2018, t: "Crumbling Walls Log Quorum System-Based Name Resolution Routing for CCN-Based IoT", a: "P. I. Shah, P. A. Shah, S. Yasmin, Z. Rehman, A. Ahmad, Y. Nam, S. Rho", v: ["J. Univers. Comput. Sci. 2018"] },
    { y: 2017, t: "Opposition-Based Initialization and a Modified Pattern for Inertia Weight in PSO", a: "M. U. Farooq, A. Ahmad, A. Hameed", v: ["INISTA 2017"] },
    { y: 2016, t: "A Simple, Fast and Near-Optimal Approximation Algorithm for Optimization of Unweighted Minimum Vertex Cover", a: "M. Fayaz, S. Arshad, U. Zaman, A. Ahmad", v: ["FIT 2016"] },
    { y: 2016, t: "Traffic Pattern-Based Adaptive Spectrum Handoff Strategy for Cognitive Radio Networks", a: "I. Hanif, M. Zeeshan, A. Ahmad", v: ["NGMAST 2016"] },
    { y: 2015, t: "3D Graphics Reconstruction, Compression and Animation", a: "A. Ahmad", v: ["PhD Dissertation, Politecnico di Torino"] },
    { y: 2013, t: "3D Graphics Compression and Rendering Framework", a: "A. Ahmad, U. Ijaz, G. Olmo, E. Quacchio, T. Anselmo, D. Alfonso", v: ["MIRAGE 2013"] },
  ],

  news: [
    { when: "Oct 2026", text: "Joined <b>The Ohio State University</b> as a Research Scientist." },
    { when: "Jul 2025", text: "Our out-of-core parallel spatial join paper won the <b>Best Paper Award at HPDC 2025</b>." },
    { when: "2025", text: "“Maximum k-Plex Finding: Choices of Pruning Techniques Matter!” published in <b>VLDB 2025</b>." },
  ],

  jobs: [
    { when: "Oct 2026 – Present", what: "Research Scientist", where: "The Ohio State University, Columbus, USA", now: true },
    { when: "2024 – 2026", what: "Assistant Scientist", where: "Indiana University Bloomington, USA" },
    { when: "2021 – 2024", what: "Assistant Professor", where: "TED University, Ankara, Turkey", note: "In charge of the Erasmus Program" },
    { when: "2018 – 2021", what: "Assistant Professor", where: "Habib University, Karachi, Pakistan", note: "Head of the Final Year Project Committee" },
    { when: "2014 – 2018", what: "Assistant Professor", where: "Iqra University, Islamabad, Pakistan", note: "Ph.D. Program Coordinator" },
    { when: "Mar – Aug 2014", what: "Researcher", where: "Politecnico di Torino, Italy" },
  ],

  edu: [
    { when: "2014", what: "Ph.D., Electronics and Communication Engineering", where: "Politecnico di Torino, Italy", note: "Thesis: 3D Graphics Reconstruction, Compression and Animation" },
    { when: "2010", what: "M.S., Telecommunication Engineering", where: "Politecnico di Torino, Italy", note: "Thesis: Scalable Video Coding over SEACast" },
    { when: "2008", what: "M.Sc., Electronics", where: "Quaid-i-Azam University, Pakistan" },
    { when: "2005", what: "B.S., Computer Science", where: "Bahauddin Zakariya University, Pakistan" },
  ],
};
