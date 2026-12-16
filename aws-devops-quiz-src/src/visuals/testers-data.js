// Data for the cheatsheet self-tests. Pure data, checked by `npm test`.

// ---------- scenario sorters ----------
export const sorters = {
  deploySorter: {
    title: 'Pick the deployment strategy',
    caption: 'Each scenario has one best fit. Read the constraint that rules out the others.',
    options: ['All at once', 'Rolling', 'Immutable', 'Blue/green', 'Canary'],
    rounds: [
      { scenario: 'A dev environment must be updated as fast as possible; brief downtime is fine.', answer: 'All at once', why: 'Fastest and cheapest; downtime is acceptable only outside production.' },
      { scenario: 'Production on Elastic Beanstalk: a failed deploy must never touch the instances that are serving traffic, and capacity must stay full.', answer: 'Immutable', why: 'New instances in a temporary Auto Scaling group; the old ones are only replaced once the new ones pass health checks.' },
      { scenario: 'A payment API must be able to switch back to the old version within seconds, keeping it fully running until the new one is confirmed.', answer: 'Blue/green', why: 'Two full environments; rollback is just moving traffic back.' },
      { scenario: 'A Lambda function should get 10% of traffic for 10 minutes, then the rest, rolling back on an error alarm.', answer: 'Canary', why: 'CodeDeploy canary on the alias weights, with alarms for automatic rollback.' },
      { scenario: 'An internal tool on 6 EC2 instances: cost matters most, reduced capacity for a few minutes is fine, no downtime.', answer: 'Rolling', why: 'In-place batches need no extra instances and keep the service up.' },
    ],
  },
  replaceSorter: {
    title: 'Will this update replace the resource?',
    caption: 'CloudFormation update behaviour for common property changes. Replacement means a new physical resource (and a new ID).',
    options: ['No interruption', 'Some interruption', 'Replacement'],
    rounds: [
      { scenario: 'Change InstanceType on an EBS-backed EC2 instance.', answer: 'Some interruption', why: 'The instance is stopped and started with the new type; same instance ID.' },
      { scenario: 'Change ImageId on an EC2 instance.', answer: 'Replacement', why: 'A new AMI needs a new instance.' },
      { scenario: 'Change BucketName on an S3 bucket.', answer: 'Replacement', why: 'Names are immutable, so a new bucket is created. Protect data with DeletionPolicy/UpdateReplacePolicy Retain.' },
      { scenario: 'Increase AllocatedStorage on an RDS DB instance.', answer: 'No interruption', why: 'Storage grows online.' },
      { scenario: 'Change the KeySchema of a DynamoDB table.', answer: 'Replacement', why: 'Keys cannot change, so a new table is created. Data is lost unless retained/exported.' },
      { scenario: 'Change Tags on an EC2 instance.', answer: 'No interruption', why: 'Tags update in place.' },
      { scenario: 'Change the GroupDescription of a security group.', answer: 'Replacement', why: 'The description is immutable, so a new security group is created.' },
    ],
  },
  drSorter: {
    title: 'Pick the DR strategy',
    caption: 'Cheapest strategy that still meets the stated RPO and RTO.',
    options: ['Backup and restore', 'Pilot light', 'Warm standby', 'Active/active'],
    rounds: [
      { scenario: 'Internal reporting: can lose a day of data and be down for a day. Lowest cost.', answer: 'Backup and restore', why: 'Hours of RPO/RTO are fine, so nothing needs to run in the second Region.' },
      { scenario: 'Data must be replicated continuously, but app servers can be started after a disaster; recovery within an hour is fine.', answer: 'Pilot light', why: 'Live data, compute off until needed: tens of minutes RTO.' },
      { scenario: 'A customer portal must recover within minutes; a small working copy may run all the time.', answer: 'Warm standby', why: 'Scaled-down but working stack; failover is scaling up and switching traffic.' },
      { scenario: 'A global trading app: no downtime and no data loss allowed, users in two continents.', answer: 'Active/active', why: 'Both Regions serve traffic with continuous replication.' },
    ],
  },
  securitySorter: {
    title: 'Which security service answers this?',
    caption: 'Match the question to the service built for it.',
    options: ['GuardDuty', 'Inspector', 'Macie', 'Security Hub', 'Detective', 'IAM Access Analyzer'],
    rounds: [
      { scenario: 'An instance is talking to a known crypto-mining server.', answer: 'GuardDuty', why: 'Threat detection from VPC Flow Logs, DNS, CloudTrail and runtime signals.' },
      { scenario: 'Which ECR images contain a critical CVE?', answer: 'Inspector', why: 'Vulnerability scanning of EC2, ECR images and Lambda.' },
      { scenario: 'Which S3 buckets hold passport numbers?', answer: 'Macie', why: 'Sensitive data discovery in S3.' },
      { scenario: 'One view of findings from all accounts, scored against the AWS Foundational Security Best Practices.', answer: 'Security Hub', why: 'Aggregation plus standards checks.' },
      { scenario: 'How did this suspicious role get used, from which IPs, over the last week?', answer: 'Detective', why: 'Behaviour graph for investigation.' },
      { scenario: 'Which roles have permissions they have not used in 90 days?', answer: 'IAM Access Analyzer', why: 'Unused access analysis (and external access findings).' },
    ],
  },
};

