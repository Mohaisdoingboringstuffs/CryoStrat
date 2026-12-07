export type Source = {
  label: string;
  detail: string;
  url: string;
  /** Locally hosted PDF, when the paper's licence allows redistribution. */
  pdf?: string;
};

/**
 * Primary scientific anchors used across the site.
 * Every claim that depends on literature should point back to one of these.
 *
 * `pdf` paths live under public/papers and are served from this site so the
 * papers stay readable even if the publisher link changes.
 */
export const SOURCES: Source[] = [
  {
    label: "CSIC 2024",
    detail: "Díaz-Lobo et al., ACS Appl. Opt. Mater. 2, 980-990",
    url: "https://doi.org/10.1021/acsaom.3c00216",
  },
  {
    label: "DLR 2022",
    detail: "Beneitez Ortega, thermal management of stratospheric HALE avionics",
    url: "https://elib.dlr.de/187412/",
  },
  {
    label: "Beihang 2023",
    detail: "Fu et al., Adv. Space Res. 72, 541 · flight-tested cooling film",
    url: "https://doi.org/10.1016/j.asr.2023.03.004",
  },
  {
    label: "Nanoscale 2021",
    detail: "Ruiz-Clavijo, Caballero-Calero, Martín-González · anodic alumina templates, fabrication to applications",
    url: "https://doi.org/10.1039/d0nr07582e",
    pdf: "/papers/ruiz-clavijo-2021-anodic-alumina-templates.pdf",
  },
  {
    label: "Adv. Opt. Mater. 2025",
    detail: "Díaz-Lobo, Martín-González, Manzano · all-day radiative cooling with 3D anodic alumina on aluminium",
    url: "https://doi.org/10.1002/adom.202403158",
    pdf: "/papers/diaz-lobo-2025-all-day-radiative-cooling.pdf",
  },
  {
    label: "ACS Appl. Eng. Mater. 2024",
    detail: "Díaz-Lobo et al. · metallic coatings boost the cooling power of nanoporous alumina",
    url: "https://doi.org/10.1021/acsaenm.4c00245",
    pdf: "/papers/diaz-lobo-2024-metallic-coatings.pdf",
  },
  {
    label: "J. Phys. Chem. C 2022",
    detail: "Heinschke, Schneider · the nature of self-organization of porosity during aluminum anodization",
    url: "https://doi.org/10.1021/acs.jpcc.1c08775",
    pdf: "/papers/heinschke-2022-self-organization-porosity.pdf",
  },
  {
    label: "Nanomaterials 2021",
    detail: "Pashchanka · conceptual progress in self-organization on anodized aluminum surfaces",
    url: "https://doi.org/10.3390/nano11092271",
    pdf: "/papers/pashchanka-2021-self-organization-review.pdf",
  },
];
