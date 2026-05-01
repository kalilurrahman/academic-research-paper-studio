import { useMemo, useState } from "react";
import {
  BookMarked,
  Check,
  Clipboard,
  Download,
  FileCode2,
  FileText,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  buildResearchPaperArtifacts,
  type CitationStyle,
  type PaperLength,
  type ResearchPaperInput,
  type ResearchPaperMode,
} from "./lib/researchPaperBuilder";

const defaultInput: ResearchPaperInput = {
  topic:
    "Beyond the Credits: A Business Analytics Framework for Reconciling AI Data Center Energy Consumption and Authentic Green Marketing",
  researchQuestion:
    "How can business analytics reconcile the physical energy consumption of AI data centers with authentic, verifiable green marketing claims?",
  field: "business analytics, green marketing, information systems, sustainability management",
  method:
    "conceptual framework with a simulated enterprise AI workload evaluation across five geographic data center zones",
  theory:
    "green marketing authenticity, location-based emissions accounting, resource efficiency, and analytics-enabled operational transparency",
  dataContext:
    "hypothetical hyperscale AI infrastructure telemetry including PUE, WUE, local grid carbon intensity, workload classes, latency constraints, and Scope 3 reporting outputs",
  targetJournal:
    "Journal of Business Research, Business Strategy and the Environment, Information Systems Frontiers, or an aligned sustainability management journal",
  citationStyle: "apa7",
  paperLength: "journal",
  mode: "full-pipeline",
  contribution:
    "Introduce the Location-Aware Green AI Analytics Framework (LAGAAF), linking real-time data center telemetry, carbon-aware workload routing, and transparent marketing translation.",
  constraints:
    "Use the supplied outline and references. Distinguish location-based emissions from market-based REC/PPA claims. Include risks such as greenwashing, carbon colonialism, latency trade-offs, and Jevons paradox.",
};

function triggerDownload(content: string, filename: string, type: string): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export default function App() {
  const [input, setInput] = useState<ResearchPaperInput>(defaultInput);
  const [activeOutput, setActiveOutput] = useState<"prompt" | "latex">("prompt");
  const [copied, setCopied] = useState(false);

  const artifacts = useMemo(() => buildResearchPaperArtifacts(input), [input]);
  const output = activeOutput === "prompt" ? artifacts.prompt : artifacts.latex;

  const update = <K extends keyof ResearchPaperInput>(key: K, value: ResearchPaperInput[K]) => {
    setInput((current) => ({ ...current, [key]: value }));
  };

  const copyOutput = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="brand-mark">
          <BookMarked size={32} />
        </div>
        <div className="hero-copy">
          <div className="eyebrow">LaTeX-centric academic writing workspace</div>
          <h1>Academic Research Paper Studio</h1>
          <p>
            Build publishable management and social science paper packages with staged research,
            citation safeguards, reviewer-risk checks, and exportable TeX.
          </p>
        </div>
        <button className="secondary-button" onClick={() => setInput(defaultInput)}>
          <RefreshCw size={16} />
          Reset sample
        </button>
      </header>

      <main className="workspace">
        <section className="input-panel" aria-label="Paper intake">
          <Field label="Topic">
            <textarea value={input.topic} onChange={(event) => update("topic", event.target.value)} rows={3} />
          </Field>

          <Field label="Research question">
            <textarea
              value={input.researchQuestion}
              onChange={(event) => update("researchQuestion", event.target.value)}
              rows={4}
            />
          </Field>

          <div className="field-grid">
            <Field label="Paper mode">
              <select value={input.mode} onChange={(event) => update("mode", event.target.value as ResearchPaperMode)}>
                <option value="full-pipeline">Full pipeline</option>
                <option value="empirical-imrad">Empirical IMRaD</option>
                <option value="literature-review">Literature review</option>
                <option value="case-study">Case study</option>
                <option value="theoretical">Theoretical paper</option>
                <option value="revision">Revision workflow</option>
              </select>
            </Field>

            <Field label="Citation style">
              <select
                value={input.citationStyle}
                onChange={(event) => update("citationStyle", event.target.value as CitationStyle)}
              >
                <option value="apa7">APA 7.0</option>
                <option value="chicago">Chicago author-date</option>
                <option value="ieee">IEEE</option>
                <option value="vancouver">Vancouver</option>
              </select>
            </Field>
          </div>

          <Field label="Field">
            <input value={input.field} onChange={(event) => update("field", event.target.value)} />
          </Field>

          <Field label="Target journal or venue">
            <input value={input.targetJournal} onChange={(event) => update("targetJournal", event.target.value)} />
          </Field>

          <Field label="Theory lens">
            <textarea value={input.theory} onChange={(event) => update("theory", event.target.value)} rows={3} />
          </Field>

          <Field label="Method/design">
            <textarea value={input.method} onChange={(event) => update("method", event.target.value)} rows={3} />
          </Field>

          <Field label="Data/context">
            <textarea value={input.dataContext} onChange={(event) => update("dataContext", event.target.value)} rows={3} />
          </Field>

          <Field label="Contribution">
            <textarea value={input.contribution} onChange={(event) => update("contribution", event.target.value)} rows={3} />
          </Field>

          <Field label="Constraints">
            <textarea value={input.constraints} onChange={(event) => update("constraints", event.target.value)} rows={3} />
          </Field>

          <Field label="Length">
            <select
              value={input.paperLength}
              onChange={(event) => update("paperLength", event.target.value as PaperLength)}
            >
              <option value="conference">Conference paper</option>
              <option value="journal">Journal article</option>
              <option value="working-paper">Working paper</option>
            </select>
          </Field>
        </section>

        <section className="output-panel" aria-label="Generated artifacts">
          <div className="checks">
            {artifacts.checklist.map((item, index) => (
              <article className="check-card" key={item}>
                <div>
                  <ShieldCheck size={16} />
                  <span>Gate {index + 1}</span>
                </div>
                <p>{item}</p>
              </article>
            ))}
          </div>

          <div className="artifact">
            <div className="artifact-toolbar">
              <div className="tabs" role="tablist" aria-label="Artifact tabs">
                <button
                  className={activeOutput === "prompt" ? "active" : ""}
                  onClick={() => setActiveOutput("prompt")}
                  type="button"
                >
                  <FileText size={16} />
                  Research prompt
                </button>
                <button
                  className={activeOutput === "latex" ? "active" : ""}
                  onClick={() => setActiveOutput("latex")}
                  type="button"
                >
                  <FileCode2 size={16} />
                  LaTeX skeleton
                </button>
              </div>
              <div className="actions">
                <button onClick={copyOutput} type="button">
                  {copied ? <Check size={16} /> : <Clipboard size={16} />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  onClick={() =>
                    triggerDownload(artifacts.prompt, "research-paper-pipeline-prompt.md", "text/markdown;charset=utf-8")
                  }
                  type="button"
                >
                  <Download size={16} />
                  Prompt
                </button>
                <button
                  onClick={() => triggerDownload(artifacts.latex, "paper-main.tex", "application/x-tex;charset=utf-8")}
                  type="button"
                >
                  <Download size={16} />
                  TeX
                </button>
              </div>
            </div>
            <pre>{output}</pre>
          </div>
        </section>
      </main>
    </div>
  );
}
