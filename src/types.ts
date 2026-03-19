export interface FoundationType {
  id: string;
  name: string;
  percentage: number;
}

export interface RoofType {
  id: string;
  name: string;
  percentage: number;
}

export interface MaterialPackage {
  id: string;
  name: string;
  pricePerM2: number;
  description: string;
}

export interface HouseType {
  id: string;
  name: string;
}

export interface Region {
  id: string;
  name: string;
}

export interface CalculationResult {
  floorArea: number;
  foundationArea: number;
  floorsArea: number;
  roofArea: number;
  balconyArea: number;
  totalArea: number;
  unitPrice: number;
  totalCost: number;
}
