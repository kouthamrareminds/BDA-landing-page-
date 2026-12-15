export type LeadershipKey = 'listener' | 'clarifier' | 'connector' | 'mobiliser';

export interface LeadershipProfile {
  key: LeadershipKey;
  name: string;
  color: string;
  colorSoft: string;
  description: string;
  recommendedAction: string;
}

export const LEADERSHIP_ORDER: LeadershipKey[] = [
  'listener',
  'clarifier',
  'connector',
  'mobiliser',
];

export const LEADERSHIP_PROFILES: Record<LeadershipKey, LeadershipProfile> = {
  listener: {
    key: 'listener',
    name: 'The Listener',
    color: '#279B89',
    colorSoft: 'rgba(39, 155, 137, 0.14)',
    description: 'Gives people room to explain.',
    recommendedAction: 'After listening, ask, “What should we do with what we heard?”',
  },
  clarifier: {
    key: 'clarifier',
    name: 'The Clarifier',
    color: '#527CC7',
    colorSoft: 'rgba(82, 124, 199, 0.14)',
    description: 'Makes the problem clearer.',
    recommendedAction: 'Before explaining, ask, “What are you picturing so far?”',
  },
  connector: {
    key: 'connector',
    name: 'The Connector',
    color: '#9672C3',
    colorSoft: 'rgba(150, 114, 195, 0.14)',
    description: 'Brings more voices into the discussion.',
    recommendedAction: 'At the reveal, invite each person to share what they saw.',
  },
  mobiliser: {
    key: 'mobiliser',
    name: 'The Mobiliser',
    color: '#CD9440',
    colorSoft: 'rgba(205, 148, 64, 0.14)',
    description: 'Helps people agree on a next step.',
    recommendedAction: 'Before moving ahead, ask, “What might we be missing?”',
  },
};
