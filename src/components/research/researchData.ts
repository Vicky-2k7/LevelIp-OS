import { ResearchPaper } from '../../types/roadmap';
import {
  PROJECT_DEADLINE_DDMMYYYY,
  PROJECT_START_DDMMYYYY,
  addDaysDDMMYYYY,
  parseDDMMYYYY,
} from './researchDateUtils';
import {
  MonthlyStage,
  PaperScreeningStatus,
  ResearchCommandState,
  SimplePaperRecord,
  TrackATask,
  TrackBTopic,
  TrackCTask,
  WeeklyPlanItem,
} from './researchTypes';

export const RESEARCH_CMD_STORAGE_KEY = 'levelup_research_cmd_v3';
export const RESEARCH_SYNC_EVENT = 'levelup-research-sync';

export const PAPER_STATUS_LIST: PaperScreeningStatus[] = [
  'Not Started',
  'In Progress',
  'Screened',
  'Selected for Deep Reading',
  'Deep Reading Completed',
];

export const GAP_STAGE_LIST = [
  'Candidate gap identified',
  'Supported by multiple papers',
  'Verified through full-paper reading',
  'Checked against additional literature',
  'Discussed with mentor',
  'Final research gap selected',
] as const;

export const TRACK_B_STATUSES = [
  'Upcoming',
  'Currently learning',
  'Needs revision',
  'Completed',
] as const;

export const createInitialMonths = (): MonthlyStage[] => [
  {
    id: 'rm-1',
    monthNumber: 1,
    title: 'Month 1 — Research Foundations & Literature Review',
    startDate: '10-12-2026',
    endDate: '09-01-2027',
    status: 'active',
    expectedOutcome: 'All 15 papers initially screened and the research landscape understood.',
    milestones: [
      { id: 'm1-1', text: 'Understand what a research paper is', completed: false },
      { id: 'm1-2', text: 'Learn research paper structure and how to read and write one', completed: false },
      { id: 'm1-3', text: 'Understand titles, abstracts and keywords', completed: false },
      { id: 'm1-4', text: 'Screen all 15 downloaded IEEE papers', completed: false },
      { id: 'm1-5', text: 'Compare research objectives, approaches and architectures', completed: false },
      { id: 'm1-6', text: 'Identify recurring methods and limitations', completed: false },
      { id: 'm1-7', text: 'Create preliminary research gap candidates', completed: false },
      { id: 'm1-8', text: 'Learn VS Code, Python environment setup and Git basics alongside the work', completed: false },
    ],
  },
  {
    id: 'rm-2',
    monthNumber: 2,
    title: 'Month 2 — Research Gap Verification & Technical Foundations',
    startDate: '10-01-2027',
    endDate: '09-02-2027',
    status: 'upcoming',
    expectedOutcome: 'Defensible research gap candidates, dataset understanding and image-processing foundations.',
    milestones: [
      { id: 'm2-1', text: 'Deep-read the most relevant papers', completed: false },
      { id: 'm2-2', text: 'Compare datasets, preprocessing, methodologies and evaluation methods', completed: false },
      { id: 'm2-3', text: 'Verify potential research gaps', completed: false },
      { id: 'm2-4', text: 'Finalize the research question with mentor guidance', completed: false },
      { id: 'm2-5', text: 'Learn NumPy, Pandas, Matplotlib and OpenCV progressively', completed: false },
      { id: 'm2-6', text: 'Understand image processing and image datasets', completed: false },
      { id: 'm2-7', text: 'Inspect potential crop disease datasets', completed: false },
    ],
  },
  {
    id: 'rm-3',
    monthNumber: 3,
    title: 'Month 3 — Machine Learning & Deep Learning',
    startDate: '10-02-2027',
    endDate: '09-03-2027',
    status: 'upcoming',
    expectedOutcome: 'Functional image classification pipeline and baseline CNN.',
    milestones: [
      { id: 'm3-1', text: 'ML fundamentals', completed: false },
      { id: 'm3-2', text: 'Classification and training pipelines', completed: false },
      { id: 'm3-3', text: 'Training, validation and testing', completed: false },
      { id: 'm3-4', text: 'Evaluation metrics', completed: false },
      { id: 'm3-5', text: 'Neural networks and backpropagation', completed: false },
      { id: 'm3-6', text: 'CNN architecture and image classification', completed: false },
      { id: 'm3-7', text: 'Introduction to PyTorch', completed: false },
      { id: 'm3-8', text: 'Build and train a basic CNN', completed: false },
    ],
  },
  {
    id: 'rm-4',
    monthNumber: 4,
    title: 'Month 4 — Model Implementation & Proposed Method',
    startDate: '10-03-2027',
    endDate: '09-04-2027',
    status: 'upcoming',
    expectedOutcome: 'Working baseline models and a defensible proposed methodology.',
    milestones: [
      { id: 'm4-1', text: 'PyTorch implementation', completed: false },
      { id: 'm4-2', text: 'Transfer learning', completed: false },
      { id: 'm4-3', text: 'ResNet50', completed: false },
      { id: 'm4-4', text: 'VGG19', completed: false },
      { id: 'm4-5', text: 'Efficient architectures where justified', completed: false },
      { id: 'm4-6', text: 'Study GAN-based Autoencoders if relevant to the research gap', completed: false },
      { id: 'm4-7', text: 'Implement suitable baseline models', completed: false },
      { id: 'm4-8', text: 'Design the proposed methodology with mentor guidance', completed: false },
    ],
  },
  {
    id: 'rm-5',
    monthNumber: 5,
    title: 'Month 5 — Experiments & Validation',
    startDate: '10-04-2027',
    endDate: '09-05-2027',
    status: 'upcoming',
    expectedOutcome: 'Reproducible results, comparisons and supporting figures.',
    milestones: [
      { id: 'm5-1', text: 'Train and evaluate selected models', completed: false },
      { id: 'm5-2', text: 'Conduct controlled experiments', completed: false },
      { id: 'm5-3', text: 'Hyperparameter tuning', completed: false },
      { id: 'm5-4', text: 'Compare baseline and proposed approaches', completed: false },
      { id: 'm5-5', text: 'Ablation studies where appropriate', completed: false },
      { id: 'm5-6', text: 'Confusion matrices and class-wise evaluation', completed: false },
      { id: 'm5-7', text: 'Error analysis', completed: false },
      { id: 'm5-8', text: 'Generalization and robustness testing where feasible', completed: false },
      { id: 'm5-9', text: 'Maintain experiment logs', completed: false },
    ],
  },
  {
    id: 'rm-6',
    monthNumber: 6,
    title: 'Month 6 — Research Paper Completion',
    startDate: '10-05-2027',
    endDate: '10-06-2027',
    status: 'upcoming',
    expectedOutcome: 'Complete research paper ready for mentor review and submission.',
    milestones: [
      { id: 'm6-1', text: 'Introduction', completed: false },
      { id: 'm6-2', text: 'Literature review', completed: false },
      { id: 'm6-3', text: 'Research gap and objectives', completed: false },
      { id: 'm6-4', text: 'Proposed methodology', completed: false },
      { id: 'm6-5', text: 'Dataset and experimental setup', completed: false },
      { id: 'm6-6', text: 'Results and discussion', completed: false },
      { id: 'm6-7', text: 'Conclusion and future work', completed: false },
      { id: 'm6-8', text: 'Abstract and references', completed: false },
      { id: 'm6-9', text: 'Formatting and supervisor revisions', completed: false },
      { id: 'm6-10', text: 'Final technical verification and submission preparation', completed: false },
    ],
  },
];

