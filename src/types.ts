export interface FurnitureModel {
  type: string;
  layout: string;
  elements: FurnitureElement[];
  proportions: {
    height_ratio: number;
    width?: number;
    height?: number;
    depth?: number;
  };
}

export interface FurnitureElement {
  type: string;
  pos: string;
  count?: number;
  side?: string;
}

export interface EngineeringRules {
  materialThickness: number;
  screwSpacing: number;
  edgeOffset: number;
  tolerance: number;
  screwHoleDiameter: number;
}

export type PipelinePhase = 1 | 2 | 3 | 4 | 5 | 6;