// ---------- put in order ----------
export const hookOrder = {
  title: 'Put the CodeDeploy hooks in order',
  caption: 'Only the hooks you can attach scripts or Lambda functions to.',
  sets: [
    { name: 'EC2 in-place', items: ['ApplicationStop', 'BeforeInstall', 'AfterInstall', 'ApplicationStart', 'ValidateService'], note: 'With a load balancer, BeforeBlockTraffic/AfterBlockTraffic come first and BeforeAllowTraffic/AfterAllowTraffic last.' },
    { name: 'ECS blue/green', items: ['BeforeInstall', 'AfterInstall', 'AfterAllowTestTraffic', 'BeforeAllowTraffic', 'AfterAllowTraffic'], note: 'AfterAllowTestTraffic is where integration tests hit the test listener.' },
    { name: 'Lambda', items: ['BeforeAllowTraffic', 'AfterAllowTraffic'], note: 'Both are Lambda hook functions around the alias shift.' },
  ],
};

// ---------- spot the fault ----------
const n = (id, x, y, icon, label, sub, kind) => ({ id, x, y, icon, label, sub, kind });
export const spotFault = {
  title: 'Spot the misconfiguration',
  caption: 'Each architecture has one component that breaks the requirement. Tap it.',
  scenarios: [
    {
      question: 'Requirement: private subnets in three AZs must keep internet access if any one AZ fails.',
      fault: 'nat',
      why: 'One NAT gateway lives in one AZ. If AZ a fails, all three subnets lose outbound access. Use a NAT gateway per AZ, each subnet routing to its own.',
      spec: {
        id: 'fault-nat', height: 500,
        lanes: [
          { label: 'AZ a', x: 5, y: 31, w: 790, h: 118 },
          { label: 'AZ b', x: 5, y: 196, w: 790, h: 118 },
          { label: 'AZ c', x: 5, y: 361, w: 790, h: 118 },
        ],
        nodes: [
          n('sa', 100, 90, 'SN', 'Private A', 'App subnet', 'network'),
          n('sb', 100, 255, 'SN', 'Private B', 'App subnet', 'network'),
          n('sc', 100, 420, 'SN', 'Private C', 'App subnet', 'network'),
          n('nat', 500, 90, 'NAT', 'NAT gateway', 'Public subnet A', 'network'),
          n('igw', 700, 90, 'IGW', 'Internet GW', 'VPC', 'network'),
          n('net', 900, 255, 'WWW', 'Internet', 'Package repos', 'user'),
        ],
        edges: [
          { from: 'sa', to: 'nat' }, { from: 'sb', to: 'nat' }, { from: 'sc', to: 'nat' },
          { from: 'nat', to: 'igw' }, { from: 'igw', to: 'net' },
        ],
      },
    },
    {
      question: 'Requirement: CodePipeline in the tooling account deploys artifacts into the production account.',
      fault: 'kms',
      why: 'The artifact bucket uses the AWS managed aws/s3 key, whose key policy cannot be changed, so production can never decrypt the artifact. Use a customer managed key that allows the production role.',
      spec: {
        id: 'fault-kms', height: 335,
        lanes: [
          { label: 'Tooling account', x: 5, y: 31, w: 590, h: 283 },
          { label: 'Production account', x: 605, y: 31, w: 390, h: 283 },
        ],
        nodes: [
          n('pipe', 100, 90, 'CP', 'CodePipeline', 'Release', 'dev'),
          n('bucket', 300, 90, 'S3', 'Artifacts', 'Versioned bucket', 'storage'),
          n('kms', 500, 90, 'KMS', 'aws/s3 key', 'AWS managed key', 'security'),
          n('build', 100, 255, 'CB', 'CodeBuild', 'Build + test', 'dev'),
          n('role', 700, 90, 'IAM', 'Deploy role', 'Trusts tooling', 'security'),
          n('cfn', 900, 90, 'CFN', 'CFN stack', 'CloudFormation', 'mgmt'),
        ],
        edges: [
          { from: 'pipe', to: 'bucket' }, { from: 'kms', to: 'bucket', dashed: true },
          { from: 'pipe', to: 'build' }, { from: 'kms', to: 'role', dashed: true, bad: true }, { from: 'role', to: 'cfn' },
        ],
      },
    },
    {
      question: 'Requirement: application logs from every account reach the security team\'s SIEM within a minute.',
      fault: 'export',
      why: 'CreateExportTask is a batch export that can take hours. Use a subscription filter to a cross-account destination and Firehose.',
      spec: {
        id: 'fault-logs', height: 200,
        lanes: [{ label: 'Workload account', x: 5, y: 31, w: 390, h: 138 }, { label: 'Security account', x: 405, y: 31, w: 590, h: 138 }],
        nodes: [
          n('lg', 100, 100, 'CW', 'Log groups', 'CloudWatch Logs', 'analytics'),
          n('export', 300, 100, 'EXP', 'Export task', 'Daily to S3', 'analytics'),
          n('s3', 500, 100, 'S3', 'Log bucket', 'Central', 'storage'),
          n('fh', 700, 100, 'FH', 'Firehose', 'Delivery', 'analytics'),
          n('siem', 900, 100, 'SIEM', 'SIEM', 'Detection', 'security'),
        ],
        edges: [{ from: 'lg', to: 'export' }, { from: 'export', to: 's3' }, { from: 's3', to: 'fh' }, { from: 'fh', to: 'siem' }],
      },
    },
    {
      question: 'Requirement: ECS tasks in private subnets with no NAT gateway must start and pull their images.',
      fault: 'endpoints',
      why: 'Without NAT, the tasks need VPC endpoints for ECR (ecr.api, ecr.dkr) and an S3 gateway endpoint (image layers), plus CloudWatch Logs if used.',
      spec: {
        id: 'fault-ecr', height: 200,
        lanes: [{ label: 'Private subnets', x: 5, y: 31, w: 590, h: 138 }],
        nodes: [
          n('svc', 100, 100, 'ECS', 'ECS service', 'Fargate tasks', 'compute'),
          n('role', 300, 100, 'IAM', 'Exec role', 'ECR pull allowed', 'security'),
          n('endpoints', 500, 100, 'VPC', 'Route table', 'No NAT, no VPCE', 'network'),
          n('ecr', 700, 100, 'ECR', 'ECR', 'Private repo', 'compute'),
          n('s3', 900, 100, 'S3', 'S3', 'Image layers', 'storage'),
        ],
        edges: [{ from: 'svc', to: 'role' }, { from: 'role', to: 'endpoints' }, { from: 'endpoints', to: 'ecr', bad: true, dashed: true }, { from: 'ecr', to: 's3' }],
      },
    },
  ],
};

