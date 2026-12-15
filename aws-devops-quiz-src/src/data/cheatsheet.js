// DOP-C02 cheatsheet, one entry per exam domain.
// Detail items: a string (plain bullet) or { name, text } (labelled example).
// Wrap code or names in backticks to show them as code.

const doc = (name, url) => ({ name, url });

export const cheatsheet = [
  {
    title: 'Domain 1: SDLC Automation (22%)',
    sections: [
      {
        title: 'CI/CD pipelines (CodePipeline, CodeBuild, CodeConnections)',
        content: [
          {
            topic: 'CodePipeline essentials',
            details: [
              'Stages contain actions: Source, Build, Test, Deploy, Approval, Invoke. Actions in a stage can run in parallel (same `runOrder`) or in sequence.',
              'V2 pipelines add triggers with filters on branches, file paths and Git tags, pipeline-level variables, and execution modes: `SUPERSEDED` (default), `QUEUED` and `PARALLEL`.',
              'Sources: GitHub, GitLab and Bitbucket through CodeConnections (formerly CodeStar Connections), S3, ECR. CodeCommit is closed to new customers, so expect GitHub-style sources.',
              'Manual approval actions publish to SNS with a custom message and review URL.',
              {
                name: 'Cross-account deploys',
                text: 'Use a customer managed KMS key for the artifact bucket (AWS managed keys cannot be shared). Allow the target account in the key policy and bucket policy. Create a role in the target account that the pipeline assumes for the deploy action.',
              },
              {
                name: 'Cross-Region actions',
                text: 'Each Region with an action needs its own artifact store bucket. CodePipeline copies artifacts between them for you.',
              },
            ],
            resources: [doc('CodePipeline User Guide', 'https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html')],
          },
          {
            topic: 'CodeBuild',
            details: [
              'buildspec phases: `install` → `pre_build` → `build` → `post_build`, then `artifacts`, `reports` and `cache`.',
              'Secrets go in `env` → `secrets-manager` or `parameter-store`; CodeBuild masks them in logs.',
              'Caching: S3 cache (shared between hosts) or local cache (source, Docker layer, custom). Use it for `~/.m2`, `node_modules` and similar.',
              'Run in a VPC to reach private resources (needs a NAT or VPC endpoints to reach the internet and AWS APIs).',
              'Webhooks with filter groups (`PUSH`, `PULL_REQUEST_CREATED`, `PULL_REQUEST_UPDATED`, branch/file path regex) build pull requests and report status back to GitHub.',
              'Report groups show test reports (JUnit, NUnit, Cucumber…) and coverage (JaCoCo, Cobertura, Clover, SimpleCov) with trends.',
            ],
            resources: [doc('Buildspec reference', 'https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html')],
          },
        ],
      },
      {
        title: 'Artifacts (CodeArtifact, ECR, Image Builder, Signer)',
        content: [
          {
            topic: 'Artifact stores',
            details: [
              'CodeArtifact: a domain holds repositories; upstream repositories chain together; one external connection per repository caches public packages (npmjs, PyPI, Maven Central, NuGet…). Domain and repository resource policies grant cross-account access.',
              'ECR: lifecycle policies expire old images; replication copies images across Regions or accounts; pull through cache mirrors public registries; tag immutability stops overwriting tags.',
              'ECR scanning: basic (OS packages, on push or manual) vs enhanced (Amazon Inspector, OS + language packages, continuous rescans).',
              'EC2 Image Builder: recipes + components + tests + schedule + distribution (copy to Regions, share with accounts or OUs).',
              'AWS Signer + Lambda code signing configurations reject unsigned or untrusted packages.',
            ],
          },
        ],
      },
      {
        title: 'Deployment strategies (CodeDeploy, Elastic Beanstalk, ECS, Lambda)',
        content: [
          {
            topic: 'CodeDeploy lifecycle hooks',
            table: {
              title: 'Hook order by compute platform',
              headers: ['Platform', 'Hooks you can script (in order)'],
              rows: [
                ['EC2 / on-premises (in-place)', '`ApplicationStop` → `BeforeInstall` → `AfterInstall` → `ApplicationStart` → `ValidateService`; with a load balancer also `BeforeBlockTraffic`/`AfterBlockTraffic` and `BeforeAllowTraffic`/`AfterAllowTraffic`'],
                ['ECS (blue/green)', '`BeforeInstall` → `AfterInstall` → `AfterAllowTestTraffic` → `BeforeAllowTraffic` → `AfterAllowTraffic`'],
                ['Lambda', '`BeforeAllowTraffic` → `AfterAllowTraffic`'],
              ],
            },
            details: [
              'Deployment configurations: `AllAtOnce`, `HalfAtATime`, `OneAtATime` (EC2); `Canary10Percent5Minutes`, `Linear10PercentEvery1Minute`, `AllAtOnce` (Lambda and ECS).',
              'Automatic rollback on deployment failure or on CloudWatch alarms. A rollback is a new deployment of the last good revision.',
              'EC2 needs the CodeDeploy agent and an instance profile that can read the revision from S3.',
            ],
            resources: [doc('AppSpec hooks', 'https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html')],
          },
          {
            topic: 'Elastic Beanstalk deployment policies',
            table: {
              headers: ['Policy', 'Downtime', 'Capacity during deploy', 'Rollback'],
              rows: [
                ['All at once', 'Yes', 'Reduced to zero', 'Redeploy'],
                ['Rolling', 'No', 'Reduced by one batch', 'Redeploy'],
                ['Rolling with additional batch', 'No', 'Full', 'Redeploy'],
                ['Immutable', 'No', 'Full (new temporary ASG)', 'Terminate new instances'],
                ['Traffic splitting', 'No', 'Full, canary % of traffic', 'Shift traffic back'],
                ['Blue/green (swap URLs)', 'No', 'Separate environment', 'Swap CNAME back'],
              ],
            },
            details: ['Customise with `.ebextensions/*.config` and `.platform/hooks` (Amazon Linux 2 and later).'],
          },
          {
            topic: 'Containers and serverless',
            details: [
              'ECS rolling updates: `minimumHealthyPercent`/`maximumPercent`, plus the deployment circuit breaker with rollback.',
              'ECS blue/green via CodeDeploy needs an ALB or NLB with two target groups, a production listener and an optional test listener.',
              'Lambda: versions are immutable; aliases point to versions and can split traffic by weight. SAM `DeploymentPreference` drives CodeDeploy canary/linear shifts with alarms and hook functions.',
              'AWS AppConfig: feature flags and configuration rolled out by deployment strategy, rolled back automatically on CloudWatch alarm.',
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Domain 2: Configuration Management and IaC (17%)',
    sections: [
      {
        title: 'CloudFormation in depth',
        content: [
          {
            topic: 'Safety features',
            details: [
              'Change sets preview changes (including replacements) before you run them.',
              'Stack policies protect resources during updates (for example deny `Update:Replace` on a database).',
              '`DeletionPolicy` (`Retain`, `Snapshot`, `Delete`) and `UpdateReplacePolicy` protect data when resources are removed or replaced.',
              'Termination protection stops stack deletion; rollback triggers roll back if alarms fire during or up to 180 minutes after an update.',
              'Drift detection compares live resources with the template.',
            ],
          },
          {
            topic: 'Bootstrapping and custom logic',
            details: [
              '`cfn-init` reads `AWS::CloudFormation::Init` metadata; `cfn-signal` + `CreationPolicy` (or a WaitCondition) makes the stack wait for success; `cfn-hup` re-applies metadata on updates.',
              'Auto Scaling groups: `UpdatePolicy` with `AutoScalingRollingUpdate` or `AutoScalingReplacingUpdate`.',
              {
                name: 'Custom resources',
                text: 'A Lambda (or SNS) handler receives Create, Update and Delete events and must PUT a SUCCESS or FAILED response to the pre-signed `ResponseURL`. If it never responds, the stack hangs until the timeout (one hour by default).',
              },
              'Reuse: nested stacks, modules, macros and transforms (for example `AWS::Serverless`), and exports/imports between stacks.',
              'Policy as code: cfn-lint and CloudFormation Guard in pipelines; CloudFormation Hooks enforce rules inside the service for every deployment.',
            ],
            resources: [doc('CloudFormation User Guide', 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html')],
          },
          {
            topic: 'StackSets',
            details: [
              'Deploy one template to many accounts and Regions.',
              'Service-managed permissions (Organizations): target OUs, automatic deployment to new accounts, delegated administrator possible.',
              'Self-managed permissions: you create `AWSCloudFormationStackSetAdministrationRole` and `AWSCloudFormationStackSetExecutionRole`.',
              'Tune `MaxConcurrentPercentage` and `FailureTolerancePercentage` to control rollout speed and safety.',
            ],
          },
        ],
      },
      {
        title: 'Multi-account setup and fleet configuration',
        content: [
          {
            topic: 'Account governance',
            details: [
              'AWS Organizations: OUs, SCPs (maximum permissions; they do not apply to the management account), delegated administrators for security services.',
              'Control Tower: landing zone, controls (preventive SCPs, detective Config rules, proactive Hooks), Account Factory; Account Factory for Terraform (AFT) and Customizations for Control Tower (CfCT) for GitOps account vending.',
              'Service Catalog: portfolios and products; launch constraints let users deploy without direct permissions.',
              'IAM Identity Center: permission sets assigned to groups per account.',
            ],
          },
          {
            topic: 'Systems Manager for configuration at scale',
            details: [
              'State Manager associations keep a desired state (install agents, apply settings) and fix drift on a schedule.',
              'Run Command with rate control (concurrency and error thresholds) for one-off changes across fleets.',
              'Patch Manager with patch baselines, patch groups and maintenance windows.',
              'Automation runbooks for multi-step tasks, run across accounts and Regions from a central account.',
              'Parameter Store (String, StringList, SecureString) for configuration; Distributor for packages; Quick Setup for common setups across an organization.',
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Domain 3: Resilient Cloud Solutions (15%)',
    sections: [
      {
        title: 'High availability and scaling',
        content: [
          {
            topic: 'Auto Scaling',
            details: [
              'Policies: target tracking (preferred), step, simple, scheduled and predictive scaling.',
              'Lifecycle hooks (`Pending:Wait`, `Terminating:Wait`) run custom actions; call `complete-lifecycle-action` or wait for the heartbeat timeout.',
              'Warm pools keep pre-initialised instances (Stopped, Hibernated or Running) for faster scale-out.',
              'Instance refresh replaces instances to roll out a new launch template, with checkpoints, minimum healthy percentage and skip matching.',
              'Use ELB health checks for web tiers, and set a health check grace period that covers boot time.',
              'Queue workers: scale on backlog per instance (queue depth divided by instances), not raw queue size.',
            ],
          },
          {
            topic: 'Containers, serverless and caching',
            details: [
              'ECS on EC2: capacity providers with managed scaling grow the Auto Scaling group to fit tasks; Service Auto Scaling scales task count.',
              'EKS: Horizontal Pod Autoscaler for pods; Karpenter, Cluster Autoscaler or EKS Auto Mode for nodes; Fargate profiles for serverless pods.',
              'Lambda: account concurrency is shared; reserved concurrency guarantees and caps; provisioned concurrency removes cold starts.',
              'API Gateway: stage/method throttling, usage plans with API keys, response caching, X-Ray tracing per stage.',
              'Put SQS in front of fragile downstream systems and limit consumer concurrency.',
              'Cache hot reads with ElastiCache (Multi-AZ with automatic failover) or CloudFront; keep app servers stateless.',
              'NLB cross-zone load balancing is off by default; ALB has it on. NAT gateways are zonal: one per AZ.',
            ],
          },
        ],
      },
      {
        title: 'Disaster recovery and multi-Region',
        content: [
          {
            topic: 'DR strategies',
            table: {
              headers: ['Strategy', 'RPO / RTO', 'Cost', 'Example'],
              rows: [
                ['Backup and restore', 'Hours', '$', 'AWS Backup cross-Region copies'],
                ['Pilot light', 'Minutes / tens of minutes', '$$', 'Data replicated, core services off or minimal'],
                ['Warm standby', 'Seconds / minutes', '$$$', 'Scaled-down full stack running'],
                ['Multi-site active/active', 'Near zero', '$$$$', 'Global tables, Aurora Global Database, Route 53 latency routing'],
              ],
            },
          },
          {
            topic: 'Services to know',
            details: [
              'Aurora Global Database: under 1 second replication lag, managed switchover/failover in about a minute.',
              'DynamoDB global tables: multi-Region, multi-active.',
              'RDS: Multi-AZ for AZ failure; cross-Region read replicas promoted for Region failure.',
              'S3 Cross-Region Replication; Replication Time Control gives a 15-minute SLA and metrics.',
              'Route 53: failover, latency, weighted and geolocation routing with health checks; Application Recovery Controller for readiness checks and routing controls.',
              'AWS Backup: organization policies, cross-account and cross-Region copies, Vault Lock (compliance mode = immutable).',
              'AWS Elastic Disaster Recovery: continuous block replication, RPO of seconds, RTO of minutes.',
              'AWS Fault Injection Service: chaos experiments with stop conditions on CloudWatch alarms.',
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Domain 4: Monitoring and Logging (15%)',
    sections: [
      {
        title: 'Collect, aggregate and store',
        content: [
          {
            topic: 'CloudWatch Logs',
            details: [
              'Unified CloudWatch agent collects OS metrics (memory, disk) and log files; manage its config in Parameter Store.',
              'Subscription filters stream to Kinesis Data Streams, Firehose, Lambda or OpenSearch; account-level filters cover every log group.',
              'Cross-account delivery: a CloudWatch Logs destination in the receiving account, with a destination policy listing sender accounts.',
              'Export to S3 (`CreateExportTask`) is a batch job, not real time.',
              'Retention from 1 day to 10 years or never expire; encrypt log groups with KMS; data protection policies mask sensitive data.',
            ],
          },
          {
            topic: 'Metrics',
            details: [
              'Embedded metric format (EMF): write metrics as structured logs, no PutMetricData calls.',
              'High-resolution metrics down to 1 second; metric streams send metrics to Firehose for third-party tools.',
              'Container Insights and Lambda Insights for container and function performance.',
              'Cross-account observability links source accounts to a monitoring account.',
            ],
          },
        ],
      },
      {
        title: 'Analyse and audit',
        content: [
          {
            topic: 'Finding problems',
            details: [
              'Metric filters turn log patterns into metrics, e.g. `{ $.status = 500 }`.',
              {
                name: 'Logs Insights',
                text: '`fields @timestamp, @message | filter level = "ERROR" | stats count() by bin(5m)` to chart errors over time.',
              },
              'Contributor Insights shows top-N contributors such as IPs or customers.',
              'Anomaly detection alarms for metrics with daily or weekly cycles; composite alarms to cut noise.',
              'Synthetics canaries test endpoints and user flows on a schedule; RUM measures real users.',
              'X-Ray / AWS Distro for OpenTelemetry for distributed tracing; Application Signals for service-level objectives.',
            ],
          },
          {
            topic: 'Audit trail',
            details: [
              'CloudTrail: management events on by default; data events (such as S3 object-level or Lambda invoke) cost extra; organization trails cover every account.',
              'Log file integrity validation produces signed digest files.',
              'CloudTrail Lake stores and queries events with SQL; CloudTrail Insights spots unusual API activity.',
              'AWS Config: resource configuration history and compliance timeline; aggregators give a multi-account view.',
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Domain 5: Incident and Event Response (14%)',
    sections: [
      {
        title: 'Event-driven response',
        content: [
          {
            topic: 'Amazon EventBridge',
            details: [
              'Rules match event patterns from AWS services (`aws.health`, `aws.guardduty`, `aws.config`, CloudTrail API calls…), custom apps and SaaS partners.',
              'Targets: Lambda, Step Functions, SQS, SNS, SSM Automation, ECS tasks, another event bus (cross-account or cross-Region) and more.',
              'Input transformers reshape events; retry policies and dead-letter queues protect delivery; archives allow replay.',
              'EventBridge Scheduler for one-off or recurring jobs.',
            ],
          },
          {
            topic: 'Common automated responses',
            details: [
              'Config rule non-compliant → automatic remediation with SSM Automation.',
              'GuardDuty finding → EventBridge → Step Functions to isolate an instance (swap security group, snapshot, tag).',
              'AWS Health scheduled change (such as instance retirement) → EventBridge → notify or run a runbook.',
              'ACM certificate approaching expiration (from 45 days by default) → EventBridge → SNS.',
              'Incident Manager response plans: engagement, escalation, chat channel and runbooks, started by alarms or events.',
            ],
          },
        ],
      },
      {
        title: 'Troubleshooting checklist',
        content: [
          {
            topic: 'Frequent exam scenarios',
            table: {
              headers: ['Symptom', 'Usual cause'],
              rows: [
                ['CodeDeploy: "No agent installed" or deployment stuck', 'Agent missing or stopped, or the instance profile cannot read S3 / reach the endpoints'],
                ['CloudFormation stack hangs on a custom resource', 'Lambda never responded to the ResponseURL'],
                ['ECS task cannot pull image or read secrets', 'Task execution role permissions, or no route to ECR / Secrets Manager (NAT or VPC endpoints)'],
                ['Lambda + SQS: one bad message blocks the batch', 'No DLQ / redrive policy, no partial batch response'],
                ['ASG instances terminated straight after launch', 'Health check grace period too short or failing ELB health check'],
                ['Cross-account pipeline cannot read artifacts', 'Artifact bucket uses the AWS managed KMS key'],
              ],
            },
            details: ['Session Manager gives shell access without SSH and logs sessions to S3 or CloudWatch Logs.'],
          },
        ],
      },
    ],
  },
  {
    title: 'Domain 6: Security and Compliance (17%)',
    sections: [
      {
        title: 'Identity and access at scale',
        content: [
          {
            topic: 'IAM toolkit',
            details: [
              'SCPs and resource control policies (RCPs) set organization-wide guardrails; SCPs never grant permissions.',
              'Permission boundaries cap what delegated admins can grant to roles they create.',
              'Session policies, ABAC with tags (`aws:PrincipalTag`, `aws:ResourceTag`), and condition keys such as `aws:SourceVpce` or `aws:PrincipalOrgID`.',
              'IAM Access Analyzer: external access findings, unused access findings, policy validation and policy generation from CloudTrail.',
              'Cross-account access to a KMS-encrypted resource needs the resource policy, the key policy and the caller identity policy to all allow it.',
            ],
          },
        ],
      },
      {
        title: 'Automated controls, data protection and monitoring',
        content: [
          {
            topic: 'Services and their jobs',
            table: {
              headers: ['Service', 'What it does'],
              rows: [
                ['GuardDuty', 'Threat detection from CloudTrail, VPC Flow Logs, DNS, EKS, S3, runtime monitoring'],
                ['Security Hub', 'Aggregates findings and runs standards checks (FSBP, CIS, PCI DSS)'],
                ['Inspector', 'Vulnerability scanning of EC2, ECR images and Lambda'],
                ['Macie', 'Finds sensitive data in S3'],
                ['Detective', 'Investigates findings with graph analysis'],
                ['Config + conformance packs', 'Compliance rules, remediation, compliance score'],
                ['Secrets Manager', 'Secret storage with automatic rotation and cross-account sharing'],
                ['KMS', 'Customer managed keys, key policies, grants, automatic rotation'],
                ['CloudHSM', 'Single-tenant HSMs under your control (FIPS 140-2 Level 3); KMS custom key store'],
                ['AWS WAF', 'Layer 7 rules on CloudFront, ALB, API Gateway: managed rule groups, rate-based rules, bot control'],
                ['Firewall Manager', 'Applies WAF, Shield Advanced, security group and Network Firewall policies across the organization'],
                ['Network Firewall', 'Stateful VPC firewall with domain lists and IPS rules'],
                ['Shield Advanced', 'DDoS protection with response team access and cost protection'],
                ['Security Lake', 'Central security data lake in OCSF format'],
              ],
            },
            details: [
              'Use a delegated administrator account and auto-enable for new accounts for GuardDuty, Security Hub, Inspector and Macie.',
              'S3 Block Public Access at account level (protected by SCP), Object Lock for immutability, default encryption with SSE-KMS and bucket keys.',
              'Private access to AWS APIs with VPC endpoints (gateway for S3 and DynamoDB, interface for most others) and endpoint policies.',
            ],
            resources: [doc('AWS Security Reference Architecture', 'https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/welcome.html')],
          },
        ],
      },
    ],
  },
];