export const createInitialTrackA = (): TrackATask[] => [
  // Initial stage
  { id: 'ta-1', stage: 'Initial', title: 'Understand what research papers are', completed: false },
  { id: 'ta-2', stage: 'Initial', title: 'Learn their purpose and structure', completed: false },
  { id: 'ta-3', stage: 'Initial', title: 'Understand titles, abstracts, keywords and conclusions', completed: false },
  { id: 'ta-4', stage: 'Initial', title: 'Learn how to identify objectives, methodologies and contributions', completed: false },
  { id: 'ta-5', stage: 'Initial', title: 'Screen all 15 IEEE papers', completed: false },
  // Intermediate stage
  { id: 'ta-6', stage: 'Intermediate', title: 'Deep-read selected papers', completed: false },
  { id: 'ta-7', stage: 'Intermediate', title: 'Compare architectures, datasets and results', completed: false },
  { id: 'ta-8', stage: 'Intermediate', title: 'Identify limitations', completed: false },
  { id: 'ta-9', stage: 'Intermediate', title: 'Verify research gaps', completed: false },
  { id: 'ta-10', stage: 'Intermediate', title: 'Formulate research questions', completed: false },
  // Final stage
  { id: 'ta-11', stage: 'Final', title: 'Learn academic writing', completed: false },
  { id: 'ta-12', stage: 'Final', title: 'Write the introduction', completed: false },
  { id: 'ta-13', stage: 'Final', title: 'Write the literature review', completed: false },
  { id: 'ta-14', stage: 'Final', title: 'Explain the proposed methodology', completed: false },
  { id: 'ta-15', stage: 'Final', title: 'Document experiments', completed: false },
  { id: 'ta-16', stage: 'Final', title: 'Write results, discussion and conclusion', completed: false },
  { id: 'ta-17', stage: 'Final', title: 'Format references and finalize the manuscript', completed: false },
];

