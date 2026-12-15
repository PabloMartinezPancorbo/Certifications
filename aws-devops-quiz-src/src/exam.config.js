import { shuffleOptions } from '../../shared/exam-kit/scoring.js';
import { cheatsheet as baseCheatsheet } from './data/cheatsheet.js';
import { compare, moreTopics, traps } from './data/cheatsheet-extras.js';
import { lessonSection, renderItem } from './visuals/render.jsx';

// Full cheatsheet per domain: exam traps first, then the base sections (plus
// any extra topic), the architecture lessons with diagrams and labs, and the
// "which service?" comparisons.
export const cheatsheet = baseCheatsheet.map((d, i) => {
  const id = i + 1;
  const sections = d.sections.map((s, k) => {
    let content = s.content;
    if (k === d.sections.length - 1 && moreTopics[id]) content = [...content, moreTopics[id]];
    if (id === 1 && s.title.startsWith('Deployment strategies')) content = [{ topic: 'CodeDeploy hook order, animated', visual: 'hooks' }, ...content];
    return { ...s, content };
  });
  return {
    ...d,
    sections: [
      { title: 'Exam traps', content: [{ topic: 'Details that rule out wrong answers', details: traps[id] }] },
      ...sections,
      lessonSection(id),
      { title: 'Which service? Comparisons', content: compare[id] },
    ],
  };
});
import { questions } from './data/questions.js';
import { skills } from './data/skills.js';
import { domains } from './data/domains.js';

export { domains };


export default {
  code: 'DOP-C02',
  theme: 'indigo',
  title: 'AWS DevOps Engineer – Professional Exam Reference',
  subtitle: 'Cheatsheet and scenario practice for the DOP-C02 exam',
  passMark: 75,
  examFacts: [
    'Exam Code: DOP-C02',
    'Duration: 180 minutes',
    'Questions: 75 (65 scored, 10 unscored), multiple choice and multiple response',
    'Passing Score: 750/1000 (scaled)',
    'Cost: $300 USD',
    'Format: long scenario questions, often several valid-looking answers; pick the most automated, least operational overhead option',
  ],
  successFactors: [
    'Hands-on time with CodePipeline, CodeBuild and CodeDeploy',
    'Deep CloudFormation knowledge (StackSets, helpers, policies)',
    'Multi-account patterns: Organizations, Control Tower, delegated admins',
    'Event-driven automation with EventBridge and Systems Manager',
    'Choosing DR strategies against RPO and RTO targets',
    'Reading long questions for the one requirement that rules out the others',
  ],
  domains,
  cheatsheet,
  renderItem,
  inlineVisuals: false, // PR #3's <devops-visual> panels are replaced by renderItem
  cheatsheetTip:
    'DOP-C02 rewards "the most automated, managed, least-effort" answer. When two options both work, prefer the one using a managed AWS feature over custom scripts or manual steps.',
  questions: shuffleOptions(questions),
  skills,
  mockExam: { questions: 75, minutes: 180 },
  resources: [
    {
      title: 'Official AWS Resources',
      links: [
        { name: 'AWS Certified DevOps Engineer – Professional', url: 'https://aws.amazon.com/certification/certified-devops-engineer-professional/' },
        { name: 'DOP-C02 Exam Guide', url: 'https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html' },
        { name: 'AWS Skill Builder', url: 'https://skillbuilder.aws/' },
      ],
    },
    {
      title: 'AWS Documentation',
      links: [
        { name: 'Practicing Continuous Integration and Continuous Delivery on AWS (whitepaper)', url: 'https://docs.aws.amazon.com/whitepapers/latest/practicing-continuous-integration-continuous-delivery/welcome.html' },
        { name: 'Well-Architected – Operational Excellence Pillar', url: 'https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/welcome.html' },
        { name: 'Disaster Recovery of Workloads on AWS (whitepaper)', url: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html' },
        { name: 'Organizing Your AWS Environment Using Multiple Accounts', url: 'https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html' },
      ],
    },
    {
      title: 'Hands-On Practice',
      links: [
        { name: 'AWS Well-Architected Labs', url: 'https://wellarchitectedlabs.com/' },
        { name: 'AWS Workshops', url: 'https://workshops.aws/' },
      ],
    },
  ],
  studyTips: [
    'Build one pipeline end to end: GitHub → CodeBuild → CodeDeploy blue/green to ECS, with an alarm-based rollback',
    'Deploy a StackSet to an OU and watch automatic deployment to a new account',
    'Take the timed Mock Exam several times: each draws a fresh 75-question set weighted like the real exam',
    'Practise eliminating answers: anything manual, cron-based or custom when a managed feature exists is usually wrong',
    'Learn the CodeDeploy hook order for EC2, ECS and Lambda by heart',
    'Time yourself: about 2.4 minutes per question on the real exam',
  ],
};
