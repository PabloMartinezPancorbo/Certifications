// DOP-C02 practice questions. `domain` is the exam domain number (1-6).
// `correct` is the index of the right option, or an array for "Choose TWO/THREE".
// Run `npm test` after editing: it checks ids, indexes and wording.

export const coreQuestions = [
  // ---------------- Domain 1: SDLC Automation ----------------
  {
    id: 101,
    domain: 1,
    skill: '1.4a',
    question:
      'A company runs a pipeline in Account A that deploys a CloudFormation stack into Account B. The deploy stage fails with an access denied error when CodePipeline tries to read the input artifact from the S3 artifact bucket. The bucket is encrypted with the default AWS managed key (aws/s3). What should the DevOps engineer do?',
    options: [
      'Grant the Account B deployment role s3:GetObject on the artifact bucket and keep the AWS managed key.',
      'Create a customer managed KMS key, use it for the artifact store, and grant the Account B roles kms:Decrypt in the key policy and access in the bucket policy.',
      'Enable S3 Cross-Region Replication from the artifact bucket to a bucket in Account B.',
      'Turn off encryption on the artifact bucket so Account B can read the objects.',
    ],
    correct: 1,
    explanation:
      'AWS managed keys cannot be shared across accounts, because you cannot edit their key policy. Cross-account pipelines need a customer managed KMS key for the artifact store, a key policy that lets the other account decrypt, a bucket policy that allows its role, and a role in Account B that CodePipeline assumes.',
  },
  {
    id: 102,
    domain: 1,
    skill: '1.2a',
    question:
      'A team wants every pull request to their GitHub repository to run unit tests in AWS and report the status back to the pull request before merging. Production deploys must only happen from the main branch. Which approach needs the least custom code?',
    options: [
      'Create a CodeBuild project with a GitHub source and webhook filter groups for PULL_REQUEST_CREATED and PULL_REQUEST_UPDATED events, and a separate CodePipeline triggered by pushes to main.',
      'Poll GitHub every minute from a Lambda function and start CodeBuild when a new commit appears.',
      'Mirror the repository to S3 with a cron job and trigger CodePipeline on S3 object creation.',
      'Use a single CodePipeline that runs on every branch and add a manual approval before production.',
    ],
    correct: 0,
    explanation:
      'CodeBuild webhooks support filter groups on event type, branch and file path, and report build status back to GitHub pull requests. A separate pipeline that triggers only on main (through a CodeConnections source with a branch filter) keeps production deploys tied to merged code.',
  },
  {
    id: 103,
    domain: 1,
    skill: '1.4d',
    question:
      'An application is deployed to an Auto Scaling group with CodeDeploy using an in-place deployment behind an Application Load Balancer. The team needs to run a script that checks the application responds correctly before the instance is put back into service. Which lifecycle event hook should run the script?',
    options: ['BeforeInstall', 'AfterBlockTraffic', 'ValidateService', 'ApplicationStop'],
    correct: 2,
    explanation:
      'For EC2/on-premises deployments the order is ApplicationStop, DownloadBundle, BeforeInstall, Install, AfterInstall, ApplicationStart, ValidateService, and then traffic is allowed again (BeforeAllowTraffic, AllowTraffic, AfterAllowTraffic). ValidateService is the hook for checking that the new version works.',
  },
  {
    id: 104,
    domain: 1,
    skill: '1.4d',
    question:
      'A company deploys a Lambda function with AWS SAM. It wants 10% of traffic sent to the new version for 10 minutes, then the rest, and an automatic rollback if a CloudWatch error alarm fires during that time. What should the engineer configure?',
    options: [
      'Two Lambda functions behind an Application Load Balancer with weighted target groups.',
      'An alias with AutoPublishAlias, DeploymentPreference Type Canary10Percent10Minutes, and the alarm listed under Alarms.',
      'Provisioned concurrency on the new version and a Route 53 weighted record.',
      'A Step Functions state machine that updates the function code after a 10-minute Wait state.',
    ],
    correct: 1,
    explanation:
      'SAM DeploymentPreference creates a CodeDeploy application and deployment group that shifts traffic between alias versions. Canary10Percent10Minutes sends 10% for 10 minutes, and any alarm listed in Alarms stops the deployment and rolls back. Pre- and post-traffic hook functions can add more checks.',
  },
  {
    id: 105,
    domain: 1,
    skill: '1.2e',
    question:
      'An Amazon ECS service on Fargate uses CodeDeploy blue/green deployments. The team wants to run integration tests against the new task set using a test listener before any production traffic shifts. Which lifecycle hook should invoke the test Lambda function?',
    options: ['BeforeInstall', 'AfterAllowTestTraffic', 'AfterAllowTraffic', 'ApplicationStart'],
    correct: 1,
    explanation:
      'ECS blue/green hooks are BeforeInstall, AfterInstall, AfterAllowTestTraffic, BeforeAllowTraffic and AfterAllowTraffic. AfterAllowTestTraffic runs once the test listener routes to the replacement task set, so tests can hit the new version before production traffic moves.',
  },
  {
    id: 106,
    domain: 1,
    skill: '1.1c',
    question:
      'A company builds Java applications in CodeBuild. Builds take 12 minutes, and 7 minutes of that is downloading Maven dependencies. Which change reduces build time the most with the least effort?',
    options: [
      'Move the build to a larger compute type.',
      'Enable an S3 cache in the CodeBuild project and list the local Maven repository path under cache paths in the buildspec.',
      'Commit the dependency JAR files into the source repository.',
      'Run the build on an EC2 instance that is always on.',
    ],
    correct: 1,
    explanation:
      'CodeBuild caching (S3 cache, or local cache modes) keeps directories such as ~/.m2 between builds. A larger instance does not speed up network downloads much, and committing JARs bloats the repository.',
  },
  {
    id: 107,
    domain: 1,
    skill: '1.3a',
    question:
      'Developers must install npm packages only through an approved internal registry that also caches packages from the public npm registry. Packages published internally must be shareable across several AWS accounts in the organization. Which solution meets these requirements?',
    options: [
      'Host a Verdaccio server on EC2 in each account.',
      'Create an AWS CodeArtifact domain with a repository that has an external connection to npmjs, and grant other accounts access through the domain and repository policies.',
      'Store packages as objects in an S3 bucket with a bucket policy for the organization.',
      'Use Amazon ECR to store npm packages as OCI artifacts.',
    ],
    correct: 1,
    explanation:
      'CodeArtifact repositories can have an external connection to public registries such as npmjs, caching packages on first use. A domain groups repositories and stores each package asset once, and resource policies on the domain and repository allow cross-account access.',
  },
  {
    id: 108,
    domain: 1,
    skill: '1.1a',
    question:
      'A company needs container images in Amazon ECR to be scanned for operating system and programming language package vulnerabilities continuously, including when new CVEs are published after the image was pushed. What should be configured?',
    options: [
      'Basic scanning with scan on push.',
      'Enhanced scanning in the ECR registry settings, which uses Amazon Inspector with continuous scanning.',
      'A CodeBuild step that runs a scanner only at build time.',
      'Amazon GuardDuty ECS Runtime Monitoring.',
    ],
    correct: 1,
    explanation:
      'Enhanced scanning integrates ECR with Amazon Inspector and covers OS and language packages, rescanning images when new vulnerabilities are published. Basic scanning only checks OS packages and only on push or on demand.',
  },
  {
    id: 109,
    domain: 1,
    skill: '1.1e',
    question:
      'An Elastic Beanstalk environment must be updated with zero downtime. If the new version fails health checks, existing instances must not be affected, and the deployment must keep full capacity throughout. Which deployment policy should be used?',
    options: ['All at once', 'Rolling', 'Rolling with additional batch', 'Immutable'],
    correct: 3,
    explanation:
      'Immutable deployments launch a fresh set of instances in a temporary Auto Scaling group. Only if they pass health checks are they moved into the original group and the old ones terminated, so a failed deploy leaves the existing instances untouched. Rolling with additional batch keeps capacity but changes existing instances in place.',
  },
  {
    id: 110,
    domain: 1,
    skill: '1.1b',
    question:
      'A team uses CodePipeline (V2). They want the pipeline to start only when a Git tag matching release-* is pushed, and the commit ID must be available to later actions for labelling the build. What should they do?',
    options: [
      'Add a Lambda function that checks the commit message and stops the pipeline otherwise.',
      'Configure a pipeline trigger with a tags filter on release-*, and reference the source action output variables in later actions.',
      'Create one pipeline per tag.',
      'Use an EventBridge schedule to run the pipeline nightly.',
    ],
    correct: 1,
    explanation:
      'V2 pipelines support triggers with push filters on branches, file paths and Git tags for CodeConnections sources. Source actions emit variables (such as the commit ID and branch or tag name) that later actions can use.',
  },
  {
    id: 111,
    domain: 1,
    skill: '1.1b',
    question:
      'A pipeline deploys to staging, then to production after a manual approval. Approvers complain they get an email with no context about what changed. How can the engineer improve the approval step?',
    options: [
      'Replace the approval with a Lambda function that approves automatically.',
      'Configure the manual approval action with an SNS topic, a custom message, and a URL for review (for example the staging endpoint or change summary).',
      'Move approval into a CodeBuild buildspec.',
      'Ask approvers to log in to the console and check CloudTrail.',
    ],
    correct: 1,
    explanation:
      'The manual approval action can publish to an SNS topic and include custom comments and a review URL. Approvers can approve or reject with a comment, and the result is recorded in the pipeline history.',
  },
  {
    id: 112,
    domain: 1,
    skill: '1.2d',
    question:
      'A company wants to block a release if unit test coverage drops below 80%. Test results must be visible as trends over time in the console. Which solution is simplest?',
    options: [
      'Use CodeBuild report groups for test and code coverage reports, and fail the build in the buildspec when coverage is under 80%.',
      'Write test results to DynamoDB and build a QuickSight dashboard.',
      'Send test output to CloudWatch Logs and create a metric filter.',
      'Run tests in a Lambda function after deployment.',
    ],
    correct: 0,
    explanation:
      'CodeBuild report groups display test reports (JUnit, Cucumber, and more) and code coverage reports (JaCoCo, Cobertura, and more) with trends. A check in the buildspec that exits non-zero below the threshold fails the stage and stops the pipeline.',
  },
  {
    id: 113,
    domain: 1,
    skill: '1.4c',
    question:
      'An ECS service uses the rolling update deployment type. A recent bad image caused tasks to fail repeatedly and the deployment never completed. The team wants failed deployments to roll back automatically without moving to CodeDeploy. What should they enable?',
    options: [
      'ECS deployment circuit breaker with rollback enabled.',
      'An Auto Scaling target tracking policy on CPU.',
      'Container health checks only.',
      'Service Connect.',
    ],
    correct: 0,
    explanation:
      'The deployment circuit breaker marks a rolling deployment as failed when tasks cannot reach a steady state. With rollback enabled, ECS returns to the last completed deployment. CloudWatch alarms can also be set to trigger rollback.',
  },
  {
    id: 114,
    domain: 1,
    skill: '1.3c',
    question:
      'A company stores its AMIs as build artifacts. Every month, AMIs must be rebuilt with the latest OS patches, tested, and shared with three other accounts. Which managed approach should the engineer use?',
    options: [
      'A cron job on a bastion host that runs Packer.',
      'An EC2 Image Builder pipeline with a recipe, test components, a monthly schedule, and a distribution configuration that shares AMIs with the target accounts.',
      'Create snapshots of a running instance with AWS Backup and copy them manually.',
      'Use Systems Manager Patch Manager on running instances only.',
    ],
    correct: 1,
    explanation:
      'EC2 Image Builder pipelines build, test and distribute images on a schedule. Distribution settings can copy AMIs to other Regions and share them with accounts or organizational units.',
  },
  {
    id: 115,
    domain: 1,
    skill: '1.4d',
    question:
      'A team wants to release a feature to 5% of users, watch a CloudWatch alarm, and roll back without redeploying code if the alarm fires. Which service fits best?',
    options: [
      'AWS AppConfig feature flags with a deployment strategy and a CloudWatch alarm monitor.',
      'Systems Manager Parameter Store with a cron job.',
      'Separate Lambda versions with manual alias updates.',
      'CloudFront geo restriction.',
    ],
    correct: 0,
    explanation:
      'AppConfig deploys configuration and feature flags gradually using deployment strategies. If an associated CloudWatch alarm goes into ALARM during the deployment, AppConfig rolls back the configuration automatically, with no code deploy.',
  },
  {
    id: 116,
    domain: 1,
    skill: '1.1d',
    question:
      'A CodeBuild project needs a database password during integration tests. The password must not appear in the buildspec or in build logs. Which TWO approaches meet the requirement? (Choose TWO.)',
    options: [
      'Reference the secret in the buildspec env secrets-manager section.',
      'Reference the value in the buildspec env parameter-store section using a SecureString parameter.',
      'Store the password as a plaintext environment variable in the CodeBuild project.',
      'Commit an encrypted file with the password to the repository and decrypt it with a key stored in the same repository.',
      'Print the password in pre_build to check it is set.',
    ],
    correct: [0, 1],
    explanation:
      'The buildspec env section can pull values from Secrets Manager and Parameter Store (SecureString) at build time, and CodeBuild masks them in logs. The CodeBuild service role needs permission to read them and, where used, to decrypt with the KMS key.',
  },

  // ---------------- Domain 2: Configuration Management and IaC ----------------
  {
    id: 201,
    domain: 2,
    skill: '2.1b',
    question:
      'A company must deploy a baseline CloudFormation template (IAM roles and a Config recorder) to every account in an organizational unit, including accounts added later. What is the most operationally efficient solution?',
    options: [
      'Run a script on each new account from a pipeline.',
      'Create a CloudFormation StackSet with service-managed permissions targeting the OU, with automatic deployment enabled.',
      'Create one stack per account manually after each account is created.',
      'Use a nested stack in the management account.',
    ],
    correct: 1,
    explanation:
      'Service-managed StackSets integrate with AWS Organizations, so you do not need to create admin and execution roles yourself. With automatic deployment enabled, stack instances are created in accounts that join the target OU and can be removed when accounts leave.',
  },
  {
    id: 202,
    domain: 2,
    skill: '2.1a',
    question:
      'A CloudFormation stack creates an EC2 instance that installs software with cfn-init in user data. The stack reports CREATE_COMPLETE before the software finishes installing, and dependent resources fail. How should the engineer fix this?',
    options: [
      'Add a DependsOn attribute on the dependent resources.',
      'Add a CreationPolicy with a ResourceSignal timeout to the instance and call cfn-signal at the end of user data.',
      'Add a WaitConditionHandle with no signal.',
      'Increase the stack timeout.',
    ],
    correct: 1,
    explanation:
      'A CreationPolicy makes CloudFormation wait for success signals before marking the instance complete. cfn-signal sends the result of cfn-init. DependsOn only orders resource creation; it does not wait for software installs.',
  },
  {
    id: 203,
    domain: 2,
    skill: '2.1a',
    question:
      'A CloudFormation custom resource backed by Lambda was updated, and now stack deletion has hung for almost an hour. Logs show the function threw an exception. What is the most likely cause?',
    options: [
      'The function did not send a SUCCESS or FAILED response to the pre-signed S3 URL in the event.',
      'The Lambda timeout was too long.',
      'The stack had termination protection enabled.',
      'The function ran out of provisioned concurrency.',
    ],
    correct: 0,
    explanation:
      'CloudFormation waits for the custom resource to respond to the ResponseURL. If the function crashes without responding (for example on a Delete event), the stack waits until the operation times out, which is one hour by default. Handlers should always send a response, even on errors, for example with a try/finally block.',
  },
  {
    id: 204,
    domain: 2,
    skill: '2.1a',
    question:
      'A production CloudFormation stack includes an RDS database. The team must make sure that an update to the stack can never replace or delete the database, and that if the stack itself is deleted, a final snapshot is kept. Which TWO actions meet this? (Choose TWO.)',
    options: [
      'Set DeletionPolicy: Snapshot and UpdateReplacePolicy: Snapshot on the DB instance.',
      'Apply a stack policy that denies Update:Replace and Update:Delete on the database resource.',
      'Enable drift detection on the stack.',
      'Turn on Multi-AZ for the database.',
      'Use a change set for every update.',
    ],
    correct: [0, 1],
    explanation:
      'DeletionPolicy and UpdateReplacePolicy control what happens to the physical resource when it is removed or replaced. A stack policy blocks update actions such as replacement on protected resources. Change sets help you review changes, but they do not enforce protection.',
  },
  {
    id: 205,
    domain: 2,
    skill: '2.1c',
    question:
      'An engineer suspects someone changed a security group managed by CloudFormation in the console. How can the engineer find which resources differ from the template?',
    options: [
      'Create a change set with the same template.',
      'Run drift detection on the stack and view the drift results per resource.',
      'Delete and re-create the stack.',
      'Check the stack events tab.',
    ],
    correct: 1,
    explanation:
      'Drift detection compares the actual configuration of supported resources with the expected template values and shows property-level differences. A change set compares the template with the last deployed template, not with the live resource.',
  },
  {
    id: 206,
    domain: 2,
    skill: '2.2a',
    question:
      'A company wants new AWS accounts created through a governed process with guardrails, SSO access and a standard network, defined as Terraform and triggered by a Git commit. Which solution fits?',
    options: [
      'AWS Control Tower with Account Factory for Terraform (AFT).',
      'Organizations CreateAccount API called from a Lambda function.',
      'CloudFormation StackSets with self-managed permissions.',
      'AWS Service Catalog with a CloudFormation product only.',
    ],
    correct: 0,
    explanation:
      'AFT sets up a Terraform pipeline that provisions and customizes accounts in a Control Tower landing zone when account requests are committed to a repository. It applies global and account-specific customizations on top of the Control Tower guardrails.',
  },
  {
    id: 207,
    domain: 2,
    skill: '2.1d',
    question:
      'Developers must be able to launch approved infrastructure (for example a standard ECS service) without having IAM permissions to create the underlying resources directly. Which service meets this?',
    options: [
      'AWS Service Catalog with portfolios, products and a launch constraint role.',
      'IAM permission boundaries only.',
      'Systems Manager Run Command.',
      'AWS Resource Access Manager.',
    ],
    correct: 0,
    explanation:
      'Service Catalog launch constraints let a product be provisioned using a specified IAM role, so end users only need permission to use the product. Portfolios control who can see which products.',
  },
  {
    id: 208,
    domain: 2,
    skill: '2.1d',
    question:
      'A large CloudFormation template has grown past 1,000 lines and repeats the same VPC and ALB patterns across many applications. The team wants reusable, versioned components. What should they do? (Choose TWO.)',
    options: [
      'Split common pieces into nested stacks or CloudFormation modules, stored and versioned centrally.',
      'Rewrite the infrastructure with AWS CDK constructs published as a shared package (for example in CodeArtifact).',
      'Copy the template into each application repository.',
      'Increase the template size limit with a support ticket.',
      'Put all applications into one stack.',
    ],
    correct: [0, 1],
    explanation:
      'Nested stacks, CloudFormation modules and CDK constructs all package repeated infrastructure as reusable, versioned components. Publishing constructs through CodeArtifact lets every team consume the same tested version.',
  },
  {
    id: 209,
    domain: 2,
    skill: '2.3c',
    question:
      'A fleet of 2,000 EC2 instances across several accounts must have the CloudWatch agent installed and configured, and any instance that drifts from that configuration must be fixed automatically. Which solution is most efficient?',
    options: [
      'Use Systems Manager State Manager associations that install the agent (AWS-ConfigureAWSPackage) and apply the configuration on a schedule.',
      'Bake the agent into the AMI only.',
      'SSH into each instance with a script.',
      'Use Run Command once.',
    ],
    correct: 0,
    explanation:
      'State Manager associations apply a desired state on a schedule and reapply it if it drifts. Combined with Quick Setup or delegated administration, they can target instances across accounts and Regions by tag.',
  },
  {
    id: 210,
    domain: 2,
    skill: '2.2c',
    question:
      'A company needs to stop any account in the organization from leaving AWS Organizations, disabling CloudTrail, or using Regions outside eu-west-1 and eu-west-2, while still allowing global services. What should be used?',
    options: [
      'IAM policies attached to every user.',
      'Service control policies (SCPs) attached at the root or OU, using aws:RequestedRegion with exceptions for global services.',
      'AWS Config rules with auto-remediation.',
      'GuardDuty findings.',
    ],
    correct: 1,
    explanation:
      'SCPs set the maximum permissions for every principal in member accounts, including the root user. A Region deny using aws:RequestedRegion needs NotAction exceptions for global services such as IAM, Organizations and CloudFront. SCPs do not apply to the management account.',
  },
  {
    id: 211,
    domain: 2,
    skill: '2.1a',
    question:
      'A CloudFormation stack update sometimes causes errors that only appear minutes after the update finishes. The team wants the stack to roll back automatically if a CloudWatch alarm fires within 15 minutes of an update. What should they configure?',
    options: [
      'Rollback triggers on the stack with the alarm and a monitoring time of 15 minutes.',
      'A DeletionPolicy of Retain.',
      'Termination protection.',
      'A stack policy.',
    ],
    correct: 0,
    explanation:
      'Rollback triggers watch specified CloudWatch alarms during stack create or update and for the monitoring time afterwards (up to 180 minutes). If an alarm goes into ALARM, CloudFormation rolls back the operation.',
  },
  {
    id: 212,
    domain: 2,
    skill: '2.2d',
    question:
      'A security team wants every CloudFormation template checked against company rules (for example "S3 buckets must block public access") before deployment, and wants non-compliant resources blocked even if someone deploys from their laptop. Which TWO measures should be used? (Choose TWO.)',
    options: [
      'Run CloudFormation Guard rules as a CodeBuild step in the pipeline.',
      'Activate CloudFormation Hooks that evaluate resources before create or update in each account.',
      'Ask developers to run cfn-lint locally.',
      'Enable stack termination protection.',
      'Use a nested stack.',
    ],
    correct: [0, 1],
    explanation:
      'cfn-guard catches problems early in the pipeline. CloudFormation Hooks run inside the CloudFormation service for every stack operation in the account, so they also catch deployments made outside the pipeline and can fail them.',
  },
  {
    id: 213,
    domain: 2,
    skill: '2.3c',
    question:
      'Instances launched by CloudFormation use cfn-init to configure files from the template metadata. When the metadata changes in a stack update, the running instances must apply the change without being replaced. What should the engineer set up?',
    options: [
      'Run cfn-hup on the instances, configured to watch the resource metadata and rerun cfn-init on change.',
      'Change the instance type so the instance is replaced.',
      'Use UpdatePolicy AutoScalingReplacingUpdate.',
      'Add a new user data script.',
    ],
    correct: 0,
    explanation:
      'cfn-hup is a helper daemon that polls the stack for metadata changes and runs configured actions (usually cfn-init) when it detects them. User data only runs at first boot by default.',
  },

  // ---------------- Domain 3: Resilient Cloud Solutions ----------------
  {
    id: 301,
    domain: 3,
    skill: '3.1c',
    question:
      'An e-commerce database on Aurora MySQL must survive the loss of an entire Region with an RPO of about 1 second and an RTO of under a minute for the database tier. Which solution meets this?',
    options: [
      'Aurora Multi-AZ with automated backups.',
      'An Aurora Global Database with a secondary Region, using managed failover or switchover.',
      'Daily snapshots copied to another Region.',
      'A cross-Region read replica of RDS MySQL, promoted manually.',
    ],
    correct: 1,
    explanation:
      'Aurora Global Database replicates storage to secondary Regions with typical lag under a second and can promote a secondary in about a minute. Snapshots give hours of RPO, and Multi-AZ protects against AZ failure only.',
  },
  {
    id: 302,
    domain: 3,
    skill: '3.1e',
    question:
      'A web application runs in two Regions. Users must go to the primary Region and fail over automatically to the secondary when the primary application is unhealthy. Which configuration should be used?',
    options: [
      'Route 53 failover routing with a health check on the primary endpoint.',
      'Route 53 simple routing with two IP addresses.',
      'CloudFront with one origin.',
      'Route 53 geolocation routing only.',
    ],
    correct: 0,
    explanation:
      'Failover routing returns the primary record while its health check passes and the secondary record when it fails. For alias records to AWS resources, Evaluate Target Health can be used instead of a separate health check.',
  },
  {
    id: 303,
    domain: 3,
    skill: '3.2d',
    question:
      'An application uses DynamoDB and must allow writes in two Regions at the same time with low latency for local users. Which solution meets this?',
    options: [
      'DynamoDB global tables.',
      'DynamoDB Streams with a Lambda function that copies items.',
      'On-demand backups restored in the second Region.',
      'DAX clusters in both Regions.',
    ],
    correct: 0,
    explanation:
      'Global tables give multi-Region, multi-active replication managed by DynamoDB. Custom replication with Streams needs you to handle conflicts and failures yourself, and backups do not allow active writes.',
  },
  {
    id: 304,
    domain: 3,
    skill: '3.2a',
    question:
      'An Auto Scaling group takes 8 minutes to bring a new instance into service because the application loads a large cache at boot. Traffic spikes arrive suddenly. How can the engineer reduce scale-out time without paying for fully running idle instances?',
    options: [
      'Configure a warm pool with instances kept in a Stopped (or Hibernated) state.',
      'Increase the health check grace period.',
      'Switch to a larger instance type.',
      'Use a scheduled action every hour.',
    ],
    correct: 0,
    explanation:
      'Warm pools keep pre-initialized instances ready. Stopped instances only incur storage costs, and they can join the group much faster than new launches because the boot work is already done.',
  },
  {
    id: 305,
    domain: 3,
    skill: '3.2b',
    question:
      'Before an instance in an Auto Scaling group is terminated, its logs must be copied to S3. What should the engineer configure?',
    options: [
      'A lifecycle hook for the Terminating transition that runs a script (for example through EventBridge and Systems Manager Run Command) and then calls complete-lifecycle-action.',
      'A scheduled action.',
      'A termination policy of OldestInstance.',
      'Instance scale-in protection on every instance.',
    ],
    correct: 0,
    explanation:
      'A termination lifecycle hook puts the instance in Terminating:Wait, giving time for custom actions. The hook times out after its heartbeat period and continues with the default result unless complete-lifecycle-action is called earlier.',
  },
  {
    id: 306,
    domain: 3,
    skill: '3.3b',
    question:
      'A company must back up EBS volumes, RDS databases and EFS file systems across 40 accounts, keep copies in a separate backup account in another Region, and prevent anyone, including administrators, from deleting backups for 1 year. Which solution meets these requirements?',
    options: [
      'AWS Backup with organization backup policies, cross-account and cross-Region copy to a vault in the backup account, and AWS Backup Vault Lock in compliance mode.',
      'Lambda functions that snapshot resources daily.',
      'Amazon Data Lifecycle Manager in each account.',
      'S3 Cross-Region Replication.',
    ],
    correct: 0,
    explanation:
      'AWS Backup centrally manages backup plans through Organizations, copies recovery points across accounts and Regions, and Vault Lock in compliance mode makes them immutable for the retention period, even for the root user.',
  },
  {
    id: 307,
    domain: 3,
    skill: '3.3b',
    question:
      'A company runs a critical on-premises application on physical servers and wants to fail over to AWS with an RPO of seconds and an RTO of minutes, without maintaining a full copy of the environment running in AWS. Which service fits?',
    options: [
      'AWS Elastic Disaster Recovery (AWS DRS).',
      'AWS Backup.',
      'AWS Application Migration Service with a one-time cutover only.',
      'S3 Glacier Deep Archive.',
    ],
    correct: 0,
    explanation:
      'Elastic Disaster Recovery continuously replicates block storage into a low-cost staging area and launches recovery instances on demand, giving RPO of seconds and RTO of minutes.',
  },
  {
    id: 308,
    domain: 3,
    skill: '3.1c',
    question:
      'S3 data must be replicated to another Region for compliance, and the company needs an SLA that 99.99% of new objects are replicated within 15 minutes, with metrics and alerts for late objects. What should be enabled?',
    options: [
      'S3 Cross-Region Replication with S3 Replication Time Control (RTC).',
      'S3 Transfer Acceleration.',
      'S3 Batch Operations copying objects nightly.',
      'S3 Intelligent-Tiering.',
    ],
    correct: 0,
    explanation:
      'Replication Time Control adds a 15-minute replication SLA and turns on replication metrics and events, so you can alarm on objects that take longer.',
  },
  {
    id: 309,
    domain: 3,
    skill: '3.3a',
    question:
      'A multi-Region active/passive application needs a reliable, manually triggered failover that does not depend on the impaired Region\'s control plane. Which service is designed for this?',
    options: [
      'Amazon Route 53 Application Recovery Controller routing controls.',
      'AWS Global Accelerator with a single endpoint.',
      'CloudFormation StackSets.',
      'An Auto Scaling group spanning two Regions.',
    ],
    correct: 0,
    explanation:
      'Application Recovery Controller routing controls are simple on/off switches backed by a highly available data plane across several Regions. They are designed to shift traffic even when one Region is impaired, and safety rules prevent unsafe states.',
  },
  {
    id: 310,
    domain: 3,
    skill: '3.3a',
    question:
      'A company wants to test that its application recovers from instance failures and AZ network disruption, with experiments that stop automatically if a CloudWatch alarm fires. Which service should be used?',
    options: [
      'AWS Fault Injection Service (FIS) with stop conditions.',
      'AWS Trusted Advisor.',
      'Amazon Inspector.',
      'AWS Health Dashboard.',
    ],
    correct: 0,
    explanation:
      'FIS runs controlled chaos experiments (such as terminating instances, injecting API errors or disrupting AZ connectivity), and stop conditions based on CloudWatch alarms halt an experiment if impact is too high.',
  },
  {
    id: 311,
    domain: 3,
    skill: '3.2b',
    question:
      'An SQS queue feeds an Auto Scaling group of workers. Queue depth varies widely, and the team wants each instance to handle about 100 messages. Which scaling approach is recommended?',
    options: [
      'Target tracking on a custom metric of backlog per instance (ApproximateNumberOfMessagesVisible divided by running instances), with a target of 100.',
      'Target tracking on average CPU at 50%.',
      'Simple scaling on ApproximateNumberOfMessagesVisible > 0.',
      'A fixed desired capacity.',
    ],
    correct: 0,
    explanation:
      'AWS recommends scaling queue workers on backlog per instance. It reflects the work each instance must do, while raw queue depth or CPU does not scale correctly with fleet size.',
  },

  // ---------------- Domain 4: Monitoring and Logging ----------------
  {
    id: 401,
    domain: 4,
    skill: '4.1f',
    question:
      'A company wants all CloudWatch Logs from 30 workload accounts delivered in near real time to a central security account, then stored in S3. What is the recommended architecture?',
    options: [
      'Subscription filters in each account sending to a CloudWatch Logs destination in the security account, backed by Kinesis Data Firehose that writes to S3.',
      'A daily CreateExportTask in each account.',
      'Install a log agent that writes directly to S3 on each instance.',
      'Copy logs with a cron job using the AWS CLI.',
    ],
    correct: 0,
    explanation:
      'Cross-account log delivery uses a destination in the receiving account with a policy that allows the senders. Subscription filters (including account-level filters) stream events to Kinesis Data Streams or Firehose. Export tasks are batch jobs and not near real time.',
  },
  {
    id: 402,
    domain: 4,
    skill: '4.1b',
    question:
      'An application writes JSON logs to CloudWatch Logs. The team wants an alarm when more than 5 requests in 5 minutes return HTTP 500. What is the simplest solution?',
    options: [
      'Create a metric filter matching { $.status = 500 } and an alarm on the resulting metric.',
      'Run a Logs Insights query every minute from a Lambda function.',
      'Export logs to S3 and query them with Athena.',
      'Enable X-Ray tracing.',
    ],
    correct: 0,
    explanation:
      'Metric filters turn matching log events into CloudWatch metrics, and you can alarm on them. JSON filter patterns can match fields directly.',
  },
  {
    id: 403,
    domain: 4,
    skill: '4.2e',
    question:
      'Engineers need to find which 10 client IP addresses generate the most rejected traffic in VPC Flow Logs, updated continuously on a dashboard. Which feature is designed for this?',
    options: ['CloudWatch Contributor Insights', 'CloudWatch Synthetics', 'AWS Config', 'CloudTrail Insights'],
    correct: 0,
    explanation:
      'Contributor Insights analyzes log data to show top-N contributors (for example top IPs or URLs) as time series. It has built-in rules for some services and supports custom rules for structured logs such as Flow Logs.',
  },
  {
    id: 404,
    domain: 4,
    skill: '4.2b',
    question:
      'A team needs to know when the checkout flow of their public website breaks, even when no real users are active at night. What should they set up?',
    options: [
      'CloudWatch Synthetics canaries that script the checkout flow and alarm on failures.',
      'A CloudWatch alarm on CPU.',
      'Real user monitoring only (CloudWatch RUM).',
      'ALB access logs.',
    ],
    correct: 0,
    explanation:
      'Synthetics canaries run scripted checks on a schedule, catching problems before customers do. RUM only reports what real users experience, so it is silent when there is no traffic.',
  },
  {
    id: 405,
    domain: 4,
    skill: '4.2c',
    question:
      'A microservices application on ECS shows slow responses, but no single service looks overloaded. Which tool helps find which downstream call adds the latency?',
    options: [
      'AWS X-Ray tracing (for example via the AWS Distro for OpenTelemetry), viewing the trace map and segment timings.',
      'VPC Flow Logs.',
      'AWS Config timeline.',
      'CloudTrail event history.',
    ],
    correct: 0,
    explanation:
      'Distributed tracing follows a request across services and shows time spent in each segment and subsegment, including downstream calls such as DynamoDB or HTTP APIs.',
  },
  {
    id: 406,
    domain: 4,
    skill: '4.1d',
    question:
      'A Lambda function needs to publish custom business metrics with high cardinality dimensions without making a PutMetricData call for each request. What is the recommended approach?',
    options: [
      'Write logs in CloudWatch embedded metric format (EMF) so CloudWatch extracts the metrics automatically.',
      'Call PutMetricData synchronously on every invocation.',
      'Write metrics to DynamoDB.',
      'Enable detailed monitoring.',
    ],
    correct: 0,
    explanation:
      'EMF lets you emit metrics as structured log lines. CloudWatch extracts them asynchronously, so there are no extra API calls or throttling in the function, and the detailed events stay queryable in Logs Insights.',
  },
  {
    id: 407,
    domain: 4,
    skill: '4.2b',
    question:
      'An on-call team receives too many pages: separate alarms for high latency, high error rate and low healthy host count all fire during one incident. They want one page only when error rate AND latency are both in alarm. What should they use?',
    options: [
      'A CloudWatch composite alarm combining the alarms with AND logic, with notifications only on the composite alarm.',
      'Increase every alarm threshold.',
      'Disable the latency alarm.',
      'Use metric math to add the metrics.',
    ],
    correct: 0,
    explanation:
      'Composite alarms evaluate a rule expression over other alarms (AND, OR, NOT) and reduce alarm noise. The underlying alarms can have their actions turned off.',
  },
  {
    id: 408,
    domain: 4,
    skill: '4.2a',
    question:
      'A company wants a monitoring account where engineers can see metrics, logs and traces from all workload accounts in one CloudWatch console, without copying data. Which feature should be set up?',
    options: [
      'CloudWatch cross-account observability with a monitoring account sink and source account links (OAM).',
      'Log subscription filters to Firehose.',
      'An IAM user in each account.',
      'CloudTrail organization trail.',
    ],
    correct: 0,
    explanation:
      'Cross-account observability links source accounts to a monitoring account, so dashboards, Logs Insights and trace maps can query data from all linked accounts in place.',
  },
  {
    id: 409,
    domain: 4,
    skill: '4.1a',
    question:
      'Auditors require proof that CloudTrail log files in S3 have not been changed or deleted since delivery. Which TWO actions support this? (Choose TWO.)',
    options: [
      'Enable CloudTrail log file integrity validation and use the digest files to validate logs.',
      'Store the logs in a bucket with S3 Object Lock in compliance mode in a separate log archive account.',
      'Enable S3 Transfer Acceleration on the bucket.',
      'Encrypt the logs with SSE-S3 only.',
      'Turn on CloudWatch detailed monitoring.',
    ],
    correct: [0, 1],
    explanation:
      'Log file validation creates signed, hash-chained digest files that prove whether logs were changed. Object Lock in a separate, locked-down account stops deletion or overwriting. Encryption alone does not prove integrity.',
  },
  {
    id: 410,
    domain: 4,
    skill: '4.3b',
    question:
      'A static CPU threshold alarm on an application with strong daily cycles fires every morning when traffic rises normally. What should the engineer do?',
    options: [
      'Use a CloudWatch anomaly detection alarm based on the expected band for the metric.',
      'Raise the static threshold to 100%.',
      'Evaluate over 24 hours.',
      'Disable the alarm during business hours.',
    ],
    correct: 0,
    explanation:
      'Anomaly detection learns daily and weekly patterns and alarms when the metric leaves the expected band, which avoids false alarms from normal cycles.',
  },
  {
    id: 411,
    domain: 4,
    skill: '4.1g',
    question:
      'A team needs to query application logs across several log groups to find the slowest 20 API calls in the last hour, with no extra infrastructure. What should they use?',
    options: [
      'CloudWatch Logs Insights with a query that filters, sorts by duration and limits to 20.',
      'Export to S3 and set up an EMR cluster.',
      'OpenSearch Service with a new domain.',
      'CloudTrail Lake.',
    ],
    correct: 0,
    explanation:
      'Logs Insights queries one or many log groups directly, for example: fields @timestamp, path, duration | sort duration desc | limit 20.',
  },

  // ---------------- Domain 5: Incident and Event Response ----------------
  {
    id: 501,
    domain: 5,
    skill: '5.2c',
    question:
      'When an EC2 instance becomes non-compliant with a required AWS Config rule (for example an unapproved security group rule), it must be fixed automatically within minutes. What is the most efficient solution?',
    options: [
      'Configure automatic remediation on the Config rule using a Systems Manager Automation runbook.',
      'Email the instance owner from a nightly report.',
      'Run a cron job that checks every resource.',
      'Use Trusted Advisor checks.',
    ],
    correct: 0,
    explanation:
      'Config rules can have remediation actions that run SSM Automation documents automatically, with retry settings, when a resource becomes non-compliant.',
  },
  {
    id: 502,
    domain: 5,
    skill: '5.1b',
    question:
      'The security team wants every high-severity GuardDuty finding in any account to create an incident ticket and isolate the affected EC2 instance automatically. Which design is best?',
    options: [
      'Make the security account the GuardDuty delegated administrator, and use an EventBridge rule there matching GuardDuty findings by severity that targets a Step Functions workflow (or SSM Automation) to isolate the instance and create the ticket.',
      'Ask each account owner to check the GuardDuty console daily.',
      'Export findings to S3 and review them weekly.',
      'Enable VPC Flow Logs in each account.',
    ],
    correct: 0,
    explanation:
      'With a delegated administrator, findings from member accounts appear in the admin account and are sent to its EventBridge default bus. An event pattern can filter on severity and start automated response.',
  },
  {
    id: 503,
    domain: 5,
    skill: '5.1a',
    question:
      'A company wants to be alerted, and to run an automated runbook, when AWS schedules maintenance that will retire one of its EC2 instances. Which event source should be used?',
    options: [
      'AWS Health events delivered to EventBridge (aws.health).',
      'CloudTrail management events.',
      'CloudWatch CPU metrics.',
      'VPC Flow Logs.',
    ],
    correct: 0,
    explanation:
      'AWS Health publishes scheduled change and issue events (such as instance retirement) to EventBridge, where rules can notify teams or start Systems Manager Automation. With Organizations, an organizational view collects them centrally.',
  },
  {
    id: 504,
    domain: 5,
    skill: '5.1a',
    question:
      'An ACM certificate imported from a third-party CA expired and caused an outage. How can the team be warned in advance next time?',
    options: [
      'Create an EventBridge rule for the ACM Certificate Approaching Expiration event (or use the acm-certificate-expiration-check Config rule) with an SNS target.',
      'Set the certificate to renew automatically.',
      'Check the certificate manually every month.',
      'Enable CloudFront logging.',
    ],
    correct: 0,
    explanation:
      'Imported certificates are not renewed by ACM. ACM sends daily expiration events to EventBridge starting 45 days before expiry (the number of days is configurable), and the Config managed rule can also flag certificates expiring soon.',
  },
  {
    id: 505,
    domain: 5,
    skill: '5.1b',
    question:
      'During an incident, the team needs to page on-call engineers, start a chat channel, track response actions and run SSM runbooks, all triggered by a CloudWatch alarm. Which service provides this?',
    options: [
      'AWS Systems Manager Incident Manager with response plans.',
      'Amazon SNS email only.',
      'AWS Trusted Advisor.',
      'AWS Config conformance packs.',
    ],
    correct: 0,
    explanation:
      'Incident Manager response plans define contacts, escalation, chat channels and runbooks. CloudWatch alarms or EventBridge events can start an incident automatically.',
  },
  {
    id: 506,
    domain: 5,
    skill: '5.3a',
    question:
      'A deployment to an Auto Scaling group with CodeDeploy fails because the new instances never become healthy. Logs show CodeDeploy reports "No agent installed" on the new instances. What is the most likely fix?',
    options: [
      'Install the CodeDeploy agent in the launch template (user data or the AMI, or through Systems Manager) and make sure the instance profile can reach CodeDeploy and the S3 revision bucket.',
      'Increase the ALB idle timeout.',
      'Change the deployment configuration to AllAtOnce.',
      'Add more subnets to the Auto Scaling group.',
    ],
    correct: 0,
    explanation:
      'EC2 deployments need the CodeDeploy agent running on each instance, and the instance role needs access to the revision in S3 (and network routes to the endpoints). New instances launched by the Auto Scaling group need the agent too.',
  },
  {
    id: 507,
    domain: 5,
    skill: '5.1b',
    question:
      'Events from an EventBridge rule to a Lambda target are sometimes lost when the function is throttled. The team needs failed events kept for later processing. What should they configure?',
    options: [
      'A retry policy and a dead-letter queue (SQS) on the EventBridge target.',
      'Increase the Lambda memory.',
      'Use a second rule with the same pattern.',
      'Enable CloudTrail data events.',
    ],
    correct: 0,
    explanation:
      'EventBridge targets support retry policies (maximum age and attempts) and a dead-letter queue for events that still cannot be delivered. EventBridge archives can also replay events later.',
  },
  {
    id: 508,
    domain: 5,
    skill: '5.3b',
    question:
      'A Lambda function processing an SQS queue fails on some malformed messages, which are retried forever and block other messages. What should the engineer do? (Choose TWO.)',
    options: [
      'Configure a redrive policy on the queue with a dead-letter queue and a sensible maxReceiveCount.',
      'Enable ReportBatchItemFailures on the event source mapping and return only the failed message IDs.',
      'Set the visibility timeout to 0.',
      'Delete the queue and recreate it.',
      'Increase the function timeout to 15 minutes.',
    ],
    correct: [0, 1],
    explanation:
      'A dead-letter queue moves poison messages aside after a number of receives. Partial batch responses stop a single bad message from making the whole batch retry.',
  },
  {
    id: 509,
    domain: 5,
    skill: '5.3b',
    question:
      'A company needs operations engineers to troubleshoot EC2 instances in private subnets without opening port 22, and every command they run must be logged for audit. What should be used?',
    options: [
      'Systems Manager Session Manager with session logging to S3 and/or CloudWatch Logs.',
      'A bastion host with SSH keys shared by the team.',
      'EC2 Instance Connect with a public IP.',
      'A VPN to each subnet.',
    ],
    correct: 0,
    explanation:
      'Session Manager gives shell access through the SSM agent without inbound ports or keys, controlled by IAM, and can log full session output to S3 or CloudWatch Logs, encrypted with KMS.',
  },
  {
    id: 510,
    domain: 5,
    skill: '5.3b',
    question:
      'An ECS service keeps restarting tasks. The stopped task reason says "Essential container in task exited", and the logs show the app cannot read a secret from Secrets Manager. What is the most likely cause?',
    options: [
      'The task execution role lacks secretsmanager:GetSecretValue (and kms:Decrypt for a customer managed key) on the secret.',
      'The task role lacks ecr:GetAuthorizationToken.',
      'The service has too few desired tasks.',
      'The ALB health check path is wrong.',
    ],
    correct: 0,
    explanation:
      'Secrets referenced in a task definition are fetched by the ECS agent using the task execution role, not the task role. That role needs permission to read the secret and to decrypt it.',
  },

  // ---------------- Domain 6: Security and Compliance ----------------
  {
    id: 601,
    domain: 6,
    skill: '6.1a',
    question:
      'A company wants developers to create IAM roles for their Lambda functions, but never with more permissions than a set limit, and never able to remove that limit. What should be used?',
    options: [
      'Permission boundaries, with an IAM policy that only allows creating roles when the boundary is attached and denies changing or removing it.',
      'An SCP that denies iam:CreateRole.',
      'AWS Config rules.',
      'Separate AWS accounts for each developer only.',
    ],
    correct: 0,
    explanation:
      'A permission boundary sets the maximum permissions a role can have. Using an iam:PermissionsBoundary condition on role creation, and denying deletion of the boundary policy, delegates role creation safely.',
  },
  {
    id: 602,
    domain: 6,
    skill: '6.1c',
    question:
      'An RDS database password must be rotated every 30 days automatically, and applications must always get the current value. Which solution meets this?',
    options: [
      'Store the credentials in Secrets Manager with managed rotation turned on, and have applications fetch the secret at runtime (with caching).',
      'Store the password in a Parameter Store String parameter and change it manually.',
      'Hardcode it in the Lambda environment variables.',
      'Store it in an S3 object with versioning.',
    ],
    correct: 0,
    explanation:
      'Secrets Manager supports managed rotation for RDS credentials (or rotation Lambda functions) on a schedule. Applications that read the secret at runtime always get the current version.',
  },
  {
    id: 603,
    domain: 6,
    skill: '6.2a',
    question:
      'A company needs one place to see security findings from GuardDuty, Inspector, Macie and AWS Config across all accounts, with checks against the AWS Foundational Security Best Practices standard. Which service should be enabled?',
    options: [
      'AWS Security Hub with a delegated administrator and central configuration.',
      'Amazon Detective.',
      'AWS Trusted Advisor.',
      'CloudWatch dashboards.',
    ],
    correct: 0,
    explanation:
      'Security Hub aggregates findings in a standard format (ASFF/OCSF) from AWS services and partners, runs security standards checks, and supports cross-Region and cross-account aggregation through a delegated administrator.',
  },
  {
    id: 604,
    domain: 6,
    skill: '6.1a',
    question:
      'The security team wants to find IAM roles and users that have not used some of their granted permissions in 90 days, across the organization, to move to least privilege. Which feature fits best?',
    options: [
      'IAM Access Analyzer unused access analyzer.',
      'Credential report only.',
      'AWS Config rule iam-user-mfa-enabled.',
      'Trusted Advisor service limits.',
    ],
    correct: 0,
    explanation:
      'The unused access analyzer reports unused roles, access keys, passwords, and unused services and actions in policies, across an organization when set up with a delegated administrator. Access Analyzer can also generate policies from CloudTrail activity.',
  },
  {
    id: 605,
    domain: 6,
    skill: '6.3c',
    question:
      'An organization must record API activity in all Regions for every current and future account, and store the logs in a central log archive account. What is the simplest solution?',
    options: [
      'Create an organization trail from the management account (or a delegated administrator) logging all Regions to an S3 bucket in the log archive account.',
      'Create a trail in every account with a script.',
      'Enable CloudTrail Insights only.',
      'Use VPC Flow Logs.',
    ],
    correct: 0,
    explanation:
      'An organization trail applies to all member accounts automatically, including new ones, and member accounts cannot change or delete it.',
  },
  {
    id: 606,
    domain: 6,
    skill: '6.1d',
    question:
      'Lambda functions in Account A must read a secret stored in Secrets Manager in Account B, encrypted with a customer managed KMS key. Which THREE changes are needed? (Choose THREE.)',
    options: [
      'Add a resource policy on the secret allowing the Account A role secretsmanager:GetSecretValue.',
      'Allow the Account A role kms:Decrypt in the KMS key policy in Account B.',
      'Give the Lambda execution role in Account A an IAM policy allowing GetSecretValue on the secret ARN and kms:Decrypt on the key.',
      'Use the aws/secretsmanager AWS managed key.',
      'Replicate the secret to Account A with S3.',
    ],
    correct: [0, 1, 2],
    explanation:
      'Cross-account access needs both sides to allow it: a resource policy on the secret, a key policy that lets the other account decrypt, and an identity policy in the calling account. AWS managed keys cannot be used across accounts.',
  },
  {
    id: 607,
    domain: 6,
    skill: '6.2a',
    question:
      'Amazon Inspector must scan all EC2 instances, ECR images and Lambda functions in every account, including new accounts, with results in the security account. What should be done?',
    options: [
      'Designate the security account as the Inspector delegated administrator and turn on auto-enable for new member accounts and scan types.',
      'Install a third-party scanner on every instance.',
      'Enable Inspector manually in each account when it is created.',
      'Run Systems Manager Patch Manager scans.',
    ],
    correct: 0,
    explanation:
      'With Organizations, the delegated administrator can enable Inspector across members and auto-enable it for new accounts. EC2 scanning uses the SSM agent (or agentless scanning), and findings are visible centrally.',
  },
  {
    id: 608,
    domain: 6,
    skill: '6.2b',
    question:
      'A pipeline must deploy to production only if the build artifact was produced by the trusted build stage. The company also wants Lambda to reject unsigned code. Which feature should be used?',
    options: [
      'AWS Signer signing profiles with Lambda code signing configurations that enforce signed code.',
      'S3 versioning on the artifact bucket.',
      'CodeBuild report groups.',
      'IAM Access Analyzer.',
    ],
    correct: 0,
    explanation:
      'Lambda code signing configurations list the allowed signing profiles and can reject deployments of unsigned or untrusted code. AWS Signer signs the packages in the pipeline.',
  },
  {
    id: 609,
    domain: 6,
    skill: '6.2c',
    question:
      'A company must detect and report S3 buckets that contain personal data (such as passport numbers) across all accounts. Which service should be used?',
    options: ['Amazon Macie', 'Amazon GuardDuty', 'AWS Shield', 'Amazon Inspector'],
    correct: 0,
    explanation:
      'Macie uses managed and custom data identifiers to discover sensitive data in S3 and can be managed for all accounts through a delegated administrator. Findings can go to Security Hub and EventBridge.',
  },
  {
    id: 610,
    domain: 6,
    skill: '6.3a',
    question:
      'A compliance team wants a packaged set of AWS Config rules and remediation actions (for example for the CIS benchmark) deployed to all accounts in the organization, with a single compliance score. What should be used?',
    options: [
      'AWS Config conformance packs deployed at the organization level.',
      'Individual Config rules created per account by hand.',
      'Trusted Advisor checks.',
      'IAM policies.',
    ],
    correct: 0,
    explanation:
      'Conformance packs bundle Config rules and remediation actions into one deployable unit, can be deployed across an organization, and report a compliance score.',
  },
  {
    id: 611,
    domain: 6,
    skill: '6.2b',
    question:
      'A team needs EC2 instances in private subnets to access S3 and Systems Manager without traffic going to the internet and without a NAT gateway. Which TWO components are needed? (Choose TWO.)',
    options: [
      'A gateway VPC endpoint for S3.',
      'Interface VPC endpoints (PrivateLink) for ssm, ssmmessages and ec2messages.',
      'An internet gateway with public IPs.',
      'A transit gateway attachment to the internet.',
      'A Direct Connect connection.',
    ],
    correct: [0, 1],
    explanation:
      'S3 can be reached privately through a gateway endpoint. Systems Manager needs interface endpoints for the ssm, ssmmessages and ec2messages services (plus others such as logs or kms if used).',
  },
  {
    id: 612,
    domain: 6,
    skill: '6.1b',
    question:
      'A company federates its workforce identity provider for access to 60 AWS accounts. Engineers need role-based access with different permissions per account, managed centrally. What should be used?',
    options: [
      'AWS IAM Identity Center with permission sets assigned to groups per account.',
      'IAM users in each account with long-term access keys.',
      'A shared root user.',
      'Cognito user pools.',
    ],
    correct: 0,
    explanation:
      'IAM Identity Center connects to an external IdP (SAML/SCIM), and permission sets become roles in each assigned account. Access is assigned by group and account from one place.',
  },
  {
    id: 613,
    domain: 6,
    skill: '6.2a',
    question:
      'Security requires that any S3 bucket made public in any account is automatically set back to private within minutes, and that the event is recorded. Which approach is best? (Choose TWO.)',
    options: [
      'Enable S3 Block Public Access at the account level in every account, and protect the setting with an SCP that denies changing it.',
      'Use the Config managed rules s3-bucket-public-read-prohibited and s3-bucket-public-write-prohibited with automatic remediation through an SSM Automation runbook.',
      'Rely on developers to follow a wiki page.',
      'Enable versioning on all buckets.',
      'Use CloudFront in front of every bucket.',
    ],
    correct: [0, 1],
    explanation:
      'Account-level Block Public Access protected by an SCP prevents most public exposure in the first place. Config rules with remediation catch and fix anything that slips through, and record compliance history.',
  },
];
