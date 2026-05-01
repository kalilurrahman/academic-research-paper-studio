export type ResearchPaperMode =
  | "full-pipeline"
  | "literature-review"
  | "empirical-imrad"
  | "case-study"
  | "theoretical"
  | "revision";

export type CitationStyle = "apa7" | "chicago" | "ieee" | "vancouver";

export type PaperLength = "conference" | "journal" | "working-paper";

export interface ResearchPaperInput {
  topic: string;
  researchQuestion: string;
  field: string;
  method: string;
  theory: string;
  dataContext: string;
  targetJournal: string;
  citationStyle: CitationStyle;
  paperLength: PaperLength;
  mode: ResearchPaperMode;
  contribution: string;
  constraints: string;
}

export interface ResearchPaperArtifacts {
  title: string;
  prompt: string;
  latex: string;
  checklist: string[];
}

const citationLabels: Record<CitationStyle, string> = {
  apa7: "APA 7.0",
  chicago: "Chicago author-date",
  ieee: "IEEE",
  vancouver: "Vancouver",
};

const modeLabels: Record<ResearchPaperMode, string> = {
  "full-pipeline": "full research-to-paper pipeline",
  "literature-review": "thematic literature review",
  "empirical-imrad": "empirical IMRaD article",
  "case-study": "management case study",
  theoretical: "theoretical or conceptual article",
  revision: "revision and reviewer-response workflow",
};

const lengthGuides: Record<PaperLength, string> = {
  conference: "6,000 to 8,000 words with a tight conference-paper structure",
  journal: "8,000 to 12,000 words with publishable journal depth",
  "working-paper": "10,000 to 14,000 words with appendices and transparent limitations",
};

