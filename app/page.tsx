import { AgentExplorer } from "@/components/AgentExplorer";
import { agents, framingQuestions } from "@/data/agents";

export default function Page() {
  return (
    <main
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <AgentExplorer agents={agents} questions={framingQuestions} />
    </main>
  );
}
