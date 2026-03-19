import { FoundationType, RoofType, MaterialPackage, HouseType, Region } from './types';

export const FOUNDATION_TYPES: FoundationType[] = [
  { id: 'mon-don', name: 'Móng đơn', percentage: 0.3 },
  { id: 'mon-bang', name: 'Móng băng', percentage: 0.5 },
];

export const ROOF_TYPES: RoofType[] = [
  { id: 'mai-nhat', name: 'Mái Nhật', percentage: 0.6 },
  { id: 'mai-thai', name: 'Mái Thái', percentage: 0.7 },
  { id: 'mai-bang', name: 'Mái Bằng', percentage: 0.5 },
];

export const REGIONS: Region[] = [
  { id: 'mien-bac', name: 'Miền Bắc' },
  { id: 'mien-nam', name: 'Miền Nam' },
];

export const CONSTRUCTION_PRICES: Record<string, Record<string, number>> = {
  'mien-bac': {
    'mai-bang': 5700000,
    'mai-nhat': 6300000,
    'mai-thai': 7500000,
  },
  'mien-nam': {
    'mai-bang': 6000000,
    'mai-nhat': 6700000,
    'mai-thai': 7700000,
  },
};

export const HOUSE_TYPES: HouseType[] = [
  { id: 'nha-cap-4', name: 'Nhà cấp 4' },
  { id: 'nha-pho', name: 'Nhà phố' },
  { id: 'biet-thu', name: 'Biệt thự' },
];
