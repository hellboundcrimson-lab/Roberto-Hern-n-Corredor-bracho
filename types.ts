
export interface BirthData {
  fullName: string;
  birthDate: string;
  birthTime: string;
  country: string;
  city: string;
  latitude?: number;
  longitude?: number;
}

export interface RayInfo {
  name: string;
  value: number; 
  rayNumber: number; 
  description: string;
  color: string;
}

export interface HouseRegency {
  houseNumber: number;
  sign: string;
  exotericRuler: string;
  esotericRuler: string;
  hierarchicalRuler: string;
  houseServiceField: string;
  activationStatus: 'Latente' | 'Despertando' | 'Activa';
  planets: string[];
}

export interface KeyEsotericAnchors {
  plutoPlacement: {
    house: number;
    sign: string;
    transformationMandate: string;
  };
  physicalIncarnationEarth: {
    house: number;
    sign: string;
    mandate: string; // Misión física en la Tierra
  };
  akashicOriginAxis: {
    sunHouse: number;
    vulcanHouse: number;
    originStarMessage: string; // Mensaje del origen Akáshico (Sol-Vulcano)
  };
  soulPurposeAnchor: {
    rulerName: string;
    house: number;
    serviceField: string;
  };
}

export interface QaballahBridge {
  sephirah: string;
  centerName: string;
  associatedRay: number;
  state: string; // Estado del alma en esta esfera
}

// Added missing EsotericPlanet interface used by the EsotericWheel component
export interface EsotericPlanet {
  name: string;
  house: number;
  degree: number;
  associatedRay: number;
  akashicLesson: string;
  isSacred?: boolean;
  rayColor?: string;
}

export interface EsotericProfile {
  quickSummary: string;
  soulRay: RayInfo;
  personalityRay: RayInfo;
  monadicRay: RayInfo;
  incarnationRay: RayInfo;
  keyEsotericAnchors: KeyEsotericAnchors;
  houseRegencies: HouseRegency[];
  qaballahMatrix: QaballahBridge[];
  esotericAstrology: {
    risingSign: string;
    sunSign: string;
    moonSign: string;
    allPlanets: EsotericPlanet[];
  };
  humanDesign: {
    type: string;
    profile: string;
    incarnationCross: string;
  };
  masterWisdom: {
    djwhalKhulMessage: string;
    soulState: string;
  };
  report: string;
}
