// How the DOP-C02 cheatsheet is organised: one home per concept.
// Each section: id (used in links like #cheatsheet/d1-deploy), a one-line
// summary, the exam-guide skills it covers (drives "Test this topic", scores
// and "Revise this" links), and its items in reading order.
//
// Item kinds (resolved in exam.config.js):
//   { base: 'Topic' }               an item from cheatsheet.js / cheatsheet-extras.js
//   { base: 'Topic', omit: ['table'], topic: 'New name' }
//   { lesson: 'id', mode: 'diagram' | 'steps' | 'lab' }   from lessons.js
//   { visual: 'hooks' }             CodeDeploy hook timeline
//   { tester: 'name' }              interactive self-test (testers/)
//   { topic, details, resources }   written here
//   { updates: [...] }              "Changed since the exam guide" note
//
// The last section of each domain is a recap of exam traps (added automatically).

const doc = (name, path) => ({ name, url: `https://docs.aws.amazon.com/${path}` });

export const layout = [
  {
    domain: 1,
    sections: [
      {
        id: 'd1-pipelines',
        title: 'CI/CD pipelines',
        summary: 'CodePipeline orchestrates, CodeBuild builds and tests, one artifact moves across accounts.',
        skills: ['1.1a', '1.1b', '1.1c', '1.1d', '1.4a'],
        items: [
          { base: 'CodePipeline essentials' },
          { lesson: 'pipeline', mode: 'diagram' },
          { base: 'CodeBuild' },
          {
            updates: [
              'CodeCommit has been closed to new customers since July 2024: expect GitHub/GitLab/Bitbucket sources through CodeConnections.',
              'CodeStar Connections is now called CodeConnections (same feature, new name).',
              'New pipelines are V2 by default: triggers with branch, path and tag filters, variables and execution modes.',
            ],
          },
        ],
      },
      {
        id: 'd1-testing',
        title: 'Testing in the pipeline',
        summary: 'Exit codes gate every stage; run fast tests first and load tests in throwaway environments.',
        skills: ['1.2a', '1.2b', '1.2c', '1.2d', '1.2e'],
        items: [
          { base: 'Testing in the pipeline' },
          { lesson: 'tests', mode: 'steps' },
        ],
      },
      {
        id: 'd1-artifacts',
        title: 'Artifacts and images',
        summary: 'Build once, store immutably, scan, and promote the same artifact everywhere.',
        skills: ['1.3a', '1.3b', '1.3c'],
        items: [
          { base: 'Artifact stores' },
          { base: 'Where do artifacts live?' },
          { lesson: 'artifacts', mode: 'steps' },
        ],
      },
      {
        id: 'd1-deploy',
        title: 'Deployment strategies',
        summary: 'Pick in-place, blue/green or canary by risk and cost; know every CodeDeploy hook and config.',
        skills: ['1.1e', '1.4b', '1.4c', '1.4d'],
        items: [
          { base: 'Which deployment strategy?' },
          { tester: 'deploySorter' },
          { visual: 'hooks' },
          { tester: 'hookOrder' },
          { base: 'CodeDeploy lifecycle hooks', omit: ['table'], topic: 'CodeDeploy essentials' },
          { lesson: 'traffic', mode: 'lab' },
          { base: 'Elastic Beanstalk deployment policies' },
          { base: 'Containers and serverless' },
          {
            topic: 'Lambda versions and aliases',
            details: [
              'A version is an immutable snapshot of code and configuration; $LATEST is the only mutable one.',
              'An alias (for example prod) points to a version and can split traffic between two versions by weight.',
              'Event sources, API Gateway and permissions should reference the alias, so a deploy only moves the alias.',
              'Provisioned concurrency is configured on a version or alias, not on $LATEST.',
            ],
            resources: [doc('Lambda function aliases', 'lambda/latest/dg/configuration-aliases.html')],
          },
          {
            topic: 'Feature flags and dynamic configuration (AWS AppConfig)',
            details: [
              'Separates configuration and feature flags from code: change behaviour without a deployment.',
              'Deployment strategies roll a change out with linear or exponential growth over a set time, then watch alarms for a final bake time.',
              'CloudWatch alarms attached to the environment roll the configuration back automatically if they fire during a deployment.',
              'Validators (a Lambda function, or JSON Schema for free-form configuration) reject bad configuration before it is deployed.',
              'Apps read through the AppConfig Agent or the data API, which caches and polls for changes.',
              'Exam pattern: "turn a feature on for 10% of users and roll back if errors rise, without redeploying" → AppConfig.',
            ],
            resources: [doc('What is AWS AppConfig?', 'appconfig/latest/userguide/what-is-appconfig.html')],
          },
          {
            topic: 'EKS deployments',
            details: [
              'Kubernetes Deployments roll out with maxSurge / maxUnavailable; readiness probes decide when a pod gets traffic.',
              'Pipelines usually build an image in CodeBuild, push to ECR, then apply manifests or Helm charts (or let a GitOps tool such as Argo CD or Flux pull them).',
              'Blue/green or canary on EKS needs two services or a traffic-splitting layer (ALB weighted target groups, service mesh).',
            ],
            resources: [doc('Amazon EKS workloads', 'eks/latest/userguide/eks-workloads.html')],
          },
          {
            updates: [
              'Since 2025, ECS also has built-in blue/green deployments (without CodeDeploy). Older exam questions assume CodeDeploy for ECS blue/green.',
            ],
          },
        ],
      },
    ],
  },
  {
    domain: 2,
    sections: [
      {
        id: 'd2-cfn',
        title: 'CloudFormation, CDK and SAM',
        summary: 'Preview with change sets, protect data with policies, bootstrap instances with helper scripts.',
        skills: ['2.1a', '2.1d'],
        items: [
          { base: 'Safety features' },
          { tester: 'replaceSorter' },
          { base: 'Bootstrapping and custom logic' },
          { lesson: 'iac', mode: 'steps' },
        ],
      },
      {
        id: 'd2-stacksets',
        title: 'StackSets',
        summary: 'One template to every account in an OU, in every chosen Region, including new accounts.',
        skills: ['2.1b'],
        items: [
          { base: 'StackSets' },
          { lesson: 'stacksets', mode: 'diagram' },
          { lesson: 'stacksets', mode: 'lab' },
        ],
      },
      {
        id: 'd2-accounts',
        title: 'Accounts and guardrails',
        summary: 'Organizations, Control Tower and SCPs: vend accounts with guardrails already on.',
        skills: ['2.2a', '2.2b', '2.2c', '2.2d'],
        items: [
          { base: 'Account governance' },
          { lesson: 'accounts', mode: 'diagram' },
          { tester: 'scpChecker' },
        ],
      },
      {
        id: 'd2-fleet',
        title: 'Fleet configuration with Systems Manager',
        summary: 'State Manager for desired state, Run Command for one-offs, Automation for workflows, Patch Manager for patches.',
        skills: ['2.1c', '2.3a', '2.3b', '2.3c', '2.3d'],
        items: [
          { base: 'Systems Manager for configuration at scale' },
          { base: 'Which configuration tool?' },
          { lesson: 'fleet', mode: 'steps' },
          { base: 'Patching, inventory and compliance' },
          { base: 'Configuration values and secrets' },
          { updates: ['AWS OpsWorks (Stacks, Chef Automate, Puppet Enterprise) reached end of life in 2024; Systems Manager is the replacement.'] },
        ],
      },
    ],
  },
  {
    domain: 3,
    sections: [
      {
        id: 'd3-ha',
        title: 'High availability',
        summary: 'Spread every tier across AZs, remove single points of failure, let health checks replace what breaks.',
        skills: ['3.1b', '3.1d', '3.1e', '3.3c'],
        items: [
          { lesson: 'az', mode: 'diagram' },
          { tester: 'spotFault' },
        ],
      },
      {
        id: 'd3-scaling',
        title: 'Scaling',
        summary: 'Target tracking, warm pools, caching, and separate workload scaling from capacity scaling.',
        skills: ['3.2a', '3.2b', '3.2c', '3.2e'],
        items: [
          { base: 'Auto Scaling' },
          { lesson: 'scaling', mode: 'lab' },
          { base: 'Containers, serverless and caching' },
          { lesson: 'containers', mode: 'diagram' },
        ],
      },
      {
        id: 'd3-dr',
        title: 'Disaster recovery and multi-Region',
        summary: 'Match RPO/RTO to the cheapest strategy, replicate data across Regions, and test failover.',
        skills: ['3.1a', '3.1c', '3.2d', '3.3a', '3.3b'],
        items: [
          { lesson: 'dr', mode: 'lab' },
          { tester: 'drSorter' },
          { base: 'Services to know' },
          { base: 'Which multi-Region data option?' },
          { base: 'Global traffic routing' },
        ],
      },
    ],
  },
  {
    domain: 4,
    sections: [
      {
        id: 'd4-collect',
        title: 'Collecting and storing logs and metrics',
        summary: 'Agents and EMF in, subscriptions out, encrypted and retained for exactly as long as needed.',
        skills: ['4.1a', '4.1c', '4.1d', '4.1e', '4.1f', '4.1h', '4.3c', '4.3e'],
        items: [
          { base: 'CloudWatch Logs' },
          { base: 'Metrics' },
          { lesson: 'logs', mode: 'diagram' },
          { base: 'Getting log data out' },
        ],
      },
      {
        id: 'd4-analyse',
        title: 'Searching, alarming and tracing',
        summary: 'Metric filters and Logs Insights find problems, M-of-N alarms report them, traces explain them.',
        skills: ['4.1b', '4.1g', '4.2a', '4.2b', '4.2c', '4.2d', '4.2e', '4.3a', '4.3b', '4.3d', '4.3g'],
        items: [
          { base: 'Finding problems' },
          { tester: 'logFilter' },
          { lesson: 'alarm', mode: 'lab' },
          { lesson: 'traces', mode: 'steps' },
          { base: 'Real-time and SQL analysis' },
          { updates: ['AWS Chatbot is now "Amazon Q Developer in chat applications" (same Slack/Teams alarm notifications).'] },
        ],
      },
      {
        id: 'd4-audit',
        title: 'Audit trail and configuration history',
        summary: 'CloudTrail says who did what; Config says what changed and whether it complies.',
        skills: ['4.3f'],
        items: [
          { base: 'CloudTrail vs Config vs CloudWatch' },
          { base: 'Audit trail' },
          { lesson: 'audit', mode: 'steps' },
        ],
      },
    ],
  },
  {
    domain: 5,
    sections: [
      {
        id: 'd5-events',
        title: 'Event-driven response',
        summary: 'EventBridge routes events from every detector to automated fixes and people, without losing any.',
        skills: ['5.1a', '5.1b', '5.2a', '5.2b', '5.2c'],
        items: [
          { base: 'Amazon EventBridge' },
          { lesson: 'remediate', mode: 'diagram' },
          { tester: 'eventPattern' },
          { lesson: 'events', mode: 'steps' },
          { base: 'Common automated responses' },
          { base: 'Which messaging service?' },
        ],
      },
      {
        id: 'd5-troubleshoot',
        title: 'Troubleshooting failures',
        summary: 'Find the first failing boundary: permissions, network path, then the app itself.',
        skills: ['5.3a', '5.3b'],
        items: [
          { base: 'First place to look when something fails' },
          { base: 'Frequent exam scenarios' },
          { lesson: 'troubleshoot', mode: 'steps' },
        ],
      },
      {
        id: 'd5-incidents',
        title: 'Incident management and operational health',
        summary: 'Incident Manager runs the response; Health, quotas and Trusted Advisor warn you before things break.',
        skills: ['5.1a', '5.1b'],
        items: [
          {
            topic: 'Incident Manager and OpsCenter',
            details: [
              'Incident Manager (Systems Manager): response plans with contacts, escalation, chat channel and runbooks, started by alarms or EventBridge.',
              'OpsCenter collects operational issues (OpsItems) from CloudWatch, Config, Security Hub and more, with linked runbooks.',
              'Post-incident analysis templates capture timeline and action items.',
            ],
            resources: [doc('AWS Systems Manager Incident Manager', 'incident-manager/latest/userguide/what-is-incident-manager.html')],
          },
          {
            topic: 'AWS Health, Service Quotas and Trusted Advisor',
            details: [
              'AWS Health events (scheduled maintenance, retirements, service issues) go to EventBridge; organizational view aggregates them.',
              'Service Quotas shows limits and usage; CloudWatch alarms on usage metrics warn before you hit a quota.',
              'Trusted Advisor checks cost, security, fault tolerance, performance and service limits (full checks need Business support or higher).',
            ],
            resources: [doc('AWS Health and EventBridge', 'health/latest/ug/cloudwatch-events-health.html')],
          },
          { updates: ['Systems Manager Incident Manager is no longer open to new customers (existing customers can keep using it). The exam may still use it as the answer for paging, escalation and response plans.'] },
        ],
      },
    ],
  },
  {
    domain: 6,
    sections: [
      {
        id: 'd6-iam',
        title: 'Identity and access at scale',
        summary: 'Least privilege, ABAC, boundaries and SCPs; know the order AWS evaluates policies.',
        skills: ['6.1a', '6.1b', '6.1c', '6.1d'],
        items: [
          { base: 'IAM toolkit' },
          { lesson: 'iam', mode: 'lab' },
          { lesson: 'kms', mode: 'diagram' },
          { lesson: 'secrets', mode: 'steps' },
          { base: 'Encryption and identity details' },
        ],
      },
      {
        id: 'd6-controls',
        title: 'Automated controls and data protection',
        summary: 'Layered network controls, encryption everywhere, guardrails applied to every account.',
        skills: ['6.2a', '6.2b', '6.2c', '6.2d'],
        items: [
          { base: 'Services and their jobs' },
          { base: 'Network protection layers' },
        ],
      },
      {
        id: 'd6-monitor',
        title: 'Security monitoring and auditing',
        summary: 'Detect with GuardDuty and friends, aggregate in Security Hub, investigate with Detective.',
        skills: ['6.3a', '6.3b', '6.3c', '6.3d'],
        items: [
          { base: 'Which security service?' },
          { tester: 'securitySorter' },
          { lesson: 'security', mode: 'diagram' },
        ],
      },
    ],
  },
];

