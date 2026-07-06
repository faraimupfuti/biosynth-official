export interface DiseaseFocus {
  name: string
  category: 'NTD' | 'Rare'
  burden: string
  candidate: string
  note: string
}

export const diseases: DiseaseFocus[] = [
  {
    name: 'Schistosomiasis',
    category: 'NTD',
    burden: '~250M people treated annually, mainly across sub-Saharan Africa',
    candidate: 'Praziquantel analogues + repurposed antihelminthics',
    note: 'Only one front-line drug class has existed for decades — resistance monitoring is now a priority.',
  },
  {
    name: 'Leishmaniasis',
    category: 'NTD',
    burden: 'Endemic in over 90 countries, visceral form fatal if untreated',
    candidate: 'Repurposed antifungals and kinase inhibitors',
    note: 'Current therapies are toxic, long-course, or losing efficacy in some regions.',
  },
  {
    name: 'Chagas disease',
    category: 'NTD',
    burden: 'Millions affected across Latin America, growing diagnoses beyond it',
    candidate: 'Azole antifungals, nitroimidazole derivatives',
    note: 'The two approved treatments are 50+ years old with limited pediatric data.',
  },
  {
    name: 'Human African Trypanosomiasis',
    category: 'NTD',
    burden: 'Sleeping sickness — near-elimination targets, but relapse remains a risk',
    candidate: 'CNS-penetrant repurposed oncology compounds',
    note: 'Cases are rare enough now that new dedicated drug development rarely pencils out.',
  },
  {
    name: 'Rare metabolic & genetic disorders',
    category: 'Rare',
    burden: 'Individually rare, collectively affecting an estimated 300M+ people worldwide',
    candidate: 'Cross-indication repurposing from adjacent pathway targets',
    note: 'The vast majority still have no approved therapy at all.',
  },
]

export interface PipelineStep {
  label: string
  title: string
  description: string
}

export const pipeline: PipelineStep[] = [
  {
    label: 'Graph',
    title: 'Build the knowledge graph',
    description:
      'Drug, target, pathway, and disease relationships are unified into a single graph, pulling from open pharmacological and genomic sources.',
  },
  {
    label: 'Score',
    title: 'Score with a graph attention network',
    description:
      'A GAT model learns which structural patterns in the graph tend to connect a drug to a disease it was never designed for, and ranks candidates accordingly.',
  },
  {
    label: 'Explain',
    title: 'Surface the reasoning, not just a score',
    description:
      'Every ranked candidate ships with the shared targets and pathways that produced it, so a researcher can sanity-check the hypothesis in minutes.',
  },
  {
    label: 'Validate',
    title: 'Route to wet-lab partners',
    description:
      'Shortlists move to collaborating labs and research networks for in-vitro and in-vivo validation before any clinical follow-up is considered.',
  },
]

export interface DataSource {
  name: string
  kind: string
  role: string
}

export const dataSources: DataSource[] = [
  {
    name: 'ChEMBL & DrugBank',
    kind: 'Drug & compound data',
    role: 'Approved drug structures, mechanisms of action, and known target bindings.',
  },
  {
    name: 'Open Targets',
    kind: 'Target–disease associations',
    role: 'Genetic and functional genomics evidence linking druggable targets to disease biology.',
  },
  {
    name: 'Reactome & STRING',
    kind: 'Pathway & interaction data',
    role: 'The pathway and protein-interaction context that lets the graph reason beyond a single target.',
  },
  {
    name: 'PubChem',
    kind: 'Chemical bioactivity',
    role: 'Assay results that help separate a plausible mechanism from a proven one.',
  },
]

export interface PartnerType {
  name: string
  description: string
}

export const partnerTypes: PartnerType[] = [
  {
    name: 'Academic & public health research institutes',
    description:
      'The kind of groups BioSynth is built to work alongside for in-country validation — university labs, national biomedical institutes, and regional research networks with NTD or genomics expertise.',
  },
  {
    name: 'Pan-African research networks',
    description:
      'Consortium-style networks that already coordinate genomics and disease-surveillance work across the continent are a natural fit for shortlist review and wet-lab follow-up.',
  },
  {
    name: 'NGOs & global health funders',
    description:
      'Organizations already funding NTD treatment access are the intended audience for BioSynth\u2019s prioritization data — where a repurposing candidate could shortcut years off a funding cycle.',
  },
]

export interface RoadmapPhase {
  window: string
  title: string
  description: string
}

export const roadmap: RoadmapPhase[] = [
  {
    window: 'Months 1–6',
    title: 'Graph and model foundation',
    description:
      'Build out the knowledge graph for the priority disease set and train the first version of the graph attention scoring model against known repurposing cases as a benchmark.',
  },
  {
    window: 'Months 6–12',
    title: 'Shortlist and partner selection',
    description:
      'Narrow to a small number of high-confidence candidates per disease, and confirm a wet-lab partner able to run in-vitro validation on at least one of them.',
  },
  {
    window: 'Months 12–18',
    title: 'Validation and publication',
    description:
      'Complete in-vitro (and where possible in-vivo) testing on the lead candidate, with the goal of one peer-reviewed publication demonstrating the pipeline end-to-end.',
  },
]

export interface Tier {
  name: string
  audience: string
  price: string
  features: string[]
  highlighted?: boolean
}

export const tiers: Tier[] = [
  {
    name: 'Explorer',
    audience: 'Academic labs & individual researchers',
    price: 'Free',
    features: [
      'Search the public repurposing graph',
      '25 candidate look-ups per month',
      'Disease and target explainability views',
      'Community support forum',
    ],
  },
  {
    name: 'Lab',
    audience: 'Research groups & NTD consortia',
    price: 'Custom',
    features: [
      'Full candidate ranking exports',
      'Priority access to new disease models',
      'API access for internal pipelines',
      'Direct line to the BioSynth science team',
    ],
    highlighted: true,
  },
  {
    name: 'Partner Network',
    audience: 'NGOs, funders & pharma partners',
    price: "Let's talk",
    features: [
      'Co-designed disease priority roadmaps',
      'Joint grant and publication support',
      'Wet-lab validation network introductions',
      'Custom data-sharing agreements',
    ],
  },
]
