import { useSelector } from "react-redux";

export default function QMS() {
  const history = useSelector((state) => state.interaction.history);

  const total = history.length;
  const followUps = history.filter((i) => i.followUpRequired).length;
  const noFollowUps = total - followUps;

  const typeCount = history.reduce(
    (acc, i) => {
      acc[i.interactionType] = (acc[i.interactionType] || 0) + 1;
      return acc;
    },
    {}
  );

  const sentimentCount = history.reduce(
    (acc, i) => {
      const text = i.notes?.toLowerCase() || "";
      if (text.includes("positive")) acc.Positive++;
      else if (text.includes("negative")) acc.Negative++;
      else acc.Neutral++;
      return acc;
    },
    { Positive: 0, Neutral: 0, Negative: 0 }
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">QMS Analytics Dashboard</h2>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Stat label="Total Interactions" value={total} />
        <Stat label="Follow-ups Required" value={followUps} />
        <Stat label="No Follow-up Needed" value={noFollowUps} />
      </div>

      <Section title="Interaction Type Breakdown">
        {Object.entries(typeCount).map(([k, v]) => (
          <Row key={k} label={k} value={v} />
        ))}
      </Section>

      <Section title="Sentiment Breakdown">
        {Object.entries(sentimentCount).map(([k, v]) => (
          <Row key={k} label={k} value={v} />
        ))}
      </Section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-card p-4 rounded-xl border border-border text-center">
      <div className="text-sm text-muted">{label}</div>
      <div className="text-2xl font-bold text-primary">{value}</div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-card p-4 rounded-xl border border-border mb-4">
      <h3 className="font-semibold mb-2">{title}</h3>
      {children}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between text-sm py-1">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
