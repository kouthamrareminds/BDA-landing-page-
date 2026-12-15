export type OptionKey = 'A' | 'B' | 'C' | 'D';
export type QuestionNumber = 1 | 2 | 3 | 4 | 5;

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface Question {
  id: QuestionNumber;
  scenario: string;
  prompt: string;
  options: QuestionOption[];
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    scenario: 'A junior colleague flags a concern',
    prompt: 'The meeting is already running late. What do you do first?',
    options: [
      { key: 'A', text: '“Tell me what you noticed. You have my full attention.”' },
      { key: 'B', text: '“Which part worries you most? Let’s pinpoint it.”' },
      { key: 'C', text: '“Who else should we bring in before we decide?”' },
      { key: 'D', text: '“What can we do right now to prevent the problem?”' },
    ],
  },
  {
    id: 2,
    scenario: 'A citizen has been sent from desk to desk',
    prompt: 'The citizen is visibly upset. What do you do first?',
    options: [
      { key: 'A', text: 'Give one person responsibility for resolving it and a time to call back.' },
      { key: 'B', text: 'Ask the citizen to walk you through what happened.' },
      { key: 'C', text: 'Check where the request got stuck and explain what happens next.' },
      { key: 'D', text: 'Bring the two desks together so the citizen gets one clear answer.' },
    ],
  },
  {
    id: 3,
    scenario: 'Two departments blame each other for a delay',
    prompt: 'How do you open the conversation?',
    options: [
      { key: 'A', text: '“Let’s hear from both sides, including the people doing the handover.”' },
      { key: 'B', text: '“What can each of us commit to before the end of today?”' },
      { key: 'C', text: '“Can we walk through the timeline and see where it stalled?”' },
      { key: 'D', text: '“What has been hardest for your team in this process?”' },
    ],
  },
  {
    id: 4,
    scenario: 'A dependable colleague misses a deadline',
    prompt: 'What’s your first move?',
    options: [
      { key: 'A', text: 'Check whether the deadline, ownership and expectations were clear.' },
      { key: 'B', text: 'Ask privately what got in the way.' },
      { key: 'C', text: 'Agree on a recovery plan and a check-in time.' },
      { key: 'D', text: 'Ask who can help or take on part of the work.' },
    ],
  },
  {
    id: 5,
    scenario: 'Someone questions the approach midway',
    prompt: 'They say, “I don’t think this is going to work.” What do you do first?',
    options: [
      { key: 'A', text: 'Ask what they’re seeing and give them time to explain.' },
      { key: 'B', text: 'Invite someone who hasn’t spoken to share what they see.' },
      { key: 'C', text: 'Agree on a small change and test it quickly.' },
      { key: 'D', text: 'Restate the goal and check where the current approach falls short.' },
    ],
  },
];
