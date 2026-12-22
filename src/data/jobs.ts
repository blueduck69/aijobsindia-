export type Workplace = "Remote" | "Hybrid" | "On-site";
export type Seniority = "Junior" | "Mid" | "Senior" | "Staff" | "Lead";
export type Category =
  | "Machine Learning"
  | "Research"
  | "Applied AI"
  | "Infrastructure"
  | "Data"
  | "Product";

export type Job = {
  id: string;
  title: string;
  company: string;
  initials: string;
  brandColor: string;
  location: string;
  workplace: Workplace;
  seniority: Seniority;
  category: Category;
  /** Annual base salary in lakhs of Indian rupees (LPA). */
  salaryMin: number;
  salaryMax: number;
  tags: string[];
  postedDaysAgo: number;
  featured?: boolean;
  description: string[];
  responsibilities: string[];
  requirements: string[];
};

export const seniorities: Seniority[] = ["Junior", "Mid", "Senior", "Staff", "Lead"];

export const categories: Category[] = [
  "Machine Learning",
  "Research",
  "Applied AI",
  "Infrastructure",
  "Data",
  "Product",
];

export const jobs: Job[] = [
  {
    id: "kaveri-ai-senior-ml-engineer",
    title: "Senior ML Engineer",
    company: "Kaveri AI",
    initials: "KA",
    brandColor: "#1b5bff",
    location: "Bengaluru, Karnataka",
    workplace: "Hybrid",
    seniority: "Senior",
    category: "Machine Learning",
    salaryMin: 28,
    salaryMax: 42,
    tags: ["PyTorch", "LLM fine-tuning", "Inference"],
    postedDaysAgo: 1,
    featured: true,
    description: [
      "Kaveri AI builds retrieval and ranking models for a voice assistant used by 12 million people across India. The team owns the models end to end, from dataset construction through to what runs in production.",
      "You would join a group of nine engineers who ship weekly, work directly with the product team, and keep a hard line between experiments that look promising and models that hold up under live traffic. The role is hybrid, with three days a week in our Bengaluru office.",
    ],
    responsibilities: [
      "Own the training loop for ranking and retrieval models, from data curation to evaluation.",
      "Cut inference latency on the serving stack without trading away ranking quality.",
      "Design offline evals that predict online results closely enough to trust.",
      "Review designs and mentor two mid-level engineers on the team.",
    ],
    requirements: [
      "Four or more years shipping ML models to production, ideally in search or recommendations.",
      "Strong Python and PyTorch, comfortable reading the source when the docs run out.",
      "Experience with GPU inference, batching and quantisation trade-offs.",
      "Clear written communication: your design docs are the way you persuade people.",
    ],
  },
  {
    id: "vajra-labs-research-scientist-alignment",
    title: "Research Scientist, Alignment",
    company: "Vajra Labs",
    initials: "VL",
    brandColor: "#7c3aed",
    location: "Hyderabad, Telangana",
    workplace: "Hybrid",
    seniority: "Senior",
    category: "Research",
    salaryMin: 30,
    salaryMax: 48,
    tags: ["RLHF", "Evals", "Transformers"],
    postedDaysAgo: 3,
    featured: true,
    description: [
      "Vajra Labs is a research group working on making language models more reliable for open-ended work in Indian languages. We publish, we take evals seriously, and we do not run the lab on demos.",
      "This role sits on the alignment team, three days a week in our Hyderabad office, with the rest of the week yours.",
    ],
    responsibilities: [
      "Design and run experiments on preference learning and reward modelling.",
      "Build evaluations that survive contact with a new model release.",
      "Write up results as internal reports and external papers.",
      "Work with the infrastructure team to make training runs reproducible.",
    ],
    requirements: [
      "A PhD or equivalent research experience in ML, NLP or a closely related field.",
      "Hands-on training experience with transformer models at scale.",
      "Comfortable with ambiguity: half of your experiments will fail and that is the job.",
      "A track record of published or open-sourced research is a strong plus.",
    ],
  },
  {
    id: "terra-kisan-applied-ai-engineer",
    title: "Applied AI Engineer (Agents)",
    company: "Terra Kisan",
    initials: "TK",
    brandColor: "#0f766e",
    location: "Pune, Maharashtra",
    workplace: "Remote",
    seniority: "Mid",
    category: "Applied AI",
    salaryMin: 18,
    salaryMax: 28,
    tags: ["TypeScript", "RAG", "Agents"],
    postedDaysAgo: 2,
    description: [
      "Terra Kisan helps farmers and agri-input dealers get crop advice in their own language. Advisors speak, we transcribe, and the model turns that into a clear action plan for the field.",
      "You would own the agent layer: tool calling, retrieval over agronomy guides, and the guardrails that stop a confident model from inventing a pesticide dose.",
    ],
    responsibilities: [
      "Ship agent workflows that handle real field recordings and messy audio.",
      "Own retrieval quality over a large, sensitive corpus of crop and weather guidance.",
      "Instrument the product so you can see exactly where a run went wrong.",
      "Pair with the two founders on what to build next.",
    ],
    requirements: [
      "Two or more years building production web apps in TypeScript.",
      "You have shipped something that calls an LLM API and survived real users.",
      "Comfort with evaluation: you measure quality instead of eyeballing outputs.",
      "Bonus: experience in agriculture, fintech or another regulated domain.",
    ],
  },
  {
    id: "netra-health-computer-vision-engineer",
    title: "Computer Vision Engineer",
    company: "Netra Health",
    initials: "NH",
    brandColor: "#be123c",
    location: "Chennai, Tamil Nadu",
    workplace: "On-site",
    seniority: "Senior",
    category: "Machine Learning",
    salaryMin: 24,
    salaryMax: 36,
    tags: ["Medical imaging", "PyTorch", "CUDA"],
    postedDaysAgo: 5,
    description: [
      "Netra Health reads radiology scans so that a radiologist can spend their attention on the images that need it. Our models run on hardware inside the hospital, not in a distant cloud.",
      "The team is 14 people, split between clinical, engineering and regulatory work, and sits together in Chennai.",
    ],
    responsibilities: [
      "Improve segmentation and detection models on CT and MRI studies.",
      "Package models for on-premise deployment with tight memory budgets.",
      "Work with radiologists to turn clinical feedback into measurable labels.",
      "Support regulatory submissions with reproducible evaluation reports.",
    ],
    requirements: [
      "Three or more years of computer vision experience in a regulated or safety-critical setting.",
      "Fluency in PyTorch and a working knowledge of CUDA optimisation.",
      "Experience with DICOM data and clinical imaging pipelines.",
      "Attention to documentation: reviewers will read everything you write.",
    ],
  },
  {
    id: "ledgerkart-data-engineer-pipelines",
    title: "Data Engineer, Training Pipelines",
    company: "LedgerKart",
    initials: "LK",
    brandColor: "#b45309",
    location: "Gurugram, Haryana",
    workplace: "Hybrid",
    seniority: "Mid",
    category: "Data",
    salaryMin: 16,
    salaryMax: 26,
    tags: ["Spark", "Airflow", "Datasets"],
    postedDaysAgo: 4,
    description: [
      "LedgerKart licenses a large, messy archive of Indian financial filings to research teams. Your job is turning that archive into training data people can actually trust.",
      "You would work alongside two ML engineers and a data curator, with two days a week in the Gurugram office.",
    ],
    responsibilities: [
      "Build and monitor batch pipelines that produce versioned training sets.",
      "Track provenance for every document so a model can be traced back to its sources.",
      "Cut the time to build a new dataset from weeks to days.",
      "Write the tests that catch silent data corruption before it reaches a model.",
    ],
    requirements: [
      "Three or more years of data engineering with Spark or an equivalent framework.",
      "Strong SQL and Python, and opinions about schema design.",
      "Experience orchestrating pipelines with Airflow or Dagster.",
      "You have debugged a pipeline at 2am and wrote down what you learned.",
    ],
  },
  {
    id: "yantra-robotics-ml-engineer",
    title: "Robotics ML Engineer",
    company: "Yantra Robotics",
    initials: "YR",
    brandColor: "#0369a1",
    location: "Bengaluru, Karnataka",
    workplace: "On-site",
    seniority: "Staff",
    category: "Machine Learning",
    salaryMin: 35,
    salaryMax: 55,
    tags: ["ROS 2", "Reinforcement learning", "Sim2real"],
    postedDaysAgo: 7,
    description: [
      "Yantra Robotics builds picking arms for warehouse operators who cannot find enough staff. The robots work in cold rooms, at odd angles, on packaging nobody designed for them.",
      "Our lab in Bengaluru has three cells running most days. You would be in the building, because sim-to-real transfer does not happen over a video call.",
    ],
    responsibilities: [
      "Own grasping policies from simulation through to a live cell.",
      "Close the sim-to-real gap with better domain randomisation and real-world data.",
      "Set the technical direction for perception and control interfaces.",
      "Mentor engineers across the perception and controls teams.",
    ],
    requirements: [
      "Five or more years in robotics ML, with shipped hardware in the loop.",
      "Experience with reinforcement learning or imitation learning for manipulation.",
      "Strong C++ and Python, comfortable in ROS 2.",
      "Willingness to be hands-on with the hardware, including the boring parts.",
    ],
  },
  {
    id: "bhasha-studio-ai-product-designer",
    title: "AI Product Designer",
    company: "Bhasha Studio",
    initials: "BS",
    brandColor: "#4d7c0f",
    location: "Remote (India)",
    workplace: "Remote",
    seniority: "Mid",
    category: "Product",
    salaryMin: 20,
    salaryMax: 32,
    tags: ["Figma", "Prototyping", "Prompt design"],
    postedDaysAgo: 6,
    description: [
      "Bhasha Studio makes a writing tool for people who draft long documents for a living: policy, legal, grants. Our users care about citations more than flourish.",
      "We are a team of 11 across India and we are looking for the first designer who is genuinely comfortable with a model in the middle of the interface.",
    ],
    responsibilities: [
      "Design flows where a model's output is easy to check, edit and reject.",
      "Prototype with real model calls instead of static mocks.",
      "Own the design of the citation and review experience end to end.",
      "Build the component vocabulary the front-end team works from.",
    ],
    requirements: [
      "Three or more years designing software products, with a portfolio that shows the thinking.",
      "You have shipped an interface that involves generated content or automation.",
      "Fluent in Figma and comfortable wiring a prototype to an API.",
      "Strong writing, since most of the interface is words.",
    ],
  },
  {
    id: "meghna-cloud-mlops-engineer",
    title: "MLOps Engineer",
    company: "Meghna Cloud",
    initials: "MC",
    brandColor: "#1b5bff",
    location: "Hyderabad, Telangana",
    workplace: "Hybrid",
    seniority: "Senior",
    category: "Infrastructure",
    salaryMin: 22,
    salaryMax: 34,
    tags: ["Kubernetes", "vLLM", "Observability"],
    postedDaysAgo: 8,
    description: [
      "Meghna Cloud runs LLM inference for Indian banks and insurers that must keep customer data inside the country. Everything we serve runs in a customer's own cloud tenancy.",
      "You would own the serving platform: the scheduler, the model servers, and the numbers that tell us whether a customer is getting their money's worth.",
    ],
    responsibilities: [
      "Operate vLLM and TGI deployments across Indian cloud regions.",
      "Build capacity planning that survives a customer's Monday morning spike.",
      "Make GPU cost and latency visible to every engineering team.",
      "Automate model rollouts with rollback that actually works.",
    ],
    requirements: [
      "Four or more years running production infrastructure, two of them with ML workloads.",
      "Deep Kubernetes experience and a healthy suspicion of YAML.",
      "Experience with GPU scheduling and inference servers.",
      "Strong Terraform and observability practice.",
    ],
  },
  {
    id: "paisapilot-junior-data-scientist-nlp",
    title: "Junior Data Scientist, NLP",
    company: "PaisaPilot",
    initials: "PP",
    brandColor: "#0f766e",
    location: "Remote (India)",
    workplace: "Remote",
    seniority: "Junior",
    category: "Data",
    salaryMin: 8,
    salaryMax: 14,
    tags: ["Python", "spaCy", "SQL"],
    postedDaysAgo: 1,
    description: [
      "PaisaPilot helps customer support teams find the themes inside 200,000 tickets a month, in Hindi, English and a mix of both. Most of the work is careful text cleaning and honest counting.",
      "This is a first role for someone who wants to be taught properly: you would pair with a senior data scientist for your first three months.",
    ],
    responsibilities: [
      "Build and maintain text classification pipelines for client ticket data.",
      "Validate themes against samples and report what the model gets wrong.",
      "Write the summaries clients read, in plain language.",
      "Improve the shared Python library the team uses every day.",
    ],
    requirements: [
      "A degree or a self-taught portfolio in a quantitative field.",
      "Comfortable Python and SQL, with some NLP library experience.",
      "Patience for messy text and a habit of checking your own numbers.",
      "Based in India and available for calls in IST.",
    ],
  },
  {
    id: "bharat-freight-lead-ai-engineer",
    title: "Lead AI Engineer",
    company: "Bharat Freight",
    initials: "BF",
    brandColor: "#ff5c2b",
    location: "Remote (India)",
    workplace: "Remote",
    seniority: "Lead",
    category: "Applied AI",
    salaryMin: 40,
    salaryMax: 60,
    tags: ["Systems design", "Leadership", "Evaluation"],
    postedDaysAgo: 9,
    description: [
      "Bharat Freight is a 30-person logistics software company. Our customers ask their fleet data questions in plain English; we turn that into answers they can defend in an audit.",
      "We need a lead who can hold the whole picture: the model, the retrieval, the permissions, and the three engineers who will build it with you.",
    ],
    responsibilities: [
      "Set the technical direction for the AI product surface.",
      "Own the evaluation harness and the quality bar that gates releases.",
      "Grow a team of three to six engineers over the next year.",
      "Work with security to keep customer data inside the agreed boundary.",
    ],
    requirements: [
      "Six or more years in software engineering, with two leading an ML or AI team.",
      "You have taken an LLM feature from prototype to a paying customer.",
      "Comfortable making architecture calls and living with the consequences.",
      "Experience hiring and mentoring engineers.",
    ],
  },
  {
    id: "katha-ai-prompt-engineer",
    title: "Prompt Engineer",
    company: "Katha AI",
    initials: "KT",
    brandColor: "#7c3aed",
    location: "Remote (India)",
    workplace: "Remote",
    seniority: "Mid",
    category: "Applied AI",
    salaryMin: 12,
    salaryMax: 20,
    tags: ["Evals", "Writing", "LLM ops"],
    postedDaysAgo: 12,
    description: [
      "Katha AI builds a customer-service assistant for Indian retailers, where the answer to half the questions is buried in a product manual from 2016.",
      "The job is part writer, part test engineer: you write the instructions, then you prove they work across a few thousand real conversations.",
    ],
    responsibilities: [
      "Write and maintain system prompts for four customer deployments.",
      "Grow the regression suite that catches prompt changes before customers do.",
      "Analyse failure cases and turn them into new test fixtures.",
      "Document what works so the rest of the team is not guessing.",
    ],
    requirements: [
      "Two or more years in a writing-heavy technical role.",
      "You have built evaluations for an LLM feature, even a small one.",
      "Basic Python for scripting test runs.",
      "Precise, plain writing with no filler.",
    ],
  },
  {
    id: "drishti-research-engineer-multimodal",
    title: "Research Engineer, Multimodal",
    company: "Drishti Research",
    initials: "DR",
    brandColor: "#0369a1",
    location: "Bengaluru, Karnataka",
    workplace: "Hybrid",
    seniority: "Senior",
    category: "Research",
    salaryMin: 26,
    salaryMax: 40,
    tags: ["JAX", "Diffusion", "Video"],
    postedDaysAgo: 10,
    description: [
      "Drishti Research is a small lab studying how models learn from video. We train on a modest cluster, so most of the interesting work is in the method rather than the budget.",
      "The team publishes openly and meets in person two days a week in Bengaluru.",
    ],
    responsibilities: [
      "Implement and train video diffusion models on our internal cluster.",
      "Build data filters that improve a corpus without a bigger compute bill.",
      "Reproduce results from recent papers and report where they break.",
      "Maintain the training code so others can run your experiments.",
    ],
    requirements: [
      "Three or more years of hands-on deep learning research or engineering.",
      "Experience with diffusion models or large video models.",
      "JAX or PyTorch at a level where you can debug a training run.",
      "A published paper or an open-source release you are proud of.",
    ],
  },
];
