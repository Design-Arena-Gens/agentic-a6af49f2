/* eslint-disable react/no-array-index-key */
"use client";

import { useMemo, useState } from "react";
import type { AgentProfile, FramingQuestion } from "@/data/agents";

interface AgentExplorerProps {
  agents: AgentProfile[];
  questions: FramingQuestion[];
}

type AnswerMap = Record<string, string>;

const signalLabels: Record<string, string> = {
  revenue: "Revenue",
  productivity: "Productivity",
  quality: "Quality",
  insight: "Insight",
};

function ScoreBadge({ label }: { label: string }) {
  return (
    <span
      style={{
        background: "rgba(148, 163, 184, 0.12)",
        color: "#e2e8f0",
        padding: "6px 12px",
        borderRadius: "999px",
        fontSize: 12,
        letterSpacing: 0.3,
      }}
    >
      {label}
    </span>
  );
}

export function AgentExplorer({ agents, questions }: AgentExplorerProps) {
  const [answers, setAnswers] = useState<AnswerMap>({});

  const filteredAgents = useMemo(() => {
    const activeAnswers = Object.values(answers).filter(Boolean);
    if (activeAnswers.length === 0) {
      return agents;
    }

    return agents
      .map((agent) => {
        const score = activeAnswers.reduce((sum, answer) => {
          const normalized = answer.toLowerCase();
          const matches =
            agent.summary.toLowerCase().includes(normalized) ||
            agent.workflow.some((step) =>
              step.toLowerCase().includes(normalized)
            ) ||
            agent.differentiator.toLowerCase().includes(normalized);

          return sum + (matches ? 1 : 0);
        }, 0);

        return { agent, score };
      })
      .sort((a, b) => b.score - a.score)
      .map(({ agent }) => agent);
  }, [agents, answers]);

  return (
    <div
      style={{
        display: "grid",
        gap: 32,
        maxWidth: 1024,
        width: "100%",
      }}
    >
      <section
        style={{
          display: "grid",
          background: "var(--card)",
          border: `1px solid var(--card-border)`,
          boxShadow: "var(--shadow)",
          borderRadius: 24,
          padding: "32px clamp(24px, 4vw, 48px)",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p
            style={{
              fontSize: 13,
              color: "var(--accent)",
              letterSpacing: 1.5,
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Agentic Ideation Canvas
          </p>
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(32px, 5vw, 46px)",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Discover the agent that actually moves your metric.
          </h1>
          <p style={{ margin: 0, color: "var(--text-muted)", fontSize: 18 }}>
            Rapidly align on the highest-leverage agent strategy. Pick the
            context that fits, then review concrete workflows, integration
            surfaces, and differentiators tailor-fit to modern teams.
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gap: 24,
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          }}
        >
          {questions.map((question) => (
            <div
              key={question.id}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                padding: 20,
                borderRadius: 18,
                border: "1px solid rgba(148, 163, 184, 0.15)",
                background: "rgba(15, 23, 42, 0.5)",
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  letterSpacing: 1,
                }}
              >
                {question.prompt}
              </span>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                {question.options.map((option, index) => {
                  const isActive = answers[question.id] === option;
                  return (
                    <button
                      key={`${question.id}-${index}`}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [question.id]:
                            prev[question.id] === option ? "" : option,
                        }))
                      }
                      style={{
                        textAlign: "left",
                        borderRadius: 12,
                        padding: "12px 14px",
                        border: "1px solid rgba(148, 163, 184, 0.12)",
                        background: isActive
                          ? "var(--accent-strong)"
                          : "rgba(15, 23, 42, 0.65)",
                        color: isActive ? "#0f172a" : "var(--text)",
                        fontSize: 14,
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gap: 24,
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <h2
              style={{
                margin: 0,
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              Agent concepts ready for activation
            </h2>
            <span style={{ color: "var(--text-muted)", fontSize: 15 }}>
              Context-aware prioritization updates in real time as you
              experiment with direction.
            </span>
          </div>
          <ScoreBadge label={`${filteredAgents.length} matches`} />
        </header>

        <div
          style={{
            display: "grid",
            gap: 20,
          }}
        >
          {filteredAgents.map((agent) => (
            <article
              key={agent.id}
              style={{
                padding: "28px clamp(20px, 4vw, 36px)",
                borderRadius: 24,
                border: "1px solid rgba(148, 163, 184, 0.12)",
                background:
                  "linear-gradient(145deg, rgba(15, 23, 42, 0.72), rgba(30, 41, 59, 0.64))",
                boxShadow: "0 24px 60px rgba(2, 6, 23, 0.45)",
                display: "grid",
                gap: 20,
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: 22,
                    fontWeight: 600,
                  }}
                >
                  {agent.title}
                </h3>
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap",
                  }}
                >
                  <ScoreBadge
                    label={`Maturity · ${agent.maturity.toUpperCase()}`}
                  />
                  {agent.signals.map((signal) => (
                    <ScoreBadge
                      key={signal}
                      label={`Signal · ${signalLabels[signal] ?? signal}`}
                    />
                  ))}
                </div>
              </div>

              <p style={{ margin: 0, color: "var(--text-muted)", fontSize: 16 }}>
                {agent.summary}
              </p>

              <div
                style={{
                  display: "grid",
                  gap: 16,
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    padding: 20,
                    borderRadius: 18,
                    background: "rgba(8, 16, 32, 0.65)",
                    border: "1px solid rgba(148, 163, 184, 0.12)",
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      letterSpacing: 1,
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                    }}
                  >
                    Ideal teams
                  </span>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                    }}
                  >
                    {agent.idealTeams.map((team) => (
                      <span
                        key={team}
                        style={{
                          padding: "6px 12px",
                          borderRadius: 999,
                          background: "var(--chip-bg)",
                          color: "var(--accent)",
                          fontSize: 13,
                        }}
                      >
                        {team}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    padding: 20,
                    borderRadius: 18,
                    background: "rgba(8, 16, 32, 0.65)",
                    border: "1px solid rgba(148, 163, 184, 0.12)",
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      letterSpacing: 1,
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                    }}
                  >
                    Recommended workflow
                  </span>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: 18,
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      color: "#cbd5f5",
                      fontSize: 14,
                      lineHeight: 1.5,
                    }}
                  >
                    {agent.workflow.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    padding: 20,
                    borderRadius: 18,
                    background: "rgba(8, 16, 32, 0.65)",
                    border: "1px solid rgba(148, 163, 184, 0.12)",
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      letterSpacing: 1,
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                    }}
                  >
                    Differentiator
                  </span>
                  <p
                    style={{
                      margin: 0,
                      color: "#e2e8f0",
                      fontSize: 14,
                      lineHeight: 1.6,
                    }}
                  >
                    {agent.differentiator}
                  </p>
                  <span
                    style={{
                      fontSize: 12,
                      letterSpacing: 1,
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                    }}
                  >
                    Tooling stack
                  </span>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                    }}
                  >
                    {agent.tooling.map((tool) => (
                      <span
                        key={tool}
                        style={{
                          padding: "6px 12px",
                          borderRadius: 999,
                          background: "rgba(56, 189, 248, 0.12)",
                          color: "var(--text)",
                          fontSize: 13,
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