export const createInitialTrackB = (): TrackBTopic[] => [
  { id: 'tb-1', order: 1, title: 'Python revision and practical foundations', status: 'Upcoming', linkedTrackCId: 'tc-2' },
  { id: 'tb-2', order: 2, title: 'VS Code, extensions, terminal, environments and package management', status: 'Upcoming', linkedTrackCId: 'tc-1' },
  { id: 'tb-3', order: 3, title: 'NumPy', status: 'Upcoming', linkedTrackCId: 'tc-8' },
  { id: 'tb-4', order: 4, title: 'Pandas', status: 'Upcoming', linkedTrackCId: 'tc-10' },
  { id: 'tb-5', order: 5, title: 'Matplotlib', status: 'Upcoming', linkedTrackCId: 'tc-11' },
  { id: 'tb-6', order: 6, title: 'OpenCV and image processing', status: 'Upcoming', linkedTrackCId: 'tc-12' },
  { id: 'tb-7', order: 7, title: 'Image datasets and preprocessing', status: 'Upcoming', linkedTrackCId: 'tc-15' },
  { id: 'tb-8', order: 8, title: 'Machine Learning fundamentals', status: 'Upcoming', linkedTrackCId: 'tc-16' },
  { id: 'tb-9', order: 9, title: 'Model evaluation metrics', status: 'Upcoming', linkedTrackCId: 'tc-26' },
  { id: 'tb-10', order: 10, title: 'Neural networks', status: 'Upcoming', linkedTrackCId: 'tc-17' },
  { id: 'tb-11', order: 11, title: 'CNN architecture', status: 'Upcoming', linkedTrackCId: 'tc-18' },
  { id: 'tb-12', order: 12, title: 'PyTorch', status: 'Upcoming', linkedTrackCId: 'tc-19' },
  { id: 'tb-13', order: 13, title: 'Training pipelines and backpropagation', status: 'Upcoming', linkedTrackCId: 'tc-20' },
  { id: 'tb-14', order: 14, title: 'Transfer learning', status: 'Upcoming', linkedTrackCId: 'tc-21' },
  { id: 'tb-15', order: 15, title: 'ResNet50', status: 'Upcoming', linkedTrackCId: 'tc-22' },
  { id: 'tb-16', order: 16, title: 'VGG19', status: 'Upcoming', linkedTrackCId: 'tc-22' },
  { id: 'tb-17', order: 17, title: 'GAN-based Autoencoders, if relevant', status: 'Upcoming', linkedTrackCId: 'tc-24' },
  { id: 'tb-18', order: 18, title: 'Experimental evaluation and research methodology', status: 'Upcoming', linkedTrackCId: 'tc-28' },
];

