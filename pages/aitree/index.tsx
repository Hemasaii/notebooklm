"use client";

import React, { useState, useCallback } from "react";
import Tree from "react-d3-tree";
import { Provider, useDispatch, useSelector } from "react-redux";
import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

// ================= Redux Slice =================
interface RoadmapState {
  roadmapData: any;
}

const roadmapSlice = createSlice({
  name: "roadmap",
  initialState: { roadmapData: null } as RoadmapState,
  reducers: {
    setRoadmapData: (state: RoadmapState, action: PayloadAction<any>) => {
      state.roadmapData = action.payload;
    },
  },
});

const { setRoadmapData } = roadmapSlice.actions;
const selectRoadmapData = (state: { roadmap: RoadmapState }) =>
  state.roadmap.roadmapData;

const store = configureStore({
  reducer: { roadmap: roadmapSlice.reducer },
});

// ================== Main App ==================
function App() {
  const roadmapData = useSelector(selectRoadmapData);
  const dispatch = useDispatch();

  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState<any>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [pdfProcessing, setPdfProcessing] = useState(false);
  const [treeKey, setTreeKey] = useState(0);
  const [initialZoom, setInitialZoom] = useState(0.8);

  const treeContainerRef = useCallback((node: any) => {
    if (node !== null) {
      const { width, height } = node.getBoundingClientRect();
      setDimensions({ width, height });
      setTranslate({ x: width / 2, y: height / 2 });
    }
  }, []);

  // -------- send text to backend ----------
  const sendTextToBackend = async () => {
    if (!inputText.trim()) return alert("Please enter text first");
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/generate-text", {
        prompt: inputText,
      });
      if (response.data?.structure) {
        dispatch(setRoadmapData(response.data.structure));
        setTreeKey((k) => k + 1);
      }
    } catch (err) {
      console.error(err);
      alert("Error generating roadmap");
    } finally {
      setLoading(false);
    }
  };

  // -------- handle PDF upload ----------
  const handlePdfUpload = async (event: any) => {
    const file = event.target.files[0];
    if (!file) return;
    if (file.type !== "application/pdf") return alert("Upload PDF only");

    setPdfProcessing(true);
    try {
      const formData = new FormData();
      formData.append("pdf", file);
      const response = await axios.post(
        "http://localhost:5000/process-pdf",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      if (response.data?.structure) {
        dispatch(setRoadmapData(response.data.structure));
        setTreeKey((k) => k + 1);
      }
    } catch (err) {
      console.error(err);
      alert("Error processing PDF");
    } finally {
      setPdfProcessing(false);
    }
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      {/* header */}
      <header style={{ background: "black", color: "red", padding: "1rem" }}>
        <span>Generate Roadmap</span>
      </header>

      {/* input + tree */}
      <div style={{ flex: 1, display: "flex" }}>
        <div style={{ flex: 3, padding: "1rem" }}>
          <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter text"
            />
            <button onClick={sendTextToBackend} disabled={loading}>
              {loading ? "Generating..." : "Generate Roadmap"}
            </button>
            <input
              type="file"
              accept=".pdf"
              id="pdf-upload"
              style={{ display: "none" }}
              onChange={handlePdfUpload}
            />
            <button
              onClick={() => document.getElementById("pdf-upload")?.click()}
            >
              {pdfProcessing ? "Processing PDF..." : "Upload PDF"}
            </button>
          </div>

          <div
            ref={treeContainerRef}
            style={{ flex: 1, minHeight: "400px", border: "1px solid gray" }}
          >
            {roadmapData ? (
             <Tree
              key={treeKey}
              data={roadmapData}
              dimensions={dimensions}
              translate={translate}
              orientation="vertical"
              zoomable
              collapsible
              zoom={initialZoom}   // ✅ works with typings
              />

            ) : (
              <div>Enter text or upload PDF to generate roadmap</div>
            )}
          </div>
        </div>

        {/* sidebar */}
        <aside
          style={{ flex: 1, borderLeft: "1px solid gray", padding: "1rem" }}
        >
          {selectedNode ? (
            <div>{selectedNode.name}</div>
          ) : (
            <p>Select a node to see details</p>
          )}
        </aside>
      </div>

      {/* Global CSS */}
      <style jsx global>{`
        body {
          margin: 0;
          background: #1a1a1a;
          color: #e0e0e0;
          font-family: sans-serif;
        }
      `}</style>
    </div>
  );
}

// ============== Wrap with Redux ==================
export default function IndexPage() {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
}
