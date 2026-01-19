import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import {
  updateAIField,
  confirmRecord,
} from "../store/slices/aiSlice";

export default function AIResponsePanel({
  aiStatus,
  aiData,
  recordStatus,   // draft | confirmed | saved
  onSave,
}) {
  const dispatch = useDispatch();

  /* ---------------- STATES ---------------- */

  if (aiStatus === "idle") {
    return (
      <div className="h-full flex items-center justify-center text-muted text-sm">
        Enter interaction notes and submit to extract CRM fields.
      </div>
    );
  }

  if (aiStatus === "loading") {
    return (
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
        className="text-primary text-sm"
      >
        🤖 AI Agent is processing the interaction…
      </motion.div>
    );
  }

  if (!aiData) return null;

  /* ---------------- HELPERS ---------------- */

  const updateField = (field, value) => {
    if (recordStatus === "saved") return;
    dispatch(updateAIField({ field, value }));
  };

  const statusColor = {
    draft: "bg-yellow-500/20 text-yellow-300",
    confirmed: "bg-blue-500/20 text-blue-300",
    saved: "bg-green-500/20 text-green-300",
  };

  const statusLabel = {
    draft: "Draft (AI Generated)",
    confirmed: "Confirmed by User",
    saved: "Saved to CRM",
  };

  const editable = recordStatus !== "saved";

  /* ---------------- UI ---------------- */

  return (
    <div className="space-y-4 text-sm">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h3 className="text-primary font-semibold">
          AI-Extracted CRM Fields
        </h3>

        <span
          className={`
            px-3 py-1 rounded-full text-xs font-medium
            ${statusColor[recordStatus]}
          `}
        >
          {statusLabel[recordStatus]}
        </span>
      </div>

      {/* FIELDS */}
      <Field
        label="Doctor Name"
        value={aiData.doctorName}
        editable={editable}
        onChange={(v) => updateField("doctorName", v)}
      />

      <Field
        label="Specialization"
        value={aiData.specialization}
        editable={editable}
        onChange={(v) => updateField("specialization", v)}
      />

      <Field
        label="Interaction Type"
        value={aiData.interactionType}
        editable={editable}
        onChange={(v) => updateField("interactionType", v)}
      />

      <Field
        label="Products Discussed"
        value={aiData.products.join(", ")}
        editable={editable}
        onChange={(v) =>
          updateField(
            "products",
            v.split(",").map((p) => p.trim()).filter(Boolean)
          )
        }
      />

      <Field
        label="Follow-up Required"
        value={aiData.followUpRequired ? "Yes" : "No"}
        editable={editable}
        onChange={(v) =>
          updateField("followUpRequired", v.toLowerCase() === "yes")
        }
      />

      <Field
        label="Follow-up Date"
        value={aiData.followUpDate}
        editable={editable}
        onChange={(v) => updateField("followUpDate", v)}
      />

      <Field
        label="AI Summary / Notes"
        value={aiData.notes}
        multiline
        editable={editable}
        onChange={(v) => updateField("notes", v)}
      />

      {/* ACTION BAR */}
      <div className="pt-4 flex justify-end gap-3 border-t border-border">

        {recordStatus === "draft" && (
          <button
            onClick={() => dispatch(confirmRecord())}
            className="px-4 py-2 bg-primary text-bg rounded-lg text-sm"
          >
            Confirm Record
          </button>
        )}

        {recordStatus === "confirmed" && (
          <button
            onClick={() => onSave(aiData)}
            className="px-4 py-2 bg-secondary text-bg rounded-lg text-sm"
          >
            Save to CRM
          </button>
        )}

        {recordStatus === "saved" && (
          <span className="text-green-400 text-xs self-center">
            ✔ Interaction saved successfully
          </span>
        )}
      </div>
    </div>
  );
}

/* ---------------- FIELD COMPONENT ---------------- */

function Field({ label, value, editable, onChange, multiline }) {
  return (
    <div>
      <label className="block text-xs text-muted mb-1">
        {label}
      </label>

      {editable ? (
        multiline ? (
          <textarea
            className="w-full bg-bg border border-border rounded p-2 text-sm"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : (
          <input
            className="w-full bg-bg border border-border rounded p-2 text-sm"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
          />
        )
      ) : (
        <div className="p-2 bg-bg rounded border border-border">
          {value || <span className="text-muted">—</span>}
        </div>
      )}
    </div>
  );
}
