// DOP-C02 exam domains, weights and task statements (from the exam guide).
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
