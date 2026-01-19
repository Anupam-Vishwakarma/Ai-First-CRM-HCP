import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import AIResponsePanel from "./components/AIResponsePanel";
import InteractionHistory from "./components/InteractionHistory";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import LogInteraction from "./pages/LogInteraction";
import EditInteraction from "./pages/EditInteraction";
import QMS from "./pages/QMS"; 

import { saveInteraction, fetchInteractions } from "./api/interactions";
import { runAIInteraction } from "./api/ai";

import { setHistory } from "./store/slices/interactionSlice";

import {
  aiStart,
  aiSuccess,
  aiFailure,
  confirmRecord,
  saveRecord as saveAIRecord,
} from "./store/slices/aiSlice";

import {
  addInteraction,
  selectInteraction,
} from "./store/slices/interactionSlice";

export default function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const { history, selectedRecord } = useSelector(
    (state) => state.interaction
  );

  const {
    status: aiStatus,
    data: aiData,
    recordStatus,
  } = useSelector((state) => state.ai);

  const [leftWidth, setLeftWidth] = useState(80);
  const rightWidth = 100 - leftWidth;

  useEffect(() => {
  if (!user) return;

  fetchInteractions()
    .then((data) => {
      dispatch(setHistory(data));
    })
    .catch((err) => {
      console.error("Failed to load history:", err.message);
    });
}, [user, dispatch]);

  /* ---------- AI SUBMIT ---------- */
  const handleInteractionSubmit = async (text) => {
    try {
      dispatch(aiStart());

      const result = await runAIInteraction({
        userId: user.id,
        inputText: text,
      });

      console.log("🔵 [App.jsx] AI RESULT:", result);

      const uiData = {
        doctorName: result.doctor_name || "Unknown Doctor",
        specialization: result.specialization || "",
        interactionType: result.interaction_type || "In-Person Visit",
        products: result.medicines || [],
        followUpRequired: !!result.follow_up_date,
        followUpDate: result.follow_up_date || null,
        notes: result.summary || "",
      };

      dispatch(aiSuccess(uiData));
    } catch (err) {
      dispatch(aiFailure(err.message));
      alert(err.message);
    }
  };

  /* ---------- SAVE ---------- */
  const handleSaveRecord = async (data) => {
    try {
      const payload = {
        doctor_name: data.doctorName,
        specialization: data.specialization,
        interaction_type: data.interactionType,
        products: data.products,
        follow_up_required: data.followUpRequired,
        follow_up_date: data.followUpDate || null,
        notes: data.notes,
      };

      const response = await saveInteraction(payload);

      const record = {
        id: response.id.toString(),
        doctorName: data.doctorName,
        interactionType: data.interactionType,
        followUpDate: data.followUpDate,
        data,
      };

      dispatch(addInteraction(record));
      dispatch(selectInteraction(record));
      dispatch(saveAIRecord());
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        <Route path="/signup" element={user ? <Navigate to="/" /> : <Signup />} />

        <Route
          path="/*"
          element={
            !user ? (
              <Navigate to="/login" />
            ) : (
              <div className="pt-28 px-6 h-screen">
                <div className="flex h-[calc(100vh-140px)] gap-2">

                  {/* HISTORY */}
                  <div className="w-64 h-full bg-card border border-border rounded-2xl p-4 overflow-y-auto">
                    <h3 className="text-sm font-semibold text-muted mb-3">
                      Interaction History
                    </h3>

                    <InteractionHistory
                      history={history}
                      activeRecordId={selectedRecord?.id}
                      onSelect={(record) => {
                        dispatch(selectInteraction(record));
                        navigate("/edit");
                      }}
                    />
                  </div>

                  {/* MAIN */}
                  <motion.div style={{ width: `${leftWidth}%` }} layout>
                    <Routes>
                      <Route
                        path="/"
                        element={
                          <LogInteraction
                            onSubmit={handleInteractionSubmit}
                            disabled={aiStatus === "loading"}
                          />
                        }
                      />

                      <Route
                        path="/edit"
                        element={
                          <EditInteraction
                            record={selectedRecord}
                            onSave={handleSaveRecord}
                          />
                        }
                      />

                      {/* 👇 NEW QMS ROUTE */}
                      <Route path="/qms" element={<QMS />} />
                    </Routes>
                  </motion.div>

                  {/* AI PANEL */}
                  <motion.div
                    className="h-full bg-card border border-border rounded-2xl p-6 shadow-xl flex flex-col"
                    style={{ width: `${rightWidth}%` }}
                    layout
                  >
                    <h2 className="text-xl font-semibold text-secondary mb-4">
                      AI Assistant
                    </h2>

                    <div className="flex-1 bg-bg border border-border rounded-xl p-4 overflow-auto">
                      <AIResponsePanel
                        aiStatus={aiStatus}
                        aiData={aiData}
                        recordStatus={recordStatus}
                        onConfirm={() => dispatch(confirmRecord())}
                        onSave={handleSaveRecord}
                      />
                    </div>
                  </motion.div>

                </div>
              </div>
            )
          }
        />
      </Routes>
    </>
  );
}
