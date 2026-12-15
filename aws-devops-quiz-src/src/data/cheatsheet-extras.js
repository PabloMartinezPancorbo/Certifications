// Extra cheatsheet sections per domain: exam traps, "which service?"
// comparisons, and topics the question bank covers that the base sheet lacked.
// exam.config.js merges these into cheatsheet.js.

const doc = (name, path) => ({ name, url: `https://docs.aws.amazon.com/${path}` });

export const traps = {
  1: [
    'AWS managed KMS keys (aws/s3) cannot be used across accounts: cross-account pipelines need a customer managed key.',
    'Cross-Region pipeline actions need an artifact bucket in each Region.',
    'CodeBuild in a VPC gets no public IP: it needs a NAT gateway or VPC endpoints, not a public subnet.',
    'Building Docker images in CodeBuild needs privileged mode.',
    'ApplicationStop runs the script from the previous successful revision.',
    'Rollback in CodeDeploy is a new deployment of the last good revision, and alarm rollback only applies while a deployment is running.',
    'Elastic Beanstalk Immutable keeps old instances untouched until the new ones pass health checks.',
  ],
  2: [
    'SCPs do not apply to the management account, and they never grant permissions.',
    'A stack policy protects against updates, not deletion; termination protection stops deletion; DeletionPolicy and UpdateReplacePolicy protect the data.',
    'Only service-managed StackSets can auto-deploy to accounts that join an OU.',
    'A custom resource that never responds to its ResponseURL hangs the stack (default timeout 1 hour).',
    'User data runs only at first boot; cfn-hup applies metadata changes later.',
    'OpsWorks has reached end of life: answers pointing to it are usually wrong today.',
  ],
  3: [
    'NAT gateways are zonal: one per AZ, or an AZ failure cuts every private subnet off.',
    'NLB cross-zone load balancing is off by default; ALB has it on.',
    'Auto Scaling only replaces instances failing ELB health checks if its health check type is ELB.',
    'Read replicas scale reads; Multi-AZ gives failover. They solve different problems.',
    'DynamoDB global tables are multi-active; DynamoDB Streams + Lambda copying is the "custom" wrong answer.',
    'Scale SQS workers on backlog per instance, not raw queue depth or CPU.',
  ],
  4: [
    'Export tasks are batch, not real time; subscription filters stream.',
    'Each log group can have only two subscription filters.',
    'A KMS key on a log group needs the regional logs service principal in its key policy.',
    'Missing data handling and M-of-N decide whether a quiet metric alarms.',
    'IAM and other global services send CloudTrail events to EventBridge in us-east-1.',
    'Route 53 health checkers cannot reach private endpoints: use a CloudWatch alarm-based health check.',
  ],
  5: [
    '"AWS API Call via CloudTrail" events need CloudTrail recording in that Region.',
    'An EventBridge DLQ covers delivery failures to the target, not errors inside the target after it accepted the event.',
    'ECS secrets are fetched with the task execution role, not the task role.',
    'Exit code 137 means the container was killed, usually out of memory.',
    'UPDATE_ROLLBACK_FAILED is fixed with continue-update-rollback (optionally skipping resources).',
    'Isolate a compromised instance (security group swap + snapshots); do not terminate it and lose evidence.',
  ],
  6: [
    'An explicit Deny always wins; SCPs and RCPs only limit, never grant.',
    'Cross-account access to an encrypted resource needs the resource policy, the key policy and the caller\'s identity policy.',
    'Security groups have no deny rules; use network ACLs to block an IP range.',
    'Imported ACM certificates do not renew automatically.',
    'S3 object-level reads are CloudTrail data events, which are off by default.',
    'GuardDuty detects threats, Inspector finds vulnerabilities, Macie finds sensitive data, Detective investigates, Security Hub aggregates.',
  ],
};

const t = (title, headers, rows) => ({ title, headers, rows });

