/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: { text: string; value: string | boolean }[];
  type: 'eligibility' | 'knowledge';
}

export const VOTER_JOURNEY: TimelineEvent[] = [
  {
    id: 'register',
    title: '1. Register to Vote',
    description: 'Ensure you are on the electoral roll. It only takes a few minutes!',
    icon: 'user-plus',
    details: [
      'Check if you are eligible (Age 18+).',
      'Have your ID ready (Driver\'s license or state ID).',
      'Submit your application online, by mail, or in-person.',
      'Watch for your voter registration card in the mail.'
    ]
  },
  {
    id: 'research',
    title: '2. Research Your Ballot',
    description: 'Get to know the candidates and the issues before you vote.',
    icon: 'search',
    details: [
      'Look up your sample ballot to see exactly what you will vote on.',
      'Research candidate platforms and track records.',
      'Read non-partisan summaries of ballot measures.',
      'Make a plan or a cheat sheet to take with you.'
    ]
  },
  {
    id: 'polling-place',
    title: '3. Find Your Polling Place',
    description: 'Know exactly where to go and when they open.',
    icon: 'map-pin',
    details: [
      'Verify your assigned polling location online.',
      'Check the opening and closing hours.',
      'Plan your transportation and find out if you need time off work.',
      'Remember your ID if your state requires it.'
    ]
  },
  {
    id: 'cast-vote',
    title: '4. Cast Your Vote',
    description: 'Head to the polls or mail in your ballot. Your voice matters!',
    icon: 'vote',
    details: [
      'If voting in person, follow instructions from poll workers.',
      'If voting by mail, read the instructions carefully (especially regarding signatures).',
      'Review your choices before submitting your ballot.',
      'Get your "I Voted" sticker!'
    ]
  },
  {
    id: 'track-ballot',
    title: '5. Track Your Ballot',
    description: 'Follow your vote to make sure it is counted.',
    icon: 'check-circle',
    details: [
      'If you voted by mail, use your state\'s tracking tool.',
      'Verify that your ballot was received and accepted.',
      'Address any issues (like signature mismatch) if notified.',
      'Watch the results come in on election night!'
    ]
  }
];

export const BALLOT_MOCK_DATA = {
  federal: [
    { office: 'U.S. Senate', candidate1: 'Jane Doe (D)', candidate2: 'John Smith (R)', description: 'Serves a 6-year term representing the entire state in the federal government.' },
    { office: 'U.S. House of Representatives', candidate1: 'Alex Johnson (D)', candidate2: 'Sam Taylor (R)', description: 'Serves a 2-year term representing your specific congressional district.' }
  ],
  state: [
    { office: 'Governor', candidate1: 'Michael Brown (D)', candidate2: 'Sarah Davis (R)', description: 'The chief executive of the state, serving a 4-year term.' },
    { office: 'State Attorney General', candidate1: 'Emily Wilson (D)', candidate2: 'David Miller (R)', description: 'The chief legal officer of the state.' }
  ],
  local: [
    { office: 'Mayor', candidate1: 'Chris Evans (Non-Partisan)', candidate2: 'Jessica Alba (Non-Partisan)', description: 'The chief executive of your city.' },
    { office: 'City Council', candidate1: 'Tom Hanks (Non-Partisan)', candidate2: 'Rita Wilson (Non-Partisan)', description: 'Legislative body for the city.' }
  ],
  measures: [
    { prop: 'Proposition 101', title: 'Education Funding Initiative', summary: 'Provides additional funding for K-12 public schools through a slight increase in property taxes.' },
    { prop: 'Measure A', title: 'Local Transit Expansion', summary: 'Authorizes a bond to expand the city\'s light rail system and improve bus frequencies.' }
  ]
};

export const MYTH_BUSTER_FAQS = [
  {
    id: 'mail-in-fraud',
    myth: 'Mail-in voting is insecure and leads to widespread fraud.',
    fact: 'Mail-in ballots are highly secure. Election officials verify your identity using signature matching algorithms and manual checks. Every ballot has a unique barcode to track it, ensuring you only vote once. Cases of fraud are statistically near zero.',
    icon: 'shield-check'
  },
  {
    id: 'dead-voters',
    myth: 'Dead people routinely vote in elections.',
    fact: 'Voter rolls are regularly maintained and updated using death records from state health departments and the Social Security Administration. The rare instances of this happening are usually family members trying to vote for a deceased relative, and they are quickly caught and prosecuted.',
    icon: 'user-x'
  },
  {
    id: 'machine-hacking',
    myth: 'Voting machines are easily hacked and change votes.',
    fact: 'Voting machines are rigorously tested and certified before every election. Most jurisdictions use paper backups (VVPAT - Voter Verified Paper Audit Trail) so voters can confirm their choices, and officials can conduct post-election manual audits to verify machine accuracy.',
    icon: 'cpu'
  },
  {
    id: 'late-ballots',
    myth: 'Ballots counted after election night are suspicious or fake.',
    fact: 'It is completely normal and expected for counting to take days. Many states allow mail-in ballots to be postmarked on Election Day, meaning they arrive later. Verifying signatures, opening envelopes, and counting these legal ballots takes time to ensure accuracy.',
    icon: 'clock'
  }
];

export const IMPORTANT_DATES = [
  { id: 'registration', title: 'Last Day to Register', date: 'October 15, 2026', time: '5:00 PM', description: 'Make sure you are registered before this deadline.', type: 'deadline' },
  { id: 'mail-request', title: 'Mail-in Ballot Request Deadline', date: 'October 25, 2026', time: '5:00 PM', description: 'Request your absentee or mail-in ballot by this date.', type: 'deadline' },
  { id: 'early-voting', title: 'Early Voting Begins', date: 'October 20, 2026', time: '8:00 AM', description: 'Beat the lines and cast your vote early.', type: 'event' },
  { id: 'election-day', title: 'Election Day', date: 'November 3, 2026', time: '7:00 AM - 8:00 PM', description: 'The final day to cast your vote in person or drop off your mail-in ballot.', type: 'event' }
];

export const ELIGIBILITY_QUESTIONS: QuizQuestion[] = [
  {
    id: 'age',
    question: 'Are you 18 years of age or older?',
    options: [
      { text: 'Yes', value: true },
      { text: 'No', value: false }
    ],
    type: 'eligibility'
  },
  {
    id: 'citizenship',
    question: 'Are you a citizen of this country?',
    options: [
      { text: 'Yes', value: true },
      { text: 'No', value: false }
    ],
    type: 'eligibility'
  },
  {
    id: 'residency',
    question: 'Are you an ordinary resident in your constituency?',
    options: [
      { text: 'Yes', value: true },
      { text: 'No', value: false }
    ],
    type: 'eligibility'
  }
];
