type ServiceRate = {
  title: string;
  price: number;
  unit?: string;
  description: string;
};

export const serviceRates: ServiceRate[] = [
  {
    title: "Diagnose en foutanalyse",
    price: 34.99,
    description: "Controle van pc, laptop of netwerkprobleem met duidelijk hersteladvies.",
  },
  {
    title: "Windows-installatie en basisconfiguratie",
    price: 59.99,
    description: "Schone installatie, drivers, updates en basisbeveiliging.",
  },
  {
    title: "Data-overzet en back-uphulp",
    price: 69.99,
    description: "Overzetten van documenten, foto's en basisinstellingen naar een nieuw toestel.",
  },
  {
    title: "Pc-assemblage en stresstest",
    price: 119.99,
    description: "Montage, kabelmanagement, BIOS-update en stabiliteitstest.",
  },
  {
    title: "Netwerkinterventie op locatie",
    price: 49.99,
    unit: "/ uur",
    description: "Voor wifi-problemen, routerinstallaties en kleine en/of grote netwerkverbeteringen.",
  },
  {
    title: "Computeronderhoud",
    price: 49.99,
    description: "Stofreiniging, updates, gezondheidscheck en prestatiecontrole.",
  },
];