// Shown above the domains.
export const examTechnique = {
  id: 'technique',
  title: 'How to read DOP-C02 questions',
  summary: 'Keywords in the question usually decide between two answers that both work.',
  skills: [],
  items: [
    {
      topic: 'Keyword → what it usually points to',
      table: {
        headers: ['If the question says…', 'Prefer…'],
        rows: [
          ['least operational overhead / most automated', 'A managed feature over scripts, cron jobs or EC2 you run'],
          ['near real time / within seconds', 'Streaming (subscription filters, EventBridge, Kinesis), not export tasks or daily jobs'],
          ['every account, including new ones', 'Organizations-integrated: service-managed StackSets, delegated admin, org trail, SCPs'],
          ['cannot be changed or deleted, even by admins', 'Object Lock / Vault Lock compliance mode, SCPs, separate account'],
          ['roll back automatically', 'CloudWatch alarms on the deployment (CodeDeploy, CloudFormation rollback triggers, AppConfig)'],
          ['without downtime / minimal impact', 'Blue/green, canary, immutable; not all-at-once'],
          ['lowest cost', 'The cheapest option that still meets every stated requirement (re-read RPO/RTO)'],
          ['securely / no long-term credentials', 'IAM roles, Secrets Manager, IAM Roles Anywhere, Session Manager instead of SSH'],
        ],
      },
    },
    {
      topic: 'Method',
      details: [
        'Read the last sentence first: it says what is being asked (cost, speed, least effort, security).',
        'Underline hard constraints (Region, accounts, RPO/RTO, "must not").',
        'Eliminate answers that are manual, custom-built when a feature exists, or break a constraint; then compare the last two on the keyword.',
        'Flag long questions and come back: about 2.4 minutes per question.',
      ],
    },
  ],
};