// ---------- EventBridge pattern tester ----------
export const sampleEvents = [
  { id: 'ec2-stopped', label: 'EC2 instance stopped', event: { source: 'aws.ec2', 'detail-type': 'EC2 Instance State-change Notification', detail: { 'instance-id': 'i-0abc', state: 'stopped' } } },
  { id: 'ec2-running', label: 'EC2 instance running', event: { source: 'aws.ec2', 'detail-type': 'EC2 Instance State-change Notification', detail: { 'instance-id': 'i-0def', state: 'running' } } },
  { id: 'cfg-bad', label: 'Config: non-compliant', event: { source: 'aws.config', 'detail-type': 'Config Rules Compliance Change', detail: { configRuleName: 'restricted-ssh', newEvaluationResult: { complianceType: 'NON_COMPLIANT' } } } },
  { id: 'cfg-ok', label: 'Config: compliant', event: { source: 'aws.config', 'detail-type': 'Config Rules Compliance Change', detail: { configRuleName: 'restricted-ssh', newEvaluationResult: { complianceType: 'COMPLIANT' } } } },
  { id: 'gd-high', label: 'GuardDuty severity 8', event: { source: 'aws.guardduty', 'detail-type': 'GuardDuty Finding', detail: { severity: 8, type: 'CryptoCurrency:EC2/BitcoinTool.B!DNS' } } },
  { id: 'gd-low', label: 'GuardDuty severity 2', event: { source: 'aws.guardduty', 'detail-type': 'GuardDuty Finding', detail: { severity: 2, type: 'Recon:EC2/PortProbeUnprotectedPort' } } },
  { id: 'cp-failed', label: 'Pipeline failed', event: { source: 'aws.codepipeline', 'detail-type': 'CodePipeline Pipeline Execution State Change', detail: { pipeline: 'payments', state: 'FAILED' } } },
  { id: 'api-sg', label: 'API call: open security group', event: { source: 'aws.ec2', 'detail-type': 'AWS API Call via CloudTrail', detail: { eventSource: 'ec2.amazonaws.com', eventName: 'AuthorizeSecurityGroupIngress' } } },
];

