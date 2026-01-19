import { motion } from "framer-motion";
import { useState, useRef } from "react";

export default function InteractionForm({ onSubmit, disabled = false }) {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  /* ---------- AUTO GROW ---------- */
  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  };

  /* ---------- SUBMIT ---------- */
  const handleSubmit = (e) => {
    e?.preventDefault?.();

    if (!text.trim() || disabled) return;

    onSubmit(text.trim());
    setText("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="
        h-full
        bg-card border border-border
        rounded-2xl
        p-6
        shadow-xl
        flex flex-col
      "
    >
      {/* TITLE */}
      <h2 className="text-xl font-semibold text-primary mb-4">
        Log Doctor Interaction
      </h2>

      {/* TEXTAREA */}
      <div className="relative flex-1">
        <textarea
          ref={textareaRef}
          value={text}
          disabled={disabled}
          onChange={handleChange}
          placeholder=" "
          className="
            w-full
            min-h-[140px]
            max-h-[320px]
            resize-none
            bg-bg
            border border-border
            rounded-xl
            p-4
            text-sm
            leading-relaxed
            focus:outline-none
            focus:ring-2
            focus:ring-primary
            transition
            disabled:opacity-60
            disabled:cursor-not-allowed
          "
          onKeyDown={(e) => {
            if (e.ctrlKey && e.key === "Enter") {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />

        {/* FLOATING LABEL */}
        <label
          className={`
            absolute left-4
            ${text ? "top-2 text-xs text-primary" : "top-4 text-sm text-muted"}
            transition-all
            pointer-events-none
          `}
        >
          Speak or type your meeting notes…
        </label>
      </div>

      {/* SUBMIT BUTTON */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        disabled={disabled || !text.trim()}
        onClick={handleSubmit}
        className="
          mt-6
          w-full
          py-3
          rounded-xl
          font-medium
          bg-primary
          text-bg
          hover:opacity-90
          disabled:opacity-40
          disabled:cursor-not-allowed
          transition
        "
      >
        {disabled ? "Analyzing…" : "Submit"}
      </motion.button>

      {/* HINT */}
      <p className="mt-2 text-xs text-muted text-center">
        Press <span className="text-primary font-medium">Ctrl + Enter</span> to submit
      </p>
    </motion.div>
  );
}