export const createInitialTrackC = (): TrackCTask[] => [
  // Environment and tools
  { id: 'tc-1', group: 'Environment and tools', title: 'Install and understand VS Code', completed: false, prereqTrackBId: 'tb-2' },
  { id: 'tc-2', group: 'Environment and tools', title: 'Understand Python interpreters and virtual environments', completed: false, prereqTrackBId: 'tb-2' },
  { id: 'tc-3', group: 'Environment and tools', title: 'Understand terminal commands', completed: false, prereqTrackBId: 'tb-2' },
  { id: 'tc-4', group: 'Environment and tools', title: 'Install and understand Python packages', completed: false, prereqTrackBId: 'tb-2' },
  { id: 'tc-5', group: 'Environment and tools', title: 'Learn extensions and their purpose', completed: false, prereqTrackBId: 'tb-2' },
  { id: 'tc-6', group: 'Environment and tools', title: 'Organize the research project folder', completed: false, prereqTrackBId: 'tb-2' },
  { id: 'tc-7', group: 'Environment and tools', title: 'Use Git and GitHub for version control', completed: false, prereqTrackBId: 'tb-2' },

  // Data handling
  { id: 'tc-8', group: 'Data handling', title: 'Write NumPy programs', completed: false, prereqTrackBId: 'tb-3' },
  { id: 'tc-9', group: 'Data handling', title: 'Load and inspect existing suitable crop disease datasets', completed: false, prereqTrackBId: 'tb-7' },
  { id: 'tc-10', group: 'Data handling', title: 'Read CSV files using Pandas', completed: false, prereqTrackBId: 'tb-4' },
  { id: 'tc-11', group: 'Data handling', title: 'Visualize data with Matplotlib', completed: false, prereqTrackBId: 'tb-5' },
  { id: 'tc-12', group: 'Data handling', title: 'Load images using OpenCV', completed: false, prereqTrackBId: 'tb-6' },
  { id: 'tc-13', group: 'Data handling', title: 'Resize, crop and transform images', completed: false, prereqTrackBId: 'tb-6' },
  { id: 'tc-14', group: 'Data handling', title: 'Inspect image channels and dimensions', completed: false, prereqTrackBId: 'tb-6' },

  // Machine Learning and Deep Learning
  { id: 'tc-15', group: 'Machine Learning and Deep Learning', title: 'Prepare datasets (train / val / test splits)', completed: false, prereqTrackBId: 'tb-7' },
  { id: 'tc-16', group: 'Machine Learning and Deep Learning', title: 'Implement preprocessing pipeline', completed: false, prereqTrackBId: 'tb-8' },
  { id: 'tc-17', group: 'Machine Learning and Deep Learning', title: 'Build a basic neural network', completed: false, prereqTrackBId: 'tb-10' },
  { id: 'tc-18', group: 'Machine Learning and Deep Learning', title: 'Implement a CNN', completed: false, prereqTrackBId: 'tb-11' },
  { id: 'tc-19', group: 'Machine Learning and Deep Learning', title: 'Create PyTorch datasets and DataLoaders', completed: false, prereqTrackBId: 'tb-12' },
  { id: 'tc-20', group: 'Machine Learning and Deep Learning', title: 'Implement training loops', completed: false, prereqTrackBId: 'tb-13' },
  { id: 'tc-21', group: 'Machine Learning and Deep Learning', title: 'Train baseline models', completed: false, prereqTrackBId: 'tb-14' },
  { id: 'tc-22', group: 'Machine Learning and Deep Learning', title: 'Implement suitable pretrained architectures (ResNet50, VGG19)', completed: false, prereqTrackBId: 'tb-15' },

  // Research implementation
  { id: 'tc-23', group: 'Research implementation', title: 'Build the crop disease classification pipeline (using an existing suitable dataset)', completed: false, prereqTrackBId: 'tb-14' },
  { id: 'tc-24', group: 'Research implementation', title: 'Conduct controlled experiments', completed: false, prereqTrackBId: 'tb-18' },
  { id: 'tc-25', group: 'Research implementation', title: 'Save model checkpoints cleanly', completed: false, prereqTrackBId: 'tb-13' },
  { id: 'tc-26', group: 'Research implementation', title: 'Generate evaluation metrics (Accuracy, Precision, Recall, F1)', completed: false, prereqTrackBId: 'tb-9' },
  { id: 'tc-27', group: 'Research implementation', title: 'Produce graphs and confusion matrices', completed: false, prereqTrackBId: 'tb-9' },
  { id: 'tc-28', group: 'Research implementation', title: 'Document results and organize VS Code codebase', completed: false, prereqTrackBId: 'tb-18' },
];

