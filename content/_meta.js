export default {
  index: {
    title: 'Introduction',
    theme: { copyPage: false, breadcrumb: false }
  },
  architecture: 'Architecture',
  prerequisites: 'Before you start',
  '-- pipeline': {
    type: 'separator',
    title: 'Deploying the pipeline'
  },
  'nlp-pipeline': 'NLP pipeline (CogStack NiFi)',
  etl: 'ETL to OMOP CDM',
  'omop-appender': 'Appending OMOP data',
  'cdisc-sdtm': 'CDISC SDTM virtualisation',
  'federated-analysis': 'Federated analysis',
  '-- help': {
    type: 'separator',
    title: 'Help'
  },
  'quick-reference': 'Quick reference',
  troubleshooting: 'Troubleshooting',
  repositories: 'Repositories & resources'
}
