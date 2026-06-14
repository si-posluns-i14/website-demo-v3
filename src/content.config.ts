// ============================================================================
// SINGLE SOURCE OF TRUTH FOR ALL SITE COPY
// All copy below is taken verbatim from i14-site-map.tex. Blank sections in the
// map (Social proof, News & Research) are intentionally left absent here.
// Do not invent or add copy that isn't in the map.
// ============================================================================

export const site = {
  companyName: "i14",
  nav: [
    { label: "Home", href: "#" },
    { label: "Platform", href: "#platform" },
    { label: "How we work", href: "#how-we-work" },
    { label: "Research", href: "#research" },
  ],
  primaryCta: { label: "Get in touch", href: "mailto:operations@i14.ai" },
};

// Tiny top-right labels per section
export const sectionLabels = {
  problemSolution: "Problem → Solution",
  platform: "Platform",
  howWeWork: "How we work",
  security: "Security",
  team: "Team",
  research: "Research",
  careers: "Careers",
  journalClub: "Journal Club",
  contact: "Contact",
};

// CONTACT subpage — map text verbatim
export const contact = {
  lead: "Email us at",
  email: "operations@i14.ai",
};

// 1. HERO
export const hero = {
  title: "AI with the Future in Mind",
  subtitle:
    "Continual learning infrastructure that anticipates the right action, solving problems that transformer models simply can't",
  cta: { label: "Get in touch", href: "mailto:operations@i14.ai" },
};

// 2. SOCIAL PROOF — intentionally blank in the map.

// 3. PROBLEM -> SOLUTION
export const problemSolution = {
  problem:
    "Transformer based systems rely on cloud compute and Dual memory systems",
  solution:
    "The Laplace Sequence Model delivers continual learning agentic systems, fast inference, and keeps data private",
};

// 4. THE PLATFORM — Build / Train / Deploy
export const platform = {
  steps: [
    {
      title: "Build",
      body: "Exact model specifications are produced through an intuitive elicitation process directly with the trainer.",
    },
    {
      title: "Train",
      body: "Enterprise Specific Data is ingested via data parsing and direct file upload. This information becomes the basis for synthetic data generation which is used to eliminate the need for fragile orchestration frameworks.",
    },
    {
      title: "Deploy",
      body: "Fully trained models can be hosted by i14, ported for self-hosting, pushed through NeoClouds, or packaged for on-device applications.",
    },
  ],
};

// 5. FEATURE DEEP-DIVE + HOW WE WORK — three paragraphs about the LSM
export const featureDeepDive = {
  paragraphs: [
    "i14's LSM architecture delivers advantages over transformers that are not incremental but categorical, specifically in workloads involving sustained reasoning, constrained hardware, and continuous adaptation.",
    "The headline numbers: O(1) inference complexity (cost does not scale with sequence length), continuous in-situ learning (models improve in deployment without retraining cycles), constant memory footprint at the edge, and hardware-agnostic deployment across NVIDIA, AMD, Qualcomm, and Apple silicon.",
    "These are not optimization tricks. They are structural properties of the architecture. The practical implication is that there are entire classes of workload (long-running agents, on-device intelligence, continuous adaptation on private data) where transformers face fundamental scaling constraints that LSMs do not.",
  ],
};

// 6. SECURITY & GOVERNANCE — three labelled blocks
export const security = {
  blocks: [
    {
      label: "Engineered for privacy",
      body: "i14 trains on your private data which never leaves your organization.",
    },
    {
      label: "Less commute, more compute",
      body: "Rather than sending data to the cloud, keep your data local. Deploy on-premise, in a private cloud, on-device, or at the edge.",
    },
    {
      label: "Always yours",
      body: "The domain specific model remains yours to keep. You're not just a tenant, you're an owner.",
    },
  ],
};

// 7. TEAM
export const team = {
  title: "Our Leadership Team",
  subtitle:
    "Meet the minds behind i14. Our team are committed to building the next generation of foundational AI models.",
  members: [
    {
      id: "simon-dennis",
      name: "Professor Simon Dennis",
      role: "Chief Scientific Officer",
      bio: "Simon leads our scientific direction with decades of expertise in cognitive science and artificial intelligence. He previously served as Director of the Complex Human Data Hub (CHDH) at the University of Melbourne and the Cognitive Science Center at Ohio State University.",
    },
    {
      id: "tom-mcleod",
      name: "Tom McLeod",
      role: "Chief Executive Officer",
      bio: "Tom is a seasoned entrepreneur and investor, having founded and led multiple successful startups. Most notably, he was the Founder and CEO of Myagi, a global retail enablement platform.",
    },
    {
      id: "massimo-bardetti",
      name: "Massimo Bardetti",
      role: "Chief Technology Officer",
      bio: "Massimo is a seasoned technology leader with a proven track record in guiding innovative projects from concept to successful deployment at companies including AWS and Microsoft.",
    },
    {
      id: "kevin-shabahang",
      name: "Dr Kevin Shabahang",
      role: "VP of AI Research",
      bio: "Kevin earned his PhD under Professor Dennis at the University of Melbourne, where he pioneered efficient architectures for language models. He later co-founded TimeCredit AI, a Boston-based startup offering AI-powered accounting and legal automation.",
    },
    {
      id: "michael-diamond",
      name: "Michael Diamond",
      role: "VP Product & Partnerships",
      bio: "Michael brings a cross-disciplinary background to i14. His career began in B2B and medical sales before he joined Professor Dennis's lab to pursue his interest in technology and statistics. He went on to hold key roles at two startups in data & AI, and now leads products and partnerships at i14.",
    },
  ],
};

// 8. NEWS & RESEARCH — intentionally blank in the map.