const WEEKLY_BLUEPRINTS: {
  month: number;
  research: string;
  learning: string;
  building: string;
  tasks: { track: 'papers' | 'learning' | 'building'; title: string }[];
}[] = [
  // Month 1 (Weeks 1-4)
  {
    month: 1,
    research: 'Research paper purpose, IMRaD structure & titles of 15 IEEE papers',
    learning: 'VS Code setup, Python revision & virtual environment basics',
    building: 'Install VS Code, Python interpreter, .venv & project folder tree',
    tasks: [
      { track: 'papers', title: 'Understand research paper structure & review all 15 titles' },
      { track: 'learning', title: 'Review VS Code, terminal commands & Python functions/dicts' },
      { track: 'building', title: 'Configure .venv, essential VS Code extensions & Git repo' },
    ],
  },
  {
    month: 1,
    research: 'Screen Papers #01–#06 (Abstracts, Keywords & Objectives)',
    learning: 'Python file/path handling & Git commit workflow',
    building: 'Organize research folders & practice basic Git commits',
    tasks: [
      { track: 'papers', title: 'Screen IEEE papers #01–#06 in paper slots & physical notes' },
      { track: 'learning', title: 'Python package management (`pip`, `requirements.txt`)' },
      { track: 'building', title: 'Create reproducible folder structure (`data/`, `src/`, `runs/`)' },
    ],
  },
  {
    month: 1,
    research: 'Screen Papers #07–#12 (Methods, Datasets & Models)',
    learning: 'NumPy fundamentals & array dimensions',
    building: 'Write first NumPy array shape & statistics scripts in VS Code',
    tasks: [
      { track: 'papers', title: 'Screen IEEE papers #07–#12 & note architectures (VGG19/ResNet50)' },
      { track: 'learning', title: 'Study NumPy arrays, slicing, broadcasting & normalization' },
      { track: 'building', title: 'Write & run NumPy array manipulation script in VS Code' },
    ],
  },
  {
    month: 1,
    research: 'Complete screening #13–#15, compare methods & draft gap candidates',
    learning: 'Pandas tabular CSVs & Matplotlib basic plotting',
    building: 'Load sample metadata CSV with Pandas & render distribution plot',
    tasks: [
      { track: 'papers', title: 'Finish all 15/15 initial screenings & log gap candidates' },
      { track: 'learning', title: 'Study Pandas DataFrames and Matplotlib subplots' },
      { track: 'building', title: 'Write Pandas + Matplotlib dataset inspection script' },
    ],
  },
  // Month 2 (Weeks 5-8)
  {
    month: 2,
    research: 'Deep-read top 3 highest-relevance IEEE papers',
    learning: 'OpenCV basics (BGR vs RGB, pixel dimensions & channels)',
    building: 'Load leaf images in OpenCV & inspect channels/dimensions',
    tasks: [
      { track: 'papers', title: 'Deep-read selected papers #1–#3 & compare datasets' },
      { track: 'learning', title: 'Learn OpenCV image representation & color space conversion' },
      { track: 'building', title: 'Build OpenCV image channel/size inspector script' },
    ],
  },
  {
    month: 2,
    research: 'Deep-read next selected papers & compare preprocessing steps',
    learning: 'OpenCV resizing, cropping, filtering & image augmentations',
    building: 'Implement leaf image resize, crop & transform preview script',
    tasks: [
      { track: 'papers', title: 'Compare preprocessing & evaluation methods across papers' },
      { track: 'learning', title: 'Study spatial transformations & augmentation principles' },
      { track: 'building', title: 'Test OpenCV transform/crop script on existing crop leaf samples' },
    ],
  },
  {
    month: 2,
    research: 'Check gap candidates against newer additional literature',
    learning: 'Image datasets, class balance & train/val/test split hygiene',
    building: 'Inspect an existing suitable crop disease dataset cleanly',
    tasks: [
      { track: 'papers', title: 'Verify candidate research gaps against extra literature' },
      { track: 'learning', title: 'Understand dataset leakage & imbalanced disease classes' },
      { track: 'building', title: 'Write dataset class-balance audit & split generator CSV' },
    ],
  },
  {
    month: 2,
    research: 'Mentor sync to review gaps & finalize research question',
    learning: 'Machine Learning fundamentals (features, labels, overfitting)',
    building: 'Finalize preprocessing pipeline & clean dataset loader script',
    tasks: [
      { track: 'papers', title: 'Finalize research question with mentor feedback' },
      { track: 'learning', title: 'Review supervised classification, bias-variance & overfitting' },
      { track: 'building', title: 'Complete reusable preprocessing script on crop dataset' },
    ],
  },
  // Month 3 (Weeks 9-13)
  {
    month: 3,
    research: 'Draft bullet outline of Literature Review & Gap rationale',
    learning: 'Model evaluation metrics (Accuracy, Precision, Recall, F1, CM)',
    building: 'Implement sklearn baseline classifier & metrics helper',
    tasks: [
      { track: 'papers', title: 'Structure thematic paper comparison outline' },
      { track: 'learning', title: 'Master Confusion Matrix, Precision, Recall & Macro-F1' },
      { track: 'building', title: 'Code reusable evaluation metrics script (`metrics.py`)' },
    ],
  },
  {
    month: 3,
    research: 'Audit metrics reported by prior 15 papers for benchmark parity',
    learning: 'Neural networks, activations, loss functions & backpropagation',
    building: 'Build & test a basic multi-layer neural network in code',
    tasks: [
      { track: 'papers', title: 'Map evaluation metrics used in key baseline papers' },
      { track: 'learning', title: 'Understand weights, ReLU, cross-entropy & backprop' },
      { track: 'building', title: 'Implement a basic neural network classifier' },
    ],
  },
  {
    month: 3,
    research: 'Analyze CNN design choices across the selected IEEE papers',
    learning: 'CNN architecture (convolutions, pooling, receptive field)',
    building: 'Visualize feature/filter outputs & prepare CNN layer skeleton',
    tasks: [
      { track: 'papers', title: 'Document CNN layer & input-resolution choices from papers' },
      { track: 'learning', title: 'Study Conv2d, MaxPool, BatchNorm & feature maps' },
      { track: 'building', title: 'Implement basic CNN forward pass & test tensor shapes' },
    ],
  },
  {
    month: 3,
    research: 'Review PyTorch dataset conventions used in reproducible papers',
    learning: 'Introduction to PyTorch tensors, Dataset & DataLoader',
    building: 'Create custom PyTorch Dataset & DataLoader for crop leaves',
    tasks: [
      { track: 'papers', title: 'Cross-check training batch sizes & transforms in literature' },
      { track: 'learning', title: 'Learn PyTorch Tensor operations, Dataset & DataLoader APIs' },
      { track: 'building', title: 'Verify 1-batch loading speed & shapes with DataLoader' },
    ],
  },
  {
    month: 3,
    research: 'Consolidate Month 1–3 notes for midterm mentor progress check',
    learning: 'PyTorch training & validation loops + optimizers',
    building: 'Train first functional baseline CNN pipeline end-to-end',
    tasks: [
      { track: 'papers', title: 'Prepare midterm literature & baseline summary for mentor' },
      { track: 'learning', title: 'Master training loop (`zero_grad`, `backward`, `step`, `eval`)' },
      { track: 'building', title: 'Train basic CNN & save checkpoint + training curve' },
    ],
  },
  // Month 4 (Weeks 14-17)
  {
    month: 4,
    research: 'Study transfer learning fine-tuning protocols in IEEE crop papers',
    learning: 'Transfer learning (feature extraction vs layer unfreezing)',
    building: 'Modularize PyTorch training & checkpoint-saving runner',
    tasks: [
      { track: 'papers', title: 'Compare frozen vs fine-tuned transfer learning setups' },
      { track: 'learning', title: 'Learn pretrained weight loading & classifier head swap' },
      { track: 'building', title: 'Implement clean checkpoint save/resume utility' },
    ],
  },
  {
    month: 4,
    research: 'Compare ResNet50 vs VGG19 trade-offs noted in literature',
    learning: 'ResNet50 residual blocks & VGG19 sequential depth',
    building: 'Implement and verify ResNet50 & VGG19 baselines on dataset',
    tasks: [
      { track: 'papers', title: 'Log ResNet50 & VGG19 findings from screened IEEE pool' },
      { track: 'learning', title: 'Understand skip connections vs VGG parameter cost' },
      { track: 'building', title: 'Run ResNet50 and VGG19 baselines on identical splits' },
    ],
  },
  {
    month: 4,
    research: 'Evaluate if GAN-based Autoencoders / lightweight CNNs fit gap',
    learning: 'Efficient architectures & GAN-based Autoencoders (if justified)',
    building: 'Prototype justified model variant in VS Code',
    tasks: [
      { track: 'papers', title: 'Verify architectural justification against candidate gap' },
      { track: 'learning', title: 'Study lightweight models / GAN-AE theory cleanly' },
      { track: 'building', title: 'Implement candidate baseline or architectural module' },
    ],
  },
  {
    month: 4,
    research: 'Present proposed methodology block diagram to mentor',
    learning: 'Experimental methodology & fair control design',
    building: 'Build full end-to-end proposed crop pathology pipeline',
    tasks: [
      { track: 'papers', title: 'Draft methodology outline & freeze design with mentor' },
      { track: 'learning', title: 'Study ablation design & fixed-seed reproducibility' },
      { track: 'building', title: 'Assemble complete proposed PyTorch pipeline' },
    ],
  },
  // Month 5 (Weeks 18-21)
  {
    month: 5,
    research: 'Design formal experiment comparison tables (no fabricated metrics)',
    learning: 'Controlled hyperparameter tuning & learning-rate schedules',
    building: 'Run controlled baseline + proposed training runs cleanly',
    tasks: [
      { track: 'papers', title: 'Prepare results table schema matching target benchmarks' },
      { track: 'learning', title: 'Study validation-only LR, weight decay & regularizer tuning' },
      { track: 'building', title: 'Execute controlled experiments & log runs CSV' },
    ],
  },
  {
    month: 5,
    research: 'Document baseline vs proposed findings neutrally',
    learning: 'Ablation studies & component attribution',
    building: 'Run ablation study isolating each proposed modification',
    tasks: [
      { track: 'papers', title: 'Write objective observations comparing baseline vs proposed' },
      { track: 'learning', title: 'Learn how reviewers verify causal ablation evidence' },
      { track: 'building', title: 'Complete ablation runs & archive saved checkpoints' },
    ],
  },
  {
    month: 5,
    research: 'Plan Discussion section failure-case analysis',
    learning: 'Class-wise evaluation, Confusion Matrices & Error Analysis',
    building: 'Generate Confusion Matrices, F1 tables & failure-case visuals',
    tasks: [
      { track: 'papers', title: 'Analyze confused pathology classes for Discussion text' },
      { track: 'learning', title: 'Interpret precision/recall drops on visually similar diseases' },
      { track: 'building', title: 'Generate high-DPI Confusion Matrix & metric plots' },
    ],
  },
  {
    month: 5,
    research: 'Review all figures & experimental logs with mentor',
    learning: 'Robustness / generalization testing & compute cost measurement',
    building: 'Run generalization checks, latency count & finalize clean code',
    tasks: [
      { track: 'papers', title: 'Verify all tables/plots reflect authentic experimental runs' },
      { track: 'learning', title: 'Measure params/latency & verify cross-condition generalization' },
      { track: 'building', title: 'Freeze experiment logs & clean VS Code repository' },
    ],
  },
  // Month 6 (Weeks 22-26)
  {
    month: 6,
    research: 'Draft Introduction & synthesize Literature Review',
    learning: 'Academic writing structure & neutral scientific tone',
    building: 'Export verified dataset statistics & comparison figures',
    tasks: [
      { track: 'papers', title: 'Write Introduction & Literature Review drafts cleanly' },
      { track: 'learning', title: 'Review scientific citation etiquette & anti-plagiarism rules' },
      { track: 'building', title: 'Verify dataset count tables match scripts 100%' },
    ],
  },
  {
    month: 6,
    research: 'Write Research Gap, Objectives & Proposed Methodology',
    learning: 'Writing reproducible methodology & architecture diagrams',
    building: 'Draw clear system architecture diagram matching code layers',
    tasks: [
      { track: 'papers', title: 'Write Gap, Objectives & Proposed Methodology sections' },
      { track: 'learning', title: 'Verify equations & symbol definitions clearly' },
      { track: 'building', title: 'Generate clean pipeline figure matching final code' },
    ],
  },
  {
    month: 6,
    research: 'Write Dataset, Experimental Setup, Results & Discussion',
    learning: 'Objective result reporting without exaggeration',
    building: 'Re-verify seed reproducibility & final checkpoints',
    tasks: [
      { track: 'papers', title: 'Draft Experimental Setup, Results & Discussion sections' },
      { track: 'learning', title: 'Cross-check Discussion failure cases against saved logs' },
      { track: 'building', title: 'Archive clean GitHub/local code release tag' },
    ],
  },
  {
    month: 6,
    research: 'Write Conclusion, Future Work, Abstract & IEEE References',
    learning: 'IEEE two-column formatting & bibliography checks',
    building: 'Format full manuscript in IEEE LaTeX/Word template',
    tasks: [
      { track: 'papers', title: 'Draft Conclusion, Future Work, Abstract & IEEE References' },
      { track: 'learning', title: 'Learn IEEE reference formatting & figure caption rules' },
      { track: 'building', title: 'Compile clean PDF & audit every number/citation' },
    ],
  },
  {
    month: 6,
    research: 'Supervisor revisions, technical check & submission prep',
    learning: 'Camera-ready & similarity/compliance verification',
    building: 'Deliver final verified PDF + clean reproducible code archive',
    tasks: [
      { track: 'papers', title: 'Incorporate supervisor revisions & complete submission check' },
      { track: 'learning', title: 'Verify all references, figures, and reproducibility notes' },
      { track: 'building', title: 'Package clean code README & experiment artifacts' },
    ],
  },
];

