import { RegionData } from '../types/geography';

export const regionsData: RegionData[] = [
  {
    id: 'voronezh',
    name: 'Воронежская область',
    nameEn: 'Voronezh Region',
    position: { x: 650, y: 280 },
    companies: [
      {
        type: 'company',
        icon: 'grain',
        name: 'ООО «Сан Агро»',
        address: 'г. Воронеж, ул. Карла Маркса 72а',
        details: 'Воронежская область Лискинский район, с. Средний Икорец, ул. Ленинская 226'
      },
      {
        type: 'terminal',
        icon: 'factory',
        name: 'Икорецкий зерновой терминал',
        address: 'Воронежская область Лискинский район, с. Средний Икорец, ул. Ленинская 226'
      },
      {
        type: 'company',
        icon: 'grain',
        name: 'Торговая точка Rum Baba',
        address: 'г. Воронеж, Пушкинская 8',
        details: '(центральный рынок, 1 этаж, зона деликатесов)'
      },
      {
        type: 'company',
        icon: 'grain',
        name: 'Торговая точка Rum Baba',
        address: 'г. Воронеж, Московский проспект 90Г',
        details: '(рынок «Воронежский»)'
      },
      {
        type: 'company',
        icon: 'grain',
        name: 'Торговая точка Rum Baba',
        address: 'г. Воронеж, ул Димитрова 6а А',
        details: '(рынок «Придача»)'
      },
      {
        type: 'company',
        icon: 'grain',
        name: 'Торговая точка Rum Baba',
        address: 'г. Воронеж, Московский проспект 90Г',
        details: '(рынок «Воронежский»)'
      }
    ]
  },
  {
    id: 'belgorod',
    name: 'Белгородская область',
    nameEn: 'Belgorod Region',
    position: { x: 620, y: 250 },
    companies: [
      {
        type: 'company',
        icon: 'grain',
        name: 'ООО «Сан Агро»',
        address: 'г. Белгород, центральный район'
      },
      {
        type: 'terminal',
        icon: 'factory',
        name: 'Белгородский терминал',
        address: 'Белгородская область'
      }
    ]
  },
  {
    id: 'tambov',
    name: 'Тамбовская область',
    nameEn: 'Tambov Region',
    position: { x: 580, y: 270 },
    companies: [
      {
        type: 'company',
        icon: 'grain',
        name: 'ООО «Сан Агро»',
        address: 'г. Тамбов'
      }
    ]
  },
  {
    id: 'kursk',
    name: 'Курская область',
    nameEn: 'Kursk Region',
    position: { x: 600, y: 240 },
    companies: [
      {
        type: 'company',
        icon: 'grain',
        name: 'ООО «Сан Агро»',
        address: 'г. Курск'
      }
    ]
  },
  {
    id: 'lipetsk',
    name: 'Липецкая область',
    nameEn: 'Lipetsk Region',
    position: { x: 620, y: 265 },
    companies: [
      {
        type: 'company',
        icon: 'grain',
        name: 'ООО «Сан Агро»',
        address: 'г. Липецк'
      }
    ]
  }
];