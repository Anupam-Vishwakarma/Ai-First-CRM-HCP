import InteractionForm from "../components/InteractionForm";

export default function LogInteraction({ onSubmit, disabled }) {
  return (
    <InteractionForm
      onSubmit={onSubmit}
      disabled={disabled}
    />
  );
}
