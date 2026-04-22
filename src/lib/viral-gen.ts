/**
 * SYNAPSE VIRAL ASSET GENERATOR v1.0
 * Zero-face marketing logic for global scale.
 */

export interface MilestoneAsset {
  id: string;
  type: 'SOBER_STREAK' | 'IRONMAN_READY' | 'REDLINE_PEAK';
  title: string;
  subValue: string;
  color: string;
  tagline: string;
}

export function generateMilestone(type: 'SOBER_STREAK' | 'IRONMAN_READY' | 'REDLINE_PEAK', value: number | string): MilestoneAsset {
  switch (type) {
    case 'SOBER_STREAK':
      return {
        id: `sober-${value}`,
        type: 'SOBER_STREAK',
        title: `${value} DAYS SOBER`,
        subValue: 'DISCIPLINE_CORE_STABLE',
        color: '#00FF41',
        tagline: 'DRIVEN BY SYNAPSE NEXUS'
      };
    case 'IRONMAN_READY':
      return {
        id: `im-ready-${value}`,
        type: 'IRONMAN_READY',
        title: `IRONMAN 70.3 READY`,
        subValue: `${value}% CONFIDENCE_SCORE`,
        color: '#7000FF',
        tagline: 'AUTONOMOUS COACH VERIFIED'
      };
    case 'REDLINE_PEAK':
      return {
        id: `peak-${Date.now()}`,
        type: 'REDLINE_PEAK',
        title: 'NEURAL REDLINE PEAK',
        subValue: `SCORE: ${value}`,
        color: '#FF0000',
        tagline: 'PEAK HUMAN PERFORMANCE'
      };
  }
}

/**
 * Mocks the generation of a sharing URL or base64 image 
 * for Instagram/TikTok stories.
 */
export function getViralSharableData(asset: MilestoneAsset) {
  return {
    shareText: `Mission Update: ${asset.title}. ${asset.subValue}. @SynapseNexus`,
    platformConfig: {
      ig_background: asset.color + '22',
      accent: asset.color
    }
  };
}