export const patternChallenges = [
  { task: 'Match only non-compliant AWS Config evaluations.', target: ['cfg-bad'], start: '{\n  "source": ["aws.config"]\n}' },
  { task: 'Match GuardDuty findings with severity 7 or higher.', target: ['gd-high'], start: '{\n  "source": ["aws.guardduty"],\n  "detail": {\n    "severity": [7]\n  }\n}' },
  { task: 'Match EC2 instances that stopped or terminated (but not running).', target: ['ec2-stopped'], start: '{\n  "source": ["aws.ec2"]\n}' },
  { task: 'Match someone opening a security group, via CloudTrail.', target: ['api-sg'], start: '{\n  "source": ["aws.ec2"]\n}' },
];

// ---------- log filter tester ----------
export const sampleLogs = [
  '{"level":"INFO","path":"/api/orders","status":200,"latencyMs":120}',
  '{"level":"ERROR","path":"/api/orders","status":503,"latencyMs":2400}',
  '{"level":"WARN","path":"/api/payments","status":429,"latencyMs":80}',
  '{"level":"ERROR","path":"/api/payments","status":500,"latencyMs":900}',
  '{"level":"INFO","path":"/health","status":200,"latencyMs":3}',
  '2026-12-15T10:01:02Z ERROR payment-worker Timeout calling bank API',
  '2026-12-15T10:01:05Z WARN payment-worker Retrying request',
  '2026-12-15T10:02:00Z INFO healthcheck ok',
];

export const filterChallenges = [
  { task: 'Match every server error (status 500 or above) in the JSON logs.', target: [1, 3], start: '{ $.status = 200 }' },
  { task: 'Match slow order requests: path under /api/orders and latency over 1000 ms.', target: [1], start: '{ $.path = "/api/orders" }' },
  { task: 'Match plain-text (non-JSON) lines that are ERROR or WARN.', target: [5, 6], start: 'ERROR' },
  { task: 'Match every JSON log line that is not a health check.', target: [0, 1, 2, 3], start: '{ $.status > 0 }' },
];

// ---------- SCP Region checker ----------
export const SCP = {
  allowed: ['eu-west-1', 'eu-west-2'],
  global: ['iam:*', 'organizations:*', 'sts:*', 'route53:*', 'cloudfront:*', 'support:*', 'budgets:*'],
  exempt: 'arn:aws:iam::*:role/BreakGlass',
};
export const scpActions = ['ec2:RunInstances', 's3:PutObject', 'iam:CreateRole', 'cloudfront:CreateDistribution', 'sts:AssumeRole'];
export const scpRegions = ['eu-west-1', 'eu-west-2', 'us-east-1', 'ap-southeast-1'];
export const scpPrincipals = [
  { id: 'dev', label: 'Developer role (member account)' },
  { id: 'bg', label: 'BreakGlass role (member account)' },
  { id: 'mgmt', label: 'Admin in the management account' },
];

export const evaluateScp = (principal, action, region) => {
  if (principal === 'mgmt') return { allowed: true, why: 'SCPs never apply to the management account, so the Region deny has no effect (only IAM decides).' };
  if (principal === 'bg') return { allowed: true, why: 'The condition ArnNotLike aws:PrincipalArn excludes the BreakGlass role from the deny.' };
  const service = action.split(':')[0];
  if (SCP.global.includes(`${service}:*`)) return { allowed: true, why: `${service} is a global service listed in NotAction, so the Region deny does not apply to it.` };
  if (SCP.allowed.includes(region)) return { allowed: true, why: `${region} is in the allowed list, so the condition StringNotEquals aws:RequestedRegion is false and the deny does not apply.` };
  return { allowed: false, why: `${region} is not an allowed Region and ${service} is not exempt: the explicit Deny applies, whatever IAM allows.` };
};