export const compare = {
  1: [
    {
      topic: 'Which deployment strategy?',
      table: t(null, ['Strategy', 'Extra capacity', 'Rollback speed', 'Typical services'], [
        ['All at once', 'None', 'Redeploy (slow)', 'Dev/test only'],
        ['Rolling (in-place)', 'None', 'Redeploy', 'CodeDeploy EC2, Beanstalk, ECS rolling'],
        ['Rolling with extra batch', 'One batch', 'Redeploy', 'Elastic Beanstalk'],
        ['Immutable', 'Full temporary fleet', 'Terminate new', 'Elastic Beanstalk, ASG instance refresh'],
        ['Blue/green', 'Full second environment', 'Instant (switch back)', 'CodeDeploy, Beanstalk URL swap'],
        ['Canary / linear', 'Depends on platform', 'Instant (shift back)', 'CodeDeploy Lambda/ECS, AppConfig, Beanstalk traffic splitting'],
      ]),
      resources: [doc('Deployment configurations in CodeDeploy', 'codedeploy/latest/userguide/deployment-configurations.html')],
    },
    {
      topic: 'Where do artifacts live?',
      table: t(null, ['Need', 'Use'], [
        ['Language packages (npm, PyPI, Maven), cached from public registries', 'CodeArtifact (upstreams + external connection)'],
        ['Container images, scanning, cross-Region copies', 'ECR (enhanced scanning, replication, immutable tags)'],
        ['Zip bundles, templates, pipeline artifacts', 'S3 (versioned, SSE-KMS)'],
        ['AMIs and golden container images on a schedule', 'EC2 Image Builder'],
        ['Proof a Lambda package came from your pipeline', 'AWS Signer + Lambda code signing'],
      ]),
      resources: [doc('What is CodeArtifact?', 'codeartifact/latest/ug/welcome.html')],
    },
  ],
  2: [
    {
      topic: 'Which configuration tool?',
      table: t(null, ['Need', 'Use', 'Not'], [
        ['Ongoing desired state on instances', 'SSM State Manager', 'Run Command (one-off)'],
        ['One-off command across a fleet with rate control', 'SSM Run Command', 'State Manager'],
        ['Multi-step operational workflow, approvals', 'SSM Automation / Step Functions', 'User data'],
        ['History of resource configuration + compliance', 'AWS Config', 'CloudTrail (API calls)'],
        ['Same template in many accounts/Regions', 'CloudFormation StackSets', 'Nested stacks'],
        ['Approved self-service products', 'Service Catalog', 'Broad IAM rights'],
      ]),
      resources: [doc('AWS Systems Manager capabilities', 'systems-manager/latest/userguide/what-is-systems-manager.html')],
    },
    {
      topic: 'Configuration values and secrets',
      table: t(null, ['', 'Parameter Store', 'Secrets Manager', 'AppConfig'], [
        ['Best for', 'Config values, AMI IDs, hierarchies', 'Credentials that rotate', 'Feature flags, dynamic config'],
        ['Rotation', 'No', 'Yes (managed or Lambda)', 'No'],
        ['Gradual rollout + rollback', 'No', 'No', 'Yes, with alarms'],
        ['Cross-account sharing', 'Advanced tier via RAM', 'Resource policy + CMK', 'Via roles'],
      ]),
      resources: [doc('Parameter Store', 'systems-manager/latest/userguide/systems-manager-parameter-store.html')],
    },
  ],
  3: [
    {
      topic: 'Which multi-Region data option?',
      table: t(null, ['Service', 'Writes', 'Typical lag', 'Failover'], [
        ['Aurora Global Database', 'One primary Region', 'Under 1 s', 'Managed switchover/failover, about a minute'],
        ['DynamoDB global tables', 'Every Region', 'About a second', 'None needed (multi-active)'],
        ['RDS cross-Region read replica', 'Primary only', 'Seconds to minutes', 'Promote replica (manual)'],
        ['S3 CRR (+ RTC)', 'Source bucket', '15 min SLA with RTC', 'Switch application/endpoint'],
        ['AWS Backup copies', 'n/a', 'Schedule-based', 'Restore'],
      ]),
      resources: [doc('Disaster recovery options in the cloud', 'whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html')],
    },
    {
      topic: 'Global traffic routing',
      table: t(null, ['Need', 'Use'], [
        ['Lowest latency Region per user', 'Route 53 latency routing + health checks'],
        ['Active/passive with automatic failover', 'Route 53 failover routing'],
        ['Static anycast IPs, TCP/UDP, failover in seconds', 'Global Accelerator'],
        ['Cache content at the edge, origin failover', 'CloudFront origin groups'],
        ['Reliable manual Region switch', 'Application Recovery Controller routing controls'],
      ]),
      resources: [doc('Choosing a routing policy', 'Route53/latest/DeveloperGuide/routing-policy.html')],
    },
  ],
  4: [
    {
      topic: 'CloudTrail vs Config vs CloudWatch',
      table: t(null, ['Question', 'Answer with'], [
        ['Who called which API, and when?', 'CloudTrail (management events; data events for object level)'],
        ['What did this resource look like, and is it compliant?', 'AWS Config'],
        ['How is it performing right now? Alert me.', 'CloudWatch metrics and alarms'],
        ['What happened inside the app?', 'CloudWatch Logs / Logs Insights'],
        ['Which downstream call is slow?', 'X-Ray / OpenTelemetry traces'],
        ['Is the API call rate unusual?', 'CloudTrail Insights'],
      ]),
      resources: [doc('What is CloudTrail?', 'awscloudtrail/latest/userguide/cloudtrail-user-guide.html')],
    },
    {
      topic: 'Getting log data out',
      table: t(null, ['Method', 'Latency', 'Use for'], [
        ['Subscription filter → Kinesis / Firehose / Lambda', 'Seconds', 'Central logging, SIEM, real-time analysis'],
        ['Metric filter', 'About a minute', 'Alarms on log patterns'],
        ['Export task to S3', 'Hours (batch)', 'One-off archive'],
        ['Logs Insights', 'Query on demand', 'Investigation'],
        ['Metric streams → Firehose', 'Minutes', 'Metrics to third-party tools or S3'],
      ]),
      resources: [doc('Real-time processing with subscriptions', 'AmazonCloudWatch/latest/logs/Subscriptions.html')],
    },
  ],
  5: [
    {
      topic: 'Which messaging service?',
      table: t(null, ['Service', 'Pattern', 'Ordering', 'Replay'], [
        ['EventBridge', 'Event routing with content filters', 'No', 'Archive + replay'],
        ['SNS', 'Fan-out push to many subscribers', 'FIFO topics only', 'No (FIFO archive aside)'],
        ['SQS', 'Queue for one consumer group, buffering', 'FIFO queues per group', 'No'],
        ['Kinesis Data Streams', 'High-throughput stream, many readers', 'Per shard', 'Yes, within retention'],
        ['Step Functions', 'Orchestrated workflow with retries', 'Defined by workflow', 'Redrive executions'],
      ]),
      resources: [doc('Amazon EventBridge event buses', 'eventbridge/latest/userguide/eb-event-bus.html')],
    },
    {
      topic: 'First place to look when something fails',
      table: t(null, ['Failure', 'Look at'], [
        ['CodePipeline action failed', 'The linked CodeBuild/CodeDeploy/CloudFormation details'],
        ['CodeDeploy instance failed', 'Lifecycle event log, /var/log/aws/codedeploy-agent/'],
        ['CloudFormation create/update failed', 'Stack events (first FAILED reason)'],
        ['Auto Scaling cannot launch', 'Activity history'],
        ['ECS task stopped', 'Stopped reason + exit code + container logs'],
        ['EKS pod failing', 'kubectl describe pod (events), kubectl logs --previous'],
        ['Synthetics canary failed', 'Screenshots, HAR file, canary logs'],
      ]),
      resources: [doc('Troubleshoot CodeDeploy', 'codedeploy/latest/userguide/troubleshooting.html')],
    },
  ],
  6: [
    {
      topic: 'Which security service?',
      table: t(null, ['Service', 'It answers'], [
        ['GuardDuty', 'Is something malicious happening? (threats)'],
        ['Inspector', 'What is vulnerable? (EC2, ECR, Lambda)'],
        ['Macie', 'Where is sensitive data in S3?'],
        ['Security Hub', 'One view of findings + standards checks'],
        ['Detective', 'How did this finding happen? (investigation graph)'],
        ['IAM Access Analyzer', 'Who outside can reach this? What access is unused?'],
        ['Security Lake', 'Central security data lake (OCSF)'],
        ['Audit Manager', 'Evidence for audits (SOC 2, PCI…)'],
      ]),
      resources: [doc('AWS security services overview', 'whitepapers/latest/aws-overview/security-services.html')],
    },
    {
      topic: 'Network protection layers',
      table: t(null, ['Layer', 'Service', 'Can deny?'], [
        ['Edge / web requests', 'AWS WAF (on CloudFront, ALB, API Gateway)', 'Yes, rules and rate limits'],
        ['DDoS', 'Shield Standard (free) / Shield Advanced', 'Absorbs attacks; SRT with Advanced'],
        ['VPC traffic inspection', 'Network Firewall', 'Yes, stateful and domain rules'],
        ['Subnet', 'Network ACL', 'Yes (stateless)'],
        ['Instance / ENI', 'Security group', 'No, allow rules only (stateful)'],
        ['DNS', 'Route 53 Resolver DNS Firewall', 'Yes, block domains'],
        ['Org-wide policy', 'Firewall Manager', 'Applies the above everywhere'],
      ]),
      resources: [doc('Infrastructure protection', 'wellarchitected/latest/security-pillar/infrastructure-protection.html')],
    },
  ],
};

