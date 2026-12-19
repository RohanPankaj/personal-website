---
# Research page. The first entry gets the highlighted (pink) card.
# tags: plain labels. links: label + url, shown as red pills.

title: From atoms and detectors to a future in trapped ions.
intro: >-
  My research has circled one question from several directions: how do we
  measure and control quantum systems precisely enough to make them useful? The
  thread runs from condensed-matter devices to particle detectors, and now to
  trapped-ion quantum computing.

entries:
  - when: July 2026 – present
    where: ETH Zürich · TIQI Group
    title: Polarization Control for Trapped Ions
    text: >-
      In Prof. Jonathan Home's Trapped Ion Quantum Information group, I created
      an automated system to individually optimize laser polarization onto 10
      addressed calcium ions. That meant designing a 32-channel current
      amplifier to drive electronic polarization control, simulating it in
      LTspice, bench-testing it under varying loads, and laying out the PCB. I've
      also developed calibration software for low-finesse optical cavities and
      simulated the electric fields of a segmented Paul trap in COMSOL.
    tags: [Trapped ions, Electronics, Polarization control]

  - when: Sept 2024 – May 2026 · Honors thesis
    where: Brown · Atomic Scale Quantum Materials Lab
    title: Probabilistic Polarization in Ferroelectric PZT Thin Films
    text: >-
      In Prof. Lucas Caretta's lab, I led an independent project on stochastic
      polarization switching in thin-film SRO/PZT/YBCO ferroelectric capacitors,
      aimed at true random number generation. I characterized devices with
      low-noise charge transport measurements, PFM/AFM and XRD to guide the
      fabrication recipe. The work became my honors thesis. I also co-developed
      PIEC, an open-source Python package for modular lab automation that about
      four research groups now use.
    links:
      - label: Thesis (PDF)
        url: /docs/thesis.pdf
      - label: PIEC on GitHub
        url: https://github.com/TransluSci/piec
    tags: [Ferroelectrics, PZT thin films]

  - when: Summer 2024
    where: CERN · Brown CMS Group
    title: Anomaly Detection in LHC Detector Data
    text: >-
      With Prof. Greg Landsberg's group, I built unsupervised autoencoder and
      variational autoencoder models to search for physics beyond the Standard
      Model.
    tags: [Particle physics, Unsupervised ML]

  - when: May 2023 – Feb 2024
    where: Oregon State · CEMeNT
    title: MC/DC — Monte-Carlo Neutron Transport
    text: >-
      I developed a tool to visualize moving 3D geometries in MC/DC, a
      GPU-accelerated Monte Carlo neutron transport code for exascale computing,
      and presented it to program managers from the Department of Energy. I'm a
      co-author on the MC/DC paper in the Journal of Open Source Software.
    links:
      - label: JOSS paper
        url: https://doi.org/10.21105/joss.06415
    tags: [Numerical methods, Open source]
---