function clean(value: string, fallback: string): string {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function titleCase(value: string): string {
  return value
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .slice(0, 14)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function buildResearchPaperArtifacts(input: ResearchPaperInput): ResearchPaperArtifacts {
  const topic = clean(input.topic, "Untitled management and social science research topic");
  const question = clean(input.researchQuestion, "Define a precise research question before drafting.");
  const field = clean(input.field, "management and social science");
  const method = clean(input.method, "mixed-methods or theory-appropriate design");
  const theory = clean(input.theory, "relevant management and social science theory");
  const dataContext = clean(input.dataContext, "dataset, cases, interviews, archival sources, or survey context to be specified");
  const targetJournal = clean(input.targetJournal, "a peer-reviewed management or social science journal");
  const contribution = clean(input.contribution, "theoretical, empirical, and practical contribution to be sharpened");
  const constraints = clean(input.constraints, "No constraints supplied.");
  const title = titleCase(topic);
  const citationLabel = citationLabels[input.citationStyle];
  const modeLabel = modeLabels[input.mode];
  const lengthGuide = lengthGuides[input.paperLength];

  const checklist = [
    "State the research question, theory, method, contribution, and boundary conditions before drafting.",
    "Use only verifiable references; mark uncertain citations as NEEDS VERIFICATION instead of fabricating details.",
    "Separate literature synthesis from author claims and keep a claim-to-source audit trail.",
    "Include management and social science fit: theory, construct definitions, method justification, validity, limitations, and implications.",
    "Produce LaTeX-ready sections, BibTeX placeholders, tables, figure callouts, and reviewer-risk notes.",
  ];

  const prompt = `You are an academic research-paper collaborator for management and social science research. Build a publishable, LaTeX-centric paper package using a human-in-the-loop workflow inspired by local-first LaTeX workspaces and staged academic research pipelines.

PROJECT BRIEF
- Topic: ${topic}
- Field: ${field}
- Research question: ${question}
- Target venue: ${targetJournal}
- Paper type: ${modeLabel}
- Target length: ${lengthGuide}
- Citation style: ${citationLabel}
- Theory lens: ${theory}
- Method/design: ${method}
- Data/context: ${dataContext}
- Intended contribution: ${contribution}
- Constraints: ${constraints}

NON-NEGOTIABLE RESEARCH RULES
1. Do not invent references, DOIs, sample sizes, journal names, page ranges, statistics, or findings.
2. Every substantive claim must be tagged as one of: [SUPPORTED], [NEEDS SOURCE], [METHOD ASSUMPTION], [AUTHOR INPUT NEEDED].
3. If live literature search is available, search recent and seminal work. If not available, create a search plan and BibTeX placeholders with verification fields.
4. Prefer peer-reviewed management and social science sources. Include methods and theory classics only when they genuinely support the argument.
5. Keep the author in control: ask for confirmation before locking the research question, model, dataset, and final argument.

WORKFLOW
Stage 1: Research framing
- Refine the research question and 3 to 5 subquestions.
- Define constructs, theory lens, unit of analysis, and boundary conditions.
- Output a search strategy with databases, search strings, inclusion/exclusion criteria, and screening notes.

Stage 2: Literature synthesis
- Build a synthesis matrix with streams, seminal works, recent works, methods used, findings, gaps, and contradictions.
- Identify what is already known, what remains unresolved, and what this paper can credibly add.

Stage 3: Paper architecture
- Produce an outline in publishable order: title, abstract, introduction, theory/literature, hypotheses or propositions, methods, findings, discussion, implications, limitations, conclusion, references, appendices.
- For each section, specify the core claim, evidence needed, and likely reviewer objection.

Stage 4: Drafting
- Draft polished academic prose in a clear management/social-science voice.
- Include LaTeX section commands, tables, figure placeholders, BibTeX citation keys, and notes for missing evidence.
- For empirical papers, include measurement, identification/validity logic, robustness checks, ethics, and limitations.

Stage 5: Integrity and review
- Run a citation audit, claim audit, methods-risk audit, and contribution audit.
- Simulate editor plus three reviewers: theory reviewer, methods reviewer, and practical-implications reviewer.
- Produce a revision roadmap ranked by severity.

Stage 6: Final package
- Return:
  A. LaTeX manuscript body.
  B. BibTeX entries or placeholders with verification status.
  C. Tables and figures plan.
  D. Reviewer-risk memo.
  E. AI-use disclosure draft suitable for journal policy adaptation.

Start with Stage 1. If critical information is missing, ask concise questions first; otherwise proceed and clearly mark assumptions.`;

  const latex = `\\documentclass[man,12pt]{apa7}
\\usepackage[american]{babel}
\\usepackage{csquotes}
\\usepackage{booktabs}
\\usepackage{longtable}
\\usepackage{threeparttable}
\\usepackage{graphicx}
\\usepackage{hyperref}
\\usepackage[style=apa,backend=biber]{biblatex}
\\addbibresource{references.bib}

\\title{${title}}
\\shorttitle{${title.slice(0, 45)}}
\\authorsnames{Author Name}
\\authorsaffiliations{Institution Name}

\\abstract{
% Write 150 to 250 words after the claim and citation audit is complete.
% Research question: ${question}
}

\\keywords{${field}, management research, social science, ${method}}

\\begin{document}
\\maketitle

\\section{Introduction}
% Establish the managerial or social problem, research gap, research question, and contribution.

\\section{Theory and Literature Review}
% Synthesize literature streams and define constructs. Use verified citations only.

\\section{Research Design}
% Method/design: ${method}
% Data/context: ${dataContext}

\\section{Findings}
% Present evidence, tables, models, or case themes.

\\section{Discussion}
% Explain theoretical contribution, practical implications, boundary conditions, and limitations.

\\section{Conclusion}
% Close with the core answer to the research question.

\\printbibliography

\\appendix
\\section{Search Strategy and Citation Audit}
% Add databases, search strings, inclusion criteria, and verification status.

\\end{document}
`;

  return { title, prompt, latex, checklist };
}