// Topics the question bank tests that the base cheatsheet was thin on.
export const moreTopics = {
  1: {
    topic: 'Testing in the pipeline',
    details: [
      'Exit codes decide everything: CodeBuild, CodeDeploy hooks and container health checks all treat non-zero as failure.',
      'Load test in an ephemeral, production-like stack created from the same IaC, then delete it.',
      'Lambda invoke actions must call PutJobSuccessResult / PutJobFailureResult or the action times out.',
      'Step Functions and Device Farm can be pipeline actions for complex or mobile testing.',
    ],
    resources: [doc('CodePipeline action types', 'codepipeline/latest/userguide/action-reference.html')],
  },
  2: {
    topic: 'Patching, inventory and compliance',
    details: [
      'Patch Manager: patch baselines (approval rules with delays), patch policies through Quick Setup, maintenance windows running AWS-RunPatchBaseline.',
      'Inventory + Resource Data Sync to S3 → Athena queries across accounts.',
      'Systems Manager Compliance reports patch and association status; Config rules can read inventory (e.g. banned applications).',
      'Default Host Management Configuration manages instances without per-instance profiles.',
    ],
    resources: [doc('Patch Manager', 'systems-manager/latest/userguide/patch-manager.html')],
  },
  4: {
    topic: 'Real-time and SQL analysis',
    details: [
      'Kinesis Data Streams + Managed Service for Apache Flink for windowed, real-time aggregation; enhanced fan-out for many consumers.',
      'Athena over S3 logs: partition by date (partition projection), deliver Flow Logs as Parquet.',
      'QuickSight dashboards on Athena for business views; CloudWatch dashboards for operations (cross-account, cross-Region).',
    ],
    resources: [doc('Querying AWS service logs with Athena', 'athena/latest/ug/querying-aws-service-logs.html')],
  },
  6: {
    topic: 'Encryption and identity details',
    details: [
      'Enforce TLS with aws:SecureTransport; EBS encryption by default per Region; KMS automatic rotation keeps the key ID.',
      'CloudHSM for single-tenant FIPS 140-2 Level 3 keys (or as a KMS custom key store).',
      'ABAC: compare aws:PrincipalTag with aws:ResourceTag, protect the tag keys with an SCP.',
      'Require MFA with aws:MultiFactorAuthPresent; require IMDSv2; IAM Roles Anywhere removes long-term keys on-premises.',
    ],
    resources: [doc('IAM policy evaluation logic', 'IAM/latest/UserGuide/reference_policies_evaluation-logic.html')],
  },
};