// 9. CLOSING CTA
export const closingCta = {
  title: "AI that's always thinking, always learning.",
  cta: { label: "Get in touch", href: "mailto:operations@i14.ai" },
};

// 10. FOOTER — exactly the five links the map lists
export const footer = {
  links: [
    { label: "Contact", href: "#/contact" },
    { label: "Careers", href: "#/careers" },
    { label: "Journal Club", href: "#/journal-club" },
    { label: "X (Twitter)", href: "https://x.com/i14labs" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/i14-ai/" },
  ],
};

// ============================================================================
// SEPARATE PAGES
// ============================================================================

// JOURNAL CLUB — form fields from the map
export const journalClub = {
  title: "Journal club",
  form: {
    heading: "Apply to Join",
    fields: [
      {
        name: "name",
        label: "Full Name",
        required: true,
        placeholder: "Jane Smith",
        type: "text" as const,
      },
      {
        name: "email",
        label: "Email",
        required: true,
        placeholder: "jane@example.com",
        type: "email" as const,
      },
      {
        name: "profile",
        label: "Profile URL",
        hint: "(LinkedIn or Google Scholar)",
        placeholder: "https://linkedin.com/in/janesmith",
        type: "url" as const,
      },
      {
        name: "info",
        label: "Additional Information",
        hint: "(optional)",
        placeholder: "Any details you'd like us to know",
        type: "textarea" as const,
      },
    ],
    submitLabel: "Submit Application",
    mailto: "operations@i14.ai",
  },
};

// CAREERS — single open role, expandable sections (map text verbatim)
export const careers = {
  title: "Careers",
  intro:
    "We're building a small, world-class team. If you've done meaningful work in ML systems, foundational model training, or AI research—and you're ready to push the boundaries of generative AI—we want to hear from you.",
  roles: [
    {
      title: "Machine Learning / AI Research Engineer",
      subtitle: "Next-Generation LLMs",
      location: "Melbourne, Australia / Remote",
      type: "Full-time",
      about: [
        "We are i14 - a generative AI startup developing a new class of large language model (LLM) architectures designed to be smarter, faster and greener than existing transformer-based models. We are focused on pushing the boundaries of training efficiency, model scalability, and computational performance.",
        "We are hiring two Machine Learning Research Engineers to help us develop and evaluate next-generation generative AI models. This is an opportunity to work at the cutting edge of AI architecture research while contributing to the development of more performant, efficient and sustainable AI.",
        "We are led by Professor Simon Dennis, a cognitive scientist and computer scientist with over 35 years of experience in building large language models. He previously served as Director of the Complex Human Data Hub at the University of Melbourne and the Cognitive Science Centre at Ohio State University. His latest work has led to the development of a novel alternative to the transformer architecture — a breakthrough that attracted significant venture capital investment and enabled our spin-out from the University of Melbourne.",
      ],
      sections: [
        {
          title: "Key Responsibilities",
          groups: [
            {
              heading: "Model Development & Training",
              items: [
                "Develop and evaluate large-scale language models using efficient training pipelines",
                "Benchmark novel architectures against state-of-the-art models to assess performance improvements",
                "Optimize hyperparameters and training methodologies to maximize efficiency and accuracy",
                "Develop and implement scalable training strategies that improve computational efficiency",
              ],
            },
            {
              heading: "Experiments & Analysis",
              items: [
                "Design rigorous experimentation frameworks for training, evaluation, and benchmarking",
                "Analyze scaling behavior, loss optimization, and convergence properties",
                "Integrate research findings into production-ready implementations",
              ],
            },
          ],
        },
        {
          title: "Required Skills & Qualifications",
          groups: [
            {
              heading: "Education & Experience",
              items: [
                "PhD or MSc in Machine Learning, Computer Science, Mathematics, Computational Linguistics, or a related field",
                "Alternatively, 1+ years of experience in LLM training, model architecture design, or ML research",
              ],
            },
            {
              heading: "Technical Expertise",
              items: [
                "Strong proficiency in Python and deep learning frameworks like PyTorch, Huggingface transformers, Deepspeed, Accelerate",
                "Experience in post training LLMs",
                "Deep understanding of model scaling, loss optimization, and computational efficiency",
              ],
            },
            {
              heading: "Computational & Optimization",
              items: [
                "Expertise in training stability, hyperparameter tuning, and loss function optimization",
                "Familiarity with HPC environments, cloud training on AWS (including containerization)",
              ],
            },
            {
              heading: "Research & Problem Solving",
              items: [
                "Ability to iterate quickly and experiment rigorously to refine training methodologies",
                "Enthusiasm for rethinking and improving the fundamental design of LLMs",
              ],
            },
          ],
        },
        {
          title: "Bonus Experience",
          groups: [
            {
              heading: "",
              items: [
                "Strong publication record in ML, NLP, or AI efficiency research",
                "Familiarity with distributed training (pipeline or model parallelism)",
                "Experience with synthetic data generation for LLM pretraining",
                "Past work on efficient inference techniques (MoE, quantization, sparsity)",
                "Experience collaborating with early-stage startups or research-focused AI labs",
              ],
            },
          ],
        },
        {
          title: "What We Offer",
          groups: [
            {
              heading: "",
              items: [
                "Opportunity to work on the future of LLMs—be at the forefront of AI innovation",
                "A fast-moving, research-driven environment with high-impact work",
                "Based in Melbourne, Australia but open to remote work globally",
              ],
            },
          ],
        },
      ],
      applyHref:
        "mailto:operations@i14.ai?subject=Application%3A%20ML%20%2F%20AI%20Research%20Engineer",
    },
  ],
};
