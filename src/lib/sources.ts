export type Source = {
  label: string;
  detail: string;
  url: string;
};

/**
 * Primary scientific anchors used across the site.
 * Every claim that depends on literature should point back to one of these.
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
];
