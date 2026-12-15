// Architecture lessons (originally the separate DevOps at Work page, PR #2),
// now shown inside the cheatsheet. Each has a diagram (hand-drawn in diagrams.js
// via `diagram`, otherwise generated from `steps` + optional `topology`),
// an exam distinction, a sandbox exercise and an AWS docs link. `lab` names an
// interactive lab in labs/.
export const lessons = [
  {
    "id": "pipeline",
    "domain": 1,
    "title": "Cross-account delivery",
    "summary": "A tooling account orchestrates releases into a workload account.",
    "doc": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html",
    "steps": [
      {
        "name": "Source",
        "service": "CodeConnections",
        "text": "A pull request triggers a source action; a merge to the release branch starts the deployment pipeline.",
        "icon": "GH",
        "kind": "dev"
      },
      {
        "name": "Build + test",
        "service": "CodeBuild",
        "text": "Compile, run unit and integration tests; a nonzero exit status fails the build. Publish reports and an immutable artefact.",
        "icon": "CB",
        "kind": "dev"
      },
      {
        "name": "Artifact store",
        "service": "S3 + KMS",
        "text": "The tooling account stores encrypted artifacts. Cross-account access requires a customer-managed KMS key and appropriate bucket/key permissions.",
        "icon": "KMS",
        "kind": "security"
      },
      {
        "name": "Deploy role",
        "service": "AWS STS",
        "text": "CodePipeline assumes a role trusted by the target account. Limit that role to the deployment action and artifact access.",
        "icon": "STS",
        "kind": "security"
      },
      {
        "name": "Production",
        "service": "CodeDeploy",
        "text": "Deploy the same tested artifact. Check alarms and health, then promote or roll back.",
        "icon": "CD",
        "kind": "dev"
      }
    ],
    "distinction": "A cross-Region action also needs an artifact store in its own Region. KMS authorization is distinct from S3 authorization.",
    "practice": "Create a tooling and test account; use a versioned artifact bucket and customer-managed key; configure role trust and scoped policies; run a deployment and inspect CloudTrail.",
    "diagram": "pipeline"
  },
  {
    "id": "tests",
    "domain": 1,
    "title": "Test gates and buildspec",
    "summary": "Follow code from commit to a release decision.",
    "doc": "https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html",
    "steps": [
      {
        "name": "Install",
        "service": "Runtime + deps",
        "text": "Use pinned dependencies and runtimes; retrieve secrets with Secrets Manager or Parameter Store.",
        "icon": "CB",
        "kind": "dev"
      },
      {
        "name": "Pre-build",
        "service": "Lint + preparation",
        "text": "Fail early on lint, schema or configuration errors. Avoid printing secrets.",
        "icon": "LNT",
        "kind": "dev"
      },
      {
        "name": "Build",
        "service": "Unit + integration",
        "text": "Publish machine-readable reports. A failing command should return nonzero; reports alone do not enforce coverage thresholds.",
        "icon": "CB",
        "kind": "dev"
      },
      {
        "name": "Staging",
        "service": "Load + smoke",
        "text": "Run realistic load tests against an isolated environment and verify p95 latency, errors and throughput.",
        "icon": "LT",
        "kind": "compute"
      },
      {
        "name": "Release gate",
        "service": "Approval + deploy",
        "text": "Require objective thresholds; stop deployment on failure. Manual approval is useful where human change control is required.",
        "icon": "CP",
        "kind": "dev"
      }
    ],
    "distinction": "Test reports expose results; the build must explicitly fail when required thresholds are not met.",
    "practice": "Use buildspec version 0.2; run your test command; configure a report group; add a deliberately failing test and confirm deployment never starts.",
    "code": "version: 0.2\nphases:\n  build:\n    commands:\n      - pytest --junitxml=reports/junit.xml\nreports:\n  unit-tests:\n    files:\n      - junit.xml\n    base-directory: reports\n    file-format: JUNITXML"
  },
  {
    "id": "traffic",
    "domain": 1,
    "title": "Blue/green and canary release",
    "summary": "Compare traffic shifting and alarm-based rollback.",
    "doc": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-steps-ecs.html",
    "steps": [
      {
        "name": "Blue",
        "service": "Current revision",
        "text": "The production listener initially sends traffic to the existing target group.",
        "icon": "TG",
        "kind": "network"
      },
      {
        "name": "Green",
        "service": "Replacement task set",
        "text": "CodeDeploy starts a replacement task set; the optional test listener can validate it before production traffic.",
        "icon": "TG",
        "kind": "network"
      },
      {
        "name": "Shift",
        "service": "Canary / linear",
        "text": "Shift a small fraction or increment traffic over time. All-at-once is faster but exposes more traffic immediately.",
        "icon": "CD",
        "kind": "dev"
      },
      {
        "name": "Observe",
        "service": "CloudWatch alarms",
        "text": "Monitor errors, latency and deployment lifecycle validation. Alarm-triggered rollback can restore the previous revision.",
        "icon": "CW",
        "kind": "analytics"
      },
      {
        "name": "Complete",
        "service": "Terminate old tasks",
        "text": "After successful deployment and any configured wait period, the old task set can be terminated.",
        "icon": "ECS",
        "kind": "compute"
      }
    ],
    "distinction": "Lambda aliases can shift weighted traffic between versions; ECS CodeDeploy uses target groups. Do not confuse the two mechanisms.",
    "practice": "Deploy a test service to two target groups, configure an error alarm, shift traffic in staging and deliberately trigger rollback.",
    "topology": {
      "rows": [
        [
          0,
          1
        ],
        [
          2
        ],
        [
          3
        ],
        [
          4
        ]
      ],
      "edges": [
        [
          0,
          2
        ],
        [
          1,
          2
        ],
        [
          2,
          3
        ],
        [
          3,
          4
        ]
      ]
    },
    "lab": "traffic"
  },
  {
    "id": "artifacts",
    "domain": 1,
    "title": "Immutable artifacts and supply chain",
    "summary": "Trace provenance from dependencies to deployed workload.",
    "doc": "https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html",
    "steps": [
      {
        "name": "Dependencies",
        "service": "CodeArtifact",
        "text": "Use controlled repositories and upstreams; scope token and repository access.",
        "icon": "CA",
        "kind": "dev"
      },
      {
        "name": "Build",
        "service": "Image or package",
        "text": "Produce an immutable version tied to the source revision.",
        "icon": "PKG",
        "kind": "dev"
      },
      {
        "name": "Scan",
        "service": "ECR + Inspector",
        "text": "Scan images for vulnerabilities; enhanced scanning includes OS and supported language packages.",
        "icon": "ECR",
        "kind": "compute"
      },
      {
        "name": "Store",
        "service": "ECR / S3",
        "text": "Use lifecycle rules and immutable tags where appropriate; deploy by digest to pin the image.",
        "icon": "ECR",
        "kind": "compute"
      },
      {
        "name": "Promote",
        "service": "Same artifact",
        "text": "Promote the tested artifact between environments instead of rebuilding it.",
        "icon": "CD",
        "kind": "dev"
      }
    ],
    "distinction": "CodeArtifact stores packages; ECR stores container images. Use Signer for supported signing workflows.",
    "practice": "Build an image, push it with an immutable tag, record its digest, inspect findings and deploy that digest."
  },
  {
    "id": "iac",
    "domain": 2,
    "title": "CDK, SAM and CloudFormation",
    "summary": "Trace an infrastructure change before it reaches AWS.",
    "doc": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html",
    "steps": [
      {
        "name": "Define",
        "service": "CDK / SAM / YAML",
        "text": "CDK synthesizes CloudFormation templates; SAM transforms serverless resources.",
        "icon": "CDK",
        "kind": "dev"
      },
      {
        "name": "Validate",
        "service": "Lint + policy",
        "text": "Validate syntax and use Guard rules or Hooks for governance. A template being valid does not guarantee successful deployment.",
        "icon": "LNT",
        "kind": "dev"
      },
      {
        "name": "Preview",
        "service": "Change set",
        "text": "Inspect additions, modifications, deletions and replacements; inspect dependencies and data retention.",
        "icon": "CFN",
        "kind": "mgmt"
      },
      {
        "name": "Execute",
        "service": "CloudFormation",
        "text": "CloudFormation provisions resources in dependency order; stack policies can protect updates.",
        "icon": "CFN",
        "kind": "mgmt"
      },
      {
        "name": "Verify",
        "service": "Drift + rollback",
        "text": "Check stack events and drift. Retain or snapshot data using appropriate deletion and replacement policies.",
        "icon": "CFN",
        "kind": "mgmt"
      }
    ],
    "distinction": "A stack policy protects updates, not deletion; termination protection prevents stack deletion. Change sets do not guarantee success.",
    "practice": "Synthesize a sample CDK stack, create a change set changing a replacement-sensitive property, inspect it without executing, then delete the test stack."
  },
  {
    "id": "stacksets",
    "domain": 2,
    "title": "Multi-account StackSets",
    "summary": "Deploy consistent infrastructure to accounts and Regions.",
    "doc": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html",
    "steps": [
      {
        "name": "Template",
        "service": "Central StackSet",
        "text": "Define a reusable baseline such as a Config rule or IAM role.",
        "icon": "SS",
        "kind": "mgmt"
      },
      {
        "name": "Scope",
        "service": "Accounts / OUs",
        "text": "Service-managed permissions use Organizations trusted access; self-managed permissions require administration/execution roles.",
        "icon": "OU",
        "kind": "account"
      },
      {
        "name": "Batch",
        "service": "Operation prefs",
        "text": "Set Region order, concurrency and failure tolerance. Strict mode constrains concurrency according to remaining failure tolerance.",
        "icon": "OPS",
        "kind": "mgmt"
      },
      {
        "name": "Instances",
        "service": "Account × Region",
        "text": "Each target account/Region has a stack instance; monitor individual failures and drift.",
        "icon": "CFN",
        "kind": "mgmt"
      },
      {
        "name": "Repair",
        "service": "Retry failed targets",
        "text": "Investigate stack events, resolve permissions or quota issues, then retry affected instances.",
        "icon": "CFN",
        "kind": "mgmt"
      }
    ],
    "distinction": "Automatic deployment to new accounts in targeted OUs is a service-managed StackSets feature.",
    "practice": "Deploy a harmless baseline to a test OU; choose low concurrency and zero failure tolerance; inspect per-account operation results.",
    "diagram": "stacksets",
    "lab": "stacksets"
  },
  {
    "id": "fleet",
    "domain": 2,
    "title": "Systems Manager fleet management",
    "summary": "Choose the right automation mechanism for fleet operations.",
    "doc": "https://docs.aws.amazon.com/systems-manager/latest/userguide/what-is-systems-manager.html",
    "steps": [
      {
        "name": "Register",
        "service": "Managed nodes",
        "text": "SSM Agent, IAM role and network access to SSM endpoints allow managed-node operations.",
        "icon": "SSM",
        "kind": "mgmt"
      },
      {
        "name": "Inventory",
        "service": "Collect metadata",
        "text": "Inventory reports software and configuration; tags target the correct machines.",
        "icon": "SSM",
        "kind": "mgmt"
      },
      {
        "name": "Enforce",
        "service": "State Manager",
        "text": "Associations apply desired state repeatedly; Run Command executes one-off commands.",
        "icon": "SSM",
        "kind": "mgmt"
      },
      {
        "name": "Patch",
        "service": "Patch Manager",
        "text": "Define baselines and scan/install operations; schedule controlled maintenance windows.",
        "icon": "SSM",
        "kind": "mgmt"
      },
      {
        "name": "Orchestrate",
        "service": "Automation",
        "text": "Run multi-step runbooks with rate controls, approvals where appropriate and execution history.",
        "icon": "SSM",
        "kind": "mgmt"
      }
    ],
    "distinction": "Use State Manager for ongoing desired state, Run Command for immediate tasks, Automation for multi-step workflows.",
    "practice": "Register a test instance without inbound SSH, create an inventory association, run a read-only command, then inspect compliance."
  },
  {
    "id": "accounts",
    "domain": 2,
    "title": "Landing zone and account vending",
    "summary": "Scale governance without granting broad access to developers.",
    "doc": "https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html",
    "steps": [
      {
        "name": "Organization",
        "service": "Management account",
        "text": "Organize accounts into OUs and establish central governance.",
        "icon": "ORG",
        "kind": "account"
      },
      {
        "name": "Landing zone",
        "service": "Control Tower",
        "text": "Configure the landing zone, shared security/audit and logging accounts, and controls.",
        "icon": "CTW",
        "kind": "mgmt"
      },
      {
        "name": "Provision",
        "service": "Account Factory",
        "text": "Vend accounts with a standard baseline; AFT supports Terraform-based account customization.",
        "icon": "AF",
        "kind": "mgmt"
      },
      {
        "name": "Access",
        "service": "IAM Identity Center",
        "text": "Assign groups permission sets for workload accounts; SCPs define guardrails, not permissions.",
        "icon": "ID",
        "kind": "security"
      },
      {
        "name": "Govern",
        "service": "Controls + drift",
        "text": "Preventive, detective and proactive controls serve different purposes; investigate drift and noncompliance.",
        "icon": "CFN",
        "kind": "mgmt"
      }
    ],
    "distinction": "An SCP does not apply to the management account; delegated administration avoids routine use of that account.",
    "practice": "Map a test OU and account baseline, then inspect available controls and permission-set assignments; do not create chargeable accounts unnecessarily.",
    "diagram": "landingzone"
  },
  {
    "id": "dr",
    "domain": 3,
    "title": "Disaster recovery design",
    "summary": "Choose a recovery architecture based on RPO, RTO and cost.",
    "doc": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html",
    "steps": [
      {
        "name": "Backup",
        "service": "Backup and restore",
        "text": "Restore data and provision infrastructure after disruption; usually lowest standby cost.",
        "icon": "BAK",
        "kind": "storage"
      },
      {
        "name": "Pilot light",
        "service": "Replicated core",
        "text": "Data and essential components persist in the recovery Region; start or deploy the rest.",
        "icon": "PL",
        "kind": "database"
      },
      {
        "name": "Warm standby",
        "service": "Scaled-down stack",
        "text": "A functioning secondary stack runs continuously; scale it up on failover.",
        "icon": "WS",
        "kind": "compute"
      },
      {
        "name": "Active/active",
        "service": "Serving Regions",
        "text": "Multiple Regions serve traffic; data consistency and conflict management require careful design.",
        "icon": "AA",
        "kind": "network"
      },
      {
        "name": "Exercise",
        "service": "Failover + failback",
        "text": "Test actual recovery and restore integrity, then measure RTO and RPO against business objectives.",
        "icon": "FIS",
        "kind": "mgmt"
      }
    ],
    "distinction": "Recovery time objective is allowable downtime; recovery point objective is allowable data loss measured in time. Neither is a service guarantee.",
    "practice": "Use a tabletop failure with a timestamped backup; calculate lost data time and recovery duration; test a restore into isolation.",
    "topology": {
      "rows": [
        [
          0,
          1
        ],
        [
          2,
          3
        ],
        [
          4
        ]
      ],
      "edges": [
        [
          0,
          4
        ],
        [
          1,
          4
        ],
        [
          2,
          4
        ],
        [
          3,
          4
        ]
      ]
    },
    "lab": "dr"
  },
  {
    "id": "scaling",
    "domain": 3,
    "title": "Queue-driven Auto Scaling",
    "summary": "Scale workers by backlog per instance rather than raw queue depth.",
    "doc": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html",
    "steps": [
      {
        "name": "Requests",
        "service": "Producers",
        "text": "A burst of tasks arrives independently of worker capacity.",
        "icon": "APP",
        "kind": "user"
      },
      {
        "name": "Buffer",
        "service": "Amazon SQS",
        "text": "Queue decouples producers and consumers; configure visibility timeout and dead-letter redrive.",
        "icon": "SQS",
        "kind": "integration"
      },
      {
        "name": "Metric",
        "service": "Backlog / workers",
        "text": "Divide visible messages by in-service worker count; choose a target using allowable queue latency and processing time.",
        "icon": "CW",
        "kind": "analytics"
      },
      {
        "name": "Policy",
        "service": "Target tracking",
        "text": "The scaling policy adjusts desired capacity; account for startup, warmup and quotas.",
        "icon": "ASG",
        "kind": "compute"
      },
      {
        "name": "Drain",
        "service": "Workers + DLQ",
        "text": "Workers process idempotently and delete successful messages. Monitor age of oldest message and failures.",
        "icon": "EC2",
        "kind": "compute"
      }
    ],
    "distinction": "A common target approximation is acceptable latency / average processing time per message.",
    "practice": "Use the calculator below; compare the implied worker count, then inspect queue age and processing latency under a synthetic burst.",
    "lab": "scaling"
  },
  {
    "id": "az",
    "domain": 3,
    "title": "Multi-AZ application health",
    "summary": "Remove single-AZ and unhealthy-target dependencies.",
    "doc": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html",
    "steps": [
      {
        "name": "Ingress",
        "service": "ALB across AZs",
        "text": "Enable subnets in multiple AZs and register healthy targets.",
        "icon": "ELB",
        "kind": "network"
      },
      {
        "name": "Compute A",
        "service": "Auto Scaling group",
        "text": "Run stateless application instances or tasks across AZs.",
        "icon": "ASG",
        "kind": "compute"
      },
      {
        "name": "Compute B",
        "service": "Healthy capacity",
        "text": "Health checks route new requests away from unhealthy targets; replacement capacity can take time.",
        "icon": "ASG",
        "kind": "compute"
      },
      {
        "name": "Database",
        "service": "RDS Multi-AZ",
        "text": "A Multi-AZ DB instance deployment has a synchronous standby for failover, not a read-scaling replica.",
        "icon": "RDS",
        "kind": "database"
      },
      {
        "name": "Recovery",
        "service": "Failover validation",
        "text": "Retry with backoff, test DNS and connection recovery, and measure actual impact.",
        "icon": "R53",
        "kind": "network"
      }
    ],
    "distinction": "A Multi-AZ DB cluster is different from the traditional Multi-AZ DB instance deployment. Read replicas and cross-Region recovery solve distinct needs.",
    "practice": "In a non-production environment, mark a target unhealthy and watch target health; verify requests still reach remaining healthy targets.",
    "topology": {
      "rows": [
        [
          0
        ],
        [
          1,
          2
        ],
        [
          3
        ],
        [
          4
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          0,
          2
        ],
        [
          1,
          3
        ],
        [
          2,
          3
        ],
        [
          3,
          4
        ]
      ]
    }
  },
  {
    "id": "containers",
    "domain": 3,
    "title": "ECS and EKS scaling layers",
    "summary": "Separate workload scaling from infrastructure scaling.",
    "doc": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-capacity-providers.html",
    "steps": [
      {
        "name": "Load",
        "service": "Requests + metrics",
        "text": "Use CPU, memory, request count or a suitable custom demand metric.",
        "icon": "STS",
        "kind": "security"
      },
      {
        "name": "Workload",
        "service": "Service AS / HPA",
        "text": "ECS Service Auto Scaling changes task count; Kubernetes HPA changes pod replica count.",
        "icon": "HPA",
        "kind": "compute"
      },
      {
        "name": "Placement",
        "service": "Scheduler",
        "text": "Placement depends on available capacity, resource requests, constraints and networking.",
        "icon": "SCH",
        "kind": "compute"
      },
      {
        "name": "Capacity",
        "service": "EC2 / Karpenter",
        "text": "ECS capacity providers or Kubernetes node provisioning scale infrastructure; Fargate abstracts node management.",
        "icon": "EC2",
        "kind": "compute"
      },
      {
        "name": "Verify",
        "service": "Pending + health",
        "text": "Check pending tasks/pods, quota, subnet IP capacity, image access and readiness.",
        "icon": "CHK",
        "kind": "mgmt"
      }
    ],
    "distinction": "Scaling pods or tasks does not guarantee sufficient EC2 capacity. Diagnose scheduler events before blindly increasing desired count.",
    "practice": "Set a small resource request in a sandbox deployment, observe scaling and pending workloads, then inspect scheduler or service events.",
    "topology": {
      "rows": [
        [
          0
        ],
        [
          1
        ],
        [
          2,
          3
        ],
        [
          4
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          3,
          2
        ],
        [
          2,
          4
        ]
      ]
    }
  },
  {
    "id": "logs",
    "domain": 4,
    "title": "Centralised observability pipeline",
    "summary": "Distinguish log storage, metrics, streaming and analytics.",
    "doc": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Subscriptions.html",
    "steps": [
      {
        "name": "Emit",
        "service": "Apps + agents",
        "text": "Applications emit structured logs; CloudWatch agent collects supported host logs and OS metrics.",
        "icon": "APP",
        "kind": "compute"
      },
      {
        "name": "Collect",
        "service": "CloudWatch Logs",
        "text": "Log groups define retention, KMS encryption and access controls.",
        "icon": "CW",
        "kind": "analytics"
      },
      {
        "name": "Stream",
        "service": "Subscription filter",
        "text": "Deliver matching events to supported destinations; cross-account delivery uses a destination and permissions.",
        "icon": "SUB",
        "kind": "analytics"
      },
      {
        "name": "Store",
        "service": "Firehose / S3",
        "text": "Buffer and store logs centrally; configure encryption, partitioning and retention.",
        "icon": "S3",
        "kind": "storage"
      },
      {
        "name": "Analyze",
        "service": "Insights / Athena",
        "text": "Query CloudWatch logs in place with Logs Insights or query S3-backed datasets with Athena.",
        "icon": "ATH",
        "kind": "analytics"
      }
    ],
    "distinction": "Export tasks are batch exports; subscription filters are for ongoing delivery. Metric filters create metrics from log patterns.",
    "practice": "Generate sample JSON logs, run a Logs Insights aggregation, configure a metric filter in a test log group and inspect its metric.",
    "diagram": "logging"
  },
  {
    "id": "alarm",
    "domain": 4,
    "title": "CloudWatch M-of-N alarm",
    "summary": "Understand how periods, thresholds and datapoints interact.",
    "doc": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html",
    "steps": [
      {
        "name": "Metric",
        "service": "Timestamped samples",
        "text": "A metric has namespace, name, dimensions and data points.",
        "icon": "CW",
        "kind": "analytics"
      },
      {
        "name": "Period",
        "service": "Aggregate",
        "text": "Select a period and statistic appropriate to the symptom; a period is not the entire evaluation window.",
        "icon": "Σ",
        "kind": "analytics"
      },
      {
        "name": "Evaluate",
        "service": "M out of N",
        "text": "Datapoints to alarm is M; evaluation periods is N. Breaches need not be consecutive within the window.",
        "icon": "M/N",
        "kind": "analytics"
      },
      {
        "name": "Transition",
        "service": "OK / ALARM",
        "text": "Actions generally occur on state transitions; missing data treatment can affect state.",
        "icon": "ALM",
        "kind": "analytics"
      },
      {
        "name": "Respond",
        "service": "SNS / scaling",
        "text": "Send notifications or invoke supported actions. Composite alarms reduce notification noise.",
        "icon": "SNS",
        "kind": "integration"
      }
    ],
    "distinction": "The simplified simulator uses complete data. Actual CloudWatch may retrieve extra data points when data is missing.",
    "practice": "Create a test metric alarm with 2 of 3 periods breaching and publish synthetic metric data; observe alarm history.",
    "lab": "alarm"
  },
  {
    "id": "traces",
    "domain": 4,
    "title": "Distributed tracing and service maps",
    "summary": "Find which dependency explains a slow request.",
    "doc": "https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html",
    "steps": [
      {
        "name": "Client",
        "service": "HTTP request",
        "text": "Propagate trace context across the request path.",
        "icon": "USR",
        "kind": "user"
      },
      {
        "name": "Gateway",
        "service": "Entry segment",
        "text": "Record entry latency, request status and correlation identifiers.",
        "icon": "APIG",
        "kind": "network"
      },
      {
        "name": "Service",
        "service": "Trace spans",
        "text": "Instrument downstream calls with OpenTelemetry or supported tracing integrations.",
        "icon": "XR",
        "kind": "analytics"
      },
      {
        "name": "Dependency",
        "service": "Database / API",
        "text": "Compare span durations and errors to identify the critical path; parallel spans are not additive.",
        "icon": "DB",
        "kind": "database"
      },
      {
        "name": "Analyze",
        "service": "Trace + metrics",
        "text": "Correlate trace IDs with logs and aggregate service metrics. Sampling controls trace volume.",
        "icon": "XR",
        "kind": "analytics"
      }
    ],
    "distinction": "Metrics tell you a problem exists; traces show a request path; logs provide detailed events. Use all three together.",
    "practice": "Instrument a test request path, introduce a delay in a dependency, and compare its span against the full request duration."
  },
  {
    "id": "audit",
    "domain": 4,
    "title": "CloudTrail and Config audit",
    "summary": "Separate API history from resource configuration history.",
    "doc": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
    "steps": [
      {
        "name": "API call",
        "service": "Identity + request",
        "text": "CloudTrail records supported events including who made API calls; data events require configuration in trails/event data stores.",
        "icon": "USR",
        "kind": "user"
      },
      {
        "name": "Trail",
        "service": "Central S3 logs",
        "text": "Organization trails cover member accounts; enable integrity validation and appropriate access control.",
        "icon": "S3",
        "kind": "storage"
      },
      {
        "name": "State",
        "service": "AWS Config",
        "text": "Configuration items record resource state and changes; rules evaluate compliance.",
        "icon": "CFG",
        "kind": "mgmt"
      },
      {
        "name": "Aggregate",
        "service": "Multi-account view",
        "text": "Config aggregators collect configuration and compliance data across selected accounts/Regions.",
        "icon": "CFG",
        "kind": "mgmt"
      },
      {
        "name": "Investigate",
        "service": "Correlate evidence",
        "text": "Use timestamps, principal, resource and change history to understand what happened.",
        "icon": "DET",
        "kind": "security"
      }
    ],
    "distinction": "CloudTrail answers who called which API; Config answers what resource configuration changed and whether it is compliant.",
    "practice": "Modify a harmless tagged test resource; locate the API event and Config timeline if recording is enabled."
  },
  {
    "id": "events",
    "domain": 5,
    "title": "EventBridge delivery and recovery",
    "summary": "Follow an event through matching, delivery and failure handling.",
    "doc": "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-retry-policy.html",
    "steps": [
      {
        "name": "Producer",
        "service": "AWS service / app",
        "text": "Events carry fields such as source, detail-type and detail.",
        "icon": "APP",
        "kind": "user"
      },
      {
        "name": "Event bus",
        "service": "EventBridge rule",
        "text": "A rule matches an event pattern and can transform the target input.",
        "icon": "EB",
        "kind": "integration"
      },
      {
        "name": "Delivery",
        "service": "Target + permissions",
        "text": "EventBridge invokes the configured target using appropriate permissions.",
        "icon": "λ",
        "kind": "compute"
      },
      {
        "name": "Retry",
        "service": "Backoff + age limit",
        "text": "Retriable delivery failures are retried within configured limits; delivery can be at least once.",
        "icon": "RTY",
        "kind": "integration"
      },
      {
        "name": "Recovery",
        "service": "Dead-letter queue",
        "text": "Undelivered events can be sent to a supported SQS standard DLQ; inspect errors and replay safely.",
        "icon": "DLQ",
        "kind": "integration"
      }
    ],
    "distinction": "A rule DLQ covers target delivery failure, not every downstream application error after accepted delivery. Make handlers idempotent.",
    "practice": "Create a custom test event bus and rule with a harmless target, test a matching event pattern and inspect delivery metrics.",
    "code": "{\n  \"source\": [\"aws.config\"],\n  \"detail-type\": [\"Config Rules Compliance Change\"],\n  \"detail\": { \"newEvaluationResult\": {\n    \"complianceType\": [\"NON_COMPLIANT\"]\n  } }\n}"
  },
  {
    "id": "remediate",
    "domain": 5,
    "title": "Automated compliance remediation",
    "summary": "Close the loop between detection and verified recovery.",
    "doc": "https://docs.aws.amazon.com/config/latest/developerguide/remediation.html",
    "steps": [
      {
        "name": "Detect",
        "service": "Config rule",
        "text": "A rule evaluates a supported resource against desired configuration.",
        "icon": "CFG",
        "kind": "mgmt"
      },
      {
        "name": "Trigger",
        "service": "Remediation action",
        "text": "Use automatic remediation or an event-driven workflow, with bounded attempts.",
        "icon": "CFG",
        "kind": "mgmt"
      },
      {
        "name": "Act",
        "service": "SSM Automation",
        "text": "An approved runbook changes only the targeted resource using a scoped role.",
        "icon": "SSM",
        "kind": "mgmt"
      },
      {
        "name": "Verify",
        "service": "Re-evaluate",
        "text": "Confirm the resource is compliant; check execution history and side effects.",
        "icon": "CFG",
        "kind": "mgmt"
      },
      {
        "name": "Escalate",
        "service": "Failure path",
        "text": "Escalate persistent failures; avoid infinite loops and preserve the audit trail.",
        "icon": "SNS",
        "kind": "integration"
      }
    ],
    "distinction": "Remediation must be idempotent and should re-check current state before modifying a resource.",
    "practice": "Use a sandbox Config rule with a safe remediation; make a controlled noncompliant change, inspect the runbook and verify compliance.",
    "diagram": "remediation"
  },
  {
    "id": "troubleshoot",
    "domain": 5,
    "title": "Deployment troubleshooting",
    "summary": "Diagnose the first failing boundary before applying a fix.",
    "doc": "https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting.html",
    "steps": [
      {
        "name": "Failure",
        "service": "Pipeline or deploy",
        "text": "Read the failing action, status and timestamp; identify the affected revision.",
        "icon": "CP",
        "kind": "dev"
      },
      {
        "name": "Permissions",
        "service": "Role + KMS",
        "text": "Check execution role, resource policies and key policy; inspect AccessDenied in CloudTrail.",
        "icon": "KMS",
        "kind": "security"
      },
      {
        "name": "Connectivity",
        "service": "Agent + endpoints",
        "text": "Check CodeDeploy or SSM agent status, routes, VPC endpoints and DNS.",
        "icon": "VPC",
        "kind": "network"
      },
      {
        "name": "Application",
        "service": "Hooks + health",
        "text": "Inspect lifecycle hook output, task exit codes, target health, application logs and timeouts.",
        "icon": "CD",
        "kind": "dev"
      },
      {
        "name": "Restore",
        "service": "Rollback + validate",
        "text": "Restore the last good revision if necessary; fix the root cause and verify recovery.",
        "icon": "CD",
        "kind": "dev"
      }
    ],
    "distinction": "Do not assume an infrastructure problem when the deployment hook or application health check is failing.",
    "practice": "In a sandbox, introduce a failing health check or test hook; trace the failure to its earliest event and revert it."
  },
  {
    "id": "iam",
    "domain": 6,
    "title": "IAM effective permissions",
    "summary": "Reason about authorization without treating policies as additive in every case.",
    "doc": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html",
    "steps": [
      {
        "name": "Request",
        "service": "Principal + action",
        "text": "Identify the principal, action, resource and context keys.",
        "icon": "USR",
        "kind": "user"
      },
      {
        "name": "Grant",
        "service": "Identity policy",
        "text": "A matching identity policy Allow can grant permission within its applicable scope.",
        "icon": "IAM",
        "kind": "security"
      },
      {
        "name": "Limit",
        "service": "Boundary + SCP",
        "text": "For a simplified identity-based member-account request, applicable permissions boundaries and SCPs must permit the action.",
        "icon": "IAM",
        "kind": "security"
      },
      {
        "name": "Deny",
        "service": "Explicit deny",
        "text": "An applicable explicit deny overrides an allow. Resource policy and session-principal rules can add nuance.",
        "icon": "DNY",
        "kind": "security"
      },
      {
        "name": "Decision",
        "service": "Allow / deny",
        "text": "If required permissions are absent, deny implicitly. Cross-account and KMS cases require additional evaluation.",
        "icon": "?",
        "kind": "user"
      }
    ],
    "distinction": "The simulator is deliberately scoped to identity-based access; resource-based policy exceptions and KMS policy rules are separate.",
    "practice": "Use IAM Policy Simulator with a test role and compare a missing allow, explicit deny and boundary constraint.",
    "lab": "iam"
  },
  {
    "id": "kms",
    "domain": 6,
    "title": "Cross-account KMS authorization",
    "summary": "Understand why S3 permissions alone are insufficient.",
    "doc": "https://docs.aws.amazon.com/kms/latest/developerguide/policy-evaluation.html",
    "steps": [
      {
        "name": "Caller",
        "service": "Account A role",
        "text": "The caller needs appropriate identity permissions for the resource and KMS operation.",
        "icon": "IAM",
        "kind": "security"
      },
      {
        "name": "Resource",
        "service": "Account B S3",
        "text": "The bucket policy must permit the cross-account access path.",
        "icon": "S3",
        "kind": "storage"
      },
      {
        "name": "Key",
        "service": "Customer-managed KMS",
        "text": "The key policy must permit the external account/principal as appropriate; AWS managed keys cannot be shared this way.",
        "icon": "KMS",
        "kind": "security"
      },
      {
        "name": "Decrypt",
        "service": "KMS authorization",
        "text": "Applicable key policy and IAM permissions must authorize decrypt; grants and conditions can also apply.",
        "icon": "KMS",
        "kind": "security"
      },
      {
        "name": "Audit",
        "service": "CloudTrail",
        "text": "Inspect S3 access and KMS events; check the correct key ARN, Region and encryption context.",
        "icon": "CT",
        "kind": "mgmt"
      }
    ],
    "distinction": "Access to ciphertext and permission to decrypt it are separate. A cross-account key policy alone does not grant every external role access.",
    "practice": "In test accounts, review a sample scoped key policy and IAM permission, then use an encrypted test object to verify access.",
    "diagram": "crosskms"
  },
  {
    "id": "security",
    "domain": 6,
    "title": "Organization-wide security findings",
    "summary": "Connect detection, aggregation, investigation and response.",
    "doc": "https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/welcome.html",
    "steps": [
      {
        "name": "Collect",
        "service": "GuardDuty, Inspector",
        "text": "GuardDuty detects threats; Inspector identifies supported vulnerabilities; Macie discovers sensitive data in S3.",
        "icon": "GD",
        "kind": "security"
      },
      {
        "name": "Aggregate",
        "service": "Security Hub",
        "text": "Centralize findings and security posture checks using supported multi-account integrations.",
        "icon": "SH",
        "kind": "security"
      },
      {
        "name": "Route",
        "service": "EventBridge",
        "text": "Match relevant findings and route them to notification or response workflows.",
        "icon": "EB",
        "kind": "integration"
      },
      {
        "name": "Investigate",
        "service": "Detective / logs",
        "text": "Correlate activity and evidence; preserve relevant artifacts before destructive actions.",
        "icon": "DET",
        "kind": "security"
      },
      {
        "name": "Govern",
        "service": "Delegated admin",
        "text": "Use organization-wide administration and appropriate regional configuration; monitor coverage and remediation.",
        "icon": "ORG",
        "kind": "account"
      }
    ],
    "distinction": "Security Hub is not a replacement for GuardDuty, Inspector or Macie; they produce different evidence.",
    "practice": "Inspect sample findings and map severity, resource and account to a response runbook; avoid enabling paid services outside a sandbox.",
    "topology": {
      "rows": [
        [
          0
        ],
        [
          1
        ],
        [
          2,
          3
        ],
        [
          4
        ]
      ],
      "edges": [
        [
          0,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ]
    }
  },
  {
    "id": "secrets",
    "domain": 6,
    "title": "Secrets rotation and workload identity",
    "summary": "Replace embedded credentials with managed identity and rotation.",
    "doc": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html",
    "steps": [
      {
        "name": "Workload",
        "service": "IAM role",
        "text": "Use short-lived credentials via an execution role or workload identity instead of static access keys.",
        "icon": "IAM",
        "kind": "security"
      },
      {
        "name": "Retrieve",
        "service": "Secrets Manager",
        "text": "Grant least-privilege GetSecretValue and KMS access when needed; never log the value.",
        "icon": "ECR",
        "kind": "compute"
      },
      {
        "name": "Rotate",
        "service": "Managed or Lambda",
        "text": "Rotate supported secrets using a rotation mechanism; test the pending credential before promotion.",
        "icon": "λ",
        "kind": "compute"
      },
      {
        "name": "Consume",
        "service": "Cache + refresh",
        "text": "Handle credential refresh and retries in the application; old connections can persist until refreshed.",
        "icon": "APP",
        "kind": "compute"
      },
      {
        "name": "Audit",
        "service": "CloudTrail + alerts",
        "text": "Monitor access and rotation failures; revoke exposed credentials and verify recovery.",
        "icon": "CT",
        "kind": "mgmt"
      }
    ],
    "distinction": "Parameter Store SecureString stores encrypted configuration; Secrets Manager provides managed secret rotation workflows.",
    "practice": "Use a sandbox secret with a test value, retrieve it using a scoped role and inspect access history; never use production secrets."
  }
];