export const buildWeeksFromDates = (
  startDateStr: string = PROJECT_START_DDMMYYYY,
  deadlineDateStr: string = PROJECT_DEADLINE_DDMMYYYY,
  existingWeeks?: WeeklyPlanItem[]
): WeeklyPlanItem[] => {
  const startDt = parseDDMMYYYY(startDateStr);
  const endDt = parseDDMMYYYY(deadlineDateStr);
  const totalDays =
    startDt && endDt ? Math.max(7, Math.round((endDt.getTime() - startDt.getTime()) / 86400000)) : 182;

  return WEEKLY_BLUEPRINTS.map((bp, idx) => {
    const weekNumber = idx + 1;
    const weekStartOffset = idx * 7;
    const weekEndOffset = idx === WEEKLY_BLUEPRINTS.length - 1 ? totalDays : weekStartOffset + 6;
    const startDate = addDaysDDMMYYYY(startDateStr, weekStartOffset);
    const endDate =
      idx === WEEKLY_BLUEPRINTS.length - 1
        ? deadlineDateStr
        : addDaysDDMMYYYY(startDateStr, weekEndOffset);

    const existing = existingWeeks?.find(w => w.weekNumber === weekNumber);
    if (existing) {
      return {
        ...existing,
        startDate,
        endDate,
      };
    }

    return {
      id: `rw-${weekNumber}`,
      weekNumber,
      monthNumber: bp.month,
      startDate,
      endDate,
      researchTarget: bp.research,
      learningTarget: bp.learning,
      buildingTarget: bp.building,
      tasks: bp.tasks.map((t, ti) => ({
        id: `rw-${weekNumber}-t-${ti + 1}`,
        track: t.track,
        title: t.title,
        status: 'pending',
      })),
    };
  });
};

