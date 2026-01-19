import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  updateSelectedInteraction,
  //updateInteractionInHistory,
} from "../store/slices/interactionSlice";

export default function EditInteraction() {
  const dispatch = useDispatch();

  const selectedRecord = useSelector(
    (state) => state.interaction.selectedRecord
  );

  const [localData, setLocalData] = useState(null);
  const [saving, setSaving] = useState(false);

  /* ---------------- SYNC REDUX → LOCAL ---------------- */
  useEffect(() => {
    if (selectedRecord?.data) {
      setLocalData(JSON.parse(JSON.stringify(selectedRecord.data)));
    }
  }, [selectedRecord]);

  /* ---------------- SAFETY ---------------- */
  if (!selectedRecord || !localData) {
    return (
      <div className="h-full bg-card border border-border rounded-2xl p-6 flex items-center justify-center text-muted">
        No interaction selected. Please choose one from history.
      </div>
    );
  }

  /* ---------------- HELPERS ---------------- */
  const updateField = (field, value) => {
    setLocalData((prev) => ({ ...prev, [field]: value }));
  };

  /* ---------------- SAVE (REDUX ONLY) ---------------- */
  const handleSave = async () => {
    try {
      setSaving(true);

      const updatedRecord = {
        ...selectedRecord,
        data: localData,
      };

      // update selected record
      dispatch(updateSelectedInteraction(updatedRecord));

      // update same record inside history list
      //dispatch(updateInteractionInHistory(updatedRecord));

    } finally {
      setSaving(false);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full bg-card border border-border rounded-2xl p-6 shadow-xl overflow-auto"
    >
      <h2 className="text-xl font-semibold text-primary mb-4">
        Edit Interaction (Manual Override)
      </h2>

      <Field
        label="Doctor Name"
        value={localData.doctorName}
        onChange={(v) => updateField("doctorName", v)}
      />

      <Field
        label="Specialization"
        value={localData.specialization}
        onChange={(v) => updateField("specialization", v)}
      />

      <Field
        label="Interaction Type"
        value={localData.interactionType}
        onChange={(v) => updateField("interactionType", v)}
      />

      <Field
        label="Products Discussed"
        value={localData.products.join(", ")}
        onChange={(v) =>
          updateField(
            "products",
            v.split(",").map((p) => p.trim()).filter(Boolean)
          )
        }
      />

      <Field
        label="Follow-up Required"
        value={localData.followUpRequired ? "Yes" : "No"}
        onChange={(v) =>
          updateField("followUpRequired", v.toLowerCase() === "yes")
        }
      />

      <Field
        label="Follow-up Date"
        value={localData.followUpDate}
        onChange={(v) => updateField("followUpDate", v)}
      />

      <Field
        label="Notes"
        value={localData.notes}
        multiline
        onChange={(v) => updateField("notes", v)}
      />

      <div className="mt-6 flex justify-end">
        <button
          disabled={saving}
          onClick={handleSave}
          className="px-5 py-2 rounded-lg bg-primary text-bg hover:opacity-90 transition disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </motion.div>
  );
}

/* ---------------- FIELD COMPONENT ---------------- */
function Field({ label, value, onChange, multiline }) {
  return (
    <div className="mb-4">
      <label className="block text-xs text-muted mb-1">
        {label}
      </label>

      {multiline ? (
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
      )}
    </div>
  );
}
