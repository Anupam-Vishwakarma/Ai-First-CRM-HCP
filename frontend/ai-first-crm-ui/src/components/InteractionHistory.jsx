import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useCallback } from "react";
import { selectInteraction } from "../store/slices/interactionSlice";

export default function InteractionHistory({ history = [] }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const selectedRecord = useSelector(
    (state) => state.interaction.selectedRecord
  );

  const handleSelect = useCallback(
    (item) => {
      dispatch(selectInteraction(item));
      navigate("/edit");
    },
    [dispatch, navigate]
  );

  if (!history.length) {
    return (
      <div className="text-xs text-muted text-center py-3">
        No saved interactions yet
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {history.map((item) => {
        const isActive = selectedRecord?.id === item.id;

        return (
          <button
            key={item.id}
            onClick={() => handleSelect(item)}
            className={`
              w-full text-left
              p-3 rounded-xl border
              transition
              ${
                isActive
                  ? "bg-primary/20 border-primary"
                  : "bg-bg border-border hover:bg-white/5"
              }
            `}
          >
            <div className="text-sm font-medium truncate">
              {item.doctorName || "Unknown Doctor"}
            </div>

            <div className="mt-0.5 text-xs text-muted flex justify-between">
              <span>{item.interactionType || "—"}</span>
              <span>{item.followUpDate || "—"}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
