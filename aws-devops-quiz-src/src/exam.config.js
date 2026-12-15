import { shuffleOptions } from '../../shared/exam-kit/scoring.js';
import { cheatsheet } from './data/cheatsheet.js';
import { questions } from './data/questions.js';
import { skills } from './data/skills.js';

export const domains = [
  {
    id: 1,
    name: 'SDLC Automation',
    weight: '22%',
    tasks: [
      'Implement CI/CD pipelines',
      'Integrate automated testing into CI/CD pipelines',
      'Build and manage artifacts',
      'Implement deployment strategies for instance, container, and serverless environments',
    ],
  },
  {
    id: 2,
    name: 'Configuration Management and IaC',
    weight: '17%',
    tasks: [
      'Define cloud infrastructure and reusable components to provision and manage systems throughout their lifecycle',
      'Deploy automation to create, onboard, and secure AWS accounts in a multi-account or multi-Region environment',
      'Design and build automated solutions for complex tasks and large-scale environments',
    ],
  },
  {
    id: 3,
    name: 'Resilient Cloud Solutions',
    weight: '15%',
    tasks: [
      'Implement highly available solutions to meet resilience and business requirements',
      'Implement solutions that are scalable to meet business requirements',
      'Implement automated recovery processes to meet RTO and RPO requirements',
    ],
  },
  {
    id: 4,
    name: 'Monitoring and Logging',
    weight: '15%',
    tasks: [
      'Configure the collection, aggregation, and storage of logs and metrics',
      'Audit, monitor, and analyze logs and metrics to detect issues',
      'Automate monitoring and event management of complex environments',
    ],
  },
  {
    id: 5,
    name: 'Incident and Event Response',
    weight: '14%',
    tasks: [
      'Manage event sources to process, notify, and take action in response to events',
      'Implement configuration changes in response to events',
      'Troubleshoot system and application failures',
    ],
  },
  {
    id: 6,
    name: 'Security and Compliance',
    weight: '17%',
    tasks: [
      'Implement techniques for identity and access management at scale',
      'Apply automation for security controls and data protection',
      'Implement security monitoring and auditing solutions',
    ],
  },
];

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
