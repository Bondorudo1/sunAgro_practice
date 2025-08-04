import { RegionData } from "./geography";

export const regionsData: RegionData[] = [
  {
    id: "voronezh",
    name: "Воронежская область",
    nameEn: "Voronezh Region",
    position: { x: 650, y: 280 },
    tabPosition: { left: "17.5%", top: "34%" },
    companies: [
      {
        type: "company",
        icon: "grain",
        name: "ООО «Сан Агро»",
        address: "г. Воронеж, ул. Карла Маркса 72а",
        details:
          "Воронежская область Лискинский район, с. Средний Икорец, ул. Ленинская 226",
      },
    ],
  },
  {
    id: "belgorod",
    name: "Белгородская область",
    nameEn: "Belgorod Region",
    position: { x: 620, y: 250 },
    tabPosition: { left: "23%", top: "48%" },
    companies: [
      {
        type: "company",
        icon: "grain",
        name: "ООО «Сан Агро»",
        address: "г. Белгород, центральный район",
      },
      {
        type: "terminal",
        icon: "factory",
        name: "Белгородский терминал",
        address: "Белгородская область",
      },
    ],
  },
  {
    id: "tambov",
    name: "Тамбовская область",
    nameEn: "Tambov Region",
    position: { x: 580, y: 270 },
    tabPosition: { left: "2.5%", top: "54.2%" },
    companies: [
      {
        type: "company",
        icon: "grain",
        name: "ООО «Сан Агро»",
        address: "г. Тамбов",
      },
    ],
  },
  {
    id: "krasnodar",
    name: "Краснонадрская область",
    nameEn: "Krasnodar Region",
    position: { x: 600, y: 240 },
    tabPosition: { left: "0%", top: "64.5%" },
    companies: [
      {
        type: "company",
        icon: "grain",
        name: "ООО «Сан Агро»",
        address: "г. Курск",
      },
    ],
  },
  {
    id: "lipetsk",
    name: "Липецкая область",
    nameEn: "Lipetsk Region",
    position: { x: 620, y: 265 },
    tabPosition: { left: "33%", top: " 54.3715%" },
    companies: [
      {
        type: "company",
        icon: "grain",
        name: "ООО «Сан Агро»",
        address: "г. Липецк",
      },
    ],
  },
];