export const createEmptyPapers15 = (): SimplePaperRecord[] =>
  Array.from({ length: 15 }, (_, i) => ({
    id: `ieee-slot-${i + 1}`,
    slotNumber: i + 1,
    title: '',
    authorsYear: '',
    pdfRef: '',
    status: 'Not Started',
    checks: {
      titleUnderstood: false,
      abstractUnderstood: false,
      keywordsIdentified: false,
      initialAnalysisCompleted: false,
    },
    shortNote: '',
  }));

export const createDefaultResearchCommandState = (
  legacyResearch: ResearchPaper
): ResearchCommandState => {
  // Start cleanly with the user's real 6-month project parameters
  const rawTitle = legacyResearch?.title?.trim();
  const title =
    rawTitle && rawTitle.length > 0
      ? rawTitle
      : 'Crop Disease Detection & Leaf Pathology Classification (Deep Learning)';

  const advisor =
    legacyResearch?.advisor &&
    legacyResearch.advisor !== 'Dr. Academic Supervisor, Dept. of CSE'
      ? legacyResearch.advisor
      : '';

  const venue =
    legacyResearch?.targetVenue &&
    legacyResearch.targetVenue !==
      'IEEE International Conference on Image Processing / Springer Agri-Informatics'
      ? legacyResearch.targetVenue
      : '';

  const papers = createEmptyPapers15();

  // Safely preserve any paper titles user entered in earlier sessions if non-empty
  try {
    const v2Raw = localStorage.getItem('levelup_research_os_v2');
    if (v2Raw) {
      const parsed = JSON.parse(v2Raw) as {
        papers?: {
          slotNumber?: number | null;
          title?: string;
          authors?: string;
          year?: string;
          pdfReference?: string;
          url?: string;
          personalNotes?: string;
          screening?: {
            titleReviewed?: boolean;
            abstractAnalyzed?: boolean;
            keywordsAnalyzed?: boolean;
          };
        }[];
      };
      if (Array.isArray(parsed.papers)) {
        parsed.papers
          .filter(p => p?.title?.trim())
          .slice(0, 15)
          .forEach((p, idx) => {
            const slotIdx = p.slotNumber && p.slotNumber >= 1 && p.slotNumber <= 15 ? p.slotNumber - 1 : idx;
            const target = papers[slotIdx];
            if (!target || target.title) return;
            target.title = p.title?.trim() || '';
            target.authorsYear = [p.authors, p.year].filter(Boolean).join(', ');
            target.pdfRef = p.pdfReference || p.url || '';
            target.shortNote = p.personalNotes || '';
            if (p.screening?.titleReviewed) {
              target.checks.titleUnderstood = true;
              target.status = 'In Progress';
            }
            if (p.screening?.abstractAnalyzed) target.checks.abstractUnderstood = true;
            if (p.screening?.keywordsAnalyzed) target.checks.keywordsIdentified = true;
          });
      }
    }
  } catch {
    // Ignore malformed migration JSON
  }

  return {
    version: 3,
    meta: {
      title,
      startDate: PROJECT_START_DDMMYYYY,
      deadlineDate: PROJECT_DEADLINE_DDMMYYYY,
      supervisor: advisor,
      targetVenue: venue,
      dailyMaxHours: 3,
    },
    months: createInitialMonths(),
    trackA: createInitialTrackA(),
    trackB: createInitialTrackB(),
    trackC: createInitialTrackC(),
    weeks: buildWeeksFromDates(PROJECT_START_DDMMYYYY, PROJECT_DEADLINE_DDMMYYYY),
    dailyHoursByDate: {},
    papers,
    gaps: [],
  };
};
