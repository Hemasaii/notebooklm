// File: frontend/pages/aitree/index.tsx
"use client";

import React, { useState, useEffect, useRef, ChangeEvent, FC } from "react";
import Tree from "react-d3-tree";
import axios from "axios";
import { motion } from "framer-motion";

// 🌳 Node Type
export interface TreeNode {
  name: string;
  attributes?: { content?: string; [key: string]: any };
  children?: TreeNode[];
  _collapsed?: boolean;
}

// 🌿 Animated link (not used directly by react-d3-tree render but kept for reference)
const renderCustomLink = ({ path }: any) => (
  <motion.path
    d={path}
    fill="none"
    stroke="#00FFAA"
    strokeWidth={2}
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 1 }}
    transition={{ duration: 1 }}
    style={{ filter: "drop-shadow(0 0 4px #00FFAA)" }}
  />
);

// 🌱 Node Renderer (circles + labels)
const renderCustomNode = ({ nodeDatum, toggleNode, onNodeClick }: any) => (
  <g
    onClick={() => {
      toggleNode();
      if (onNodeClick) onNodeClick(nodeDatum);
    }}
    style={{ cursor: "pointer" }}
  >
    <motion.circle
      r={12}
      fill="#00796B"
      stroke="#00FFAA"
      strokeWidth={3}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.4 }}
    />
    <motion.text
      fill="#FFFFFF"
      strokeWidth={0}
      x={20}
      dy={5}
      fontSize={12}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {nodeDatum.name}
    </motion.text>
  </g>
);

// 🌸 Sidebar parser for content display
function parseContent(text: string) {
  if (!text) return { summary: "No content available", details: [] as string[] };

  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const summary = lines.slice(0, 3).join(" ");
  const details = lines.slice(3);

  return { summary, details };
}

const TreePage: FC = () => {
  const [treeData, setTreeData] = useState<TreeNode | null>(null);
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [pdfProcessing, setPdfProcessing] = useState(false);
  const [zoom, setZoom] = useState(0.7);
  const [treeKey, setTreeKey] = useState(0);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });

  const treeContainerRef = useRef<HTMLDivElement | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000";

  // 🌍 Handle dynamic resizing
  useEffect(() => {
    const updateDimensions = () => {
      if (treeContainerRef.current) {
        const { width, height } = treeContainerRef.current.getBoundingClientRect();
        setTranslate({ x: Math.max(width / 4, 50), y: Math.max(height / 2, 50) });
      }
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // 🧠 Collapse all nodes
  function collapseAll(node: TreeNode): TreeNode {
    if (!node.children) return { ...node, _collapsed: true };
    return { ...node, children: node.children.map(collapseAll), _collapsed: true };
  }

  // ✉️ Send text input to backend
  const sendTextToBackend = async () => {
    if (!inputText.trim()) {
      alert("Please enter text first!");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/generate-text`, { prompt: inputText }, { timeout: 60000 });
      const tree = response?.data?.structure;
      if (tree?.name) {
        const collapsedTree = collapseAll(tree);
        setTreeData(collapsedTree);
        setTreeKey((k) => k + 1);
        setSelectedNode(null);
      } else {
        console.warn("No valid tree returned:", response?.data);
        alert("Backend returned no valid tree structure.");
      }
    } catch (error) {
      console.error("Error generating tree:", error);
      alert("Error generating roadmap. Check backend logs or network.");
    } finally {
      setLoading(false);
    }
  };

  // 📄 Handle PDF upload
  const handlePdfUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || file.type !== "application/pdf") {
      alert("Upload PDF only");
      return;
    }

    setPdfProcessing(true);
    try {
      const formData = new FormData();
      formData.append("pdf", file);

      const response = await axios.post(`${API_URL}/pdf/process-pdf`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 120000,
      });

      const tree = response?.data?.structure;
      if (tree?.name) {
        const collapsedTree = collapseAll(tree);
        setTreeData(collapsedTree);
        setTreeKey((k) => k + 1);
        setSelectedNode(null);
      } else {
        console.warn("Invalid structure from backend:", response?.data);
        alert("Invalid structure from backend");
      }
    } catch (error) {
      console.error("PDF processing error:", error);
      alert("Error processing PDF. Check backend logs.");
    } finally {
      setPdfProcessing(false);
      // reset the file input so same file can be re-uploaded if needed
      const el = document.getElementById("pdf-upload") as HTMLInputElement | null;
      if (el) el.value = "";
    }
  };

  // 🔍 Zoom controls
  const zoomIn = () => setZoom((z) => Math.min(z + 0.2, 2));
  const zoomOut = () => setZoom((z) => Math.max(z - 0.2, 0.4));

  return (
    <div className="h-screen flex flex-col bg-black text-white">
      {/* Global CSS for the react-d3-tree path class */}
      <style jsx global>{`
        .custom-tree-link path,
        .custom-tree-link {
          stroke: #00ffaa !important;
          stroke-width: 2 !important;
          fill: none !important;
        }
        /* make nodes' labels not selectable for nicer UX */
        .rd3t-label {
          user-select: none;
        }
      `}</style>

      <header className="bg-gray-900 text-teal-400 p-4 font-bold text-lg">
        🌿 NotebookLM Tree Viewer
      </header>

      <div className="flex flex-1">
        {/* Left Side: Tree */}
        <main className="flex-1 p-4">
          <div className="flex gap-3 mb-4 flex-wrap">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter text"
              className="flex-1 p-2 rounded border border-gray-600 bg-gray-800 text-white min-w-[200px]"
            />
            <button
              onClick={sendTextToBackend}
              disabled={loading}
              className="px-4 py-2 bg-teal-600 rounded text-white"
            >
              {loading ? "Generating..." : "Generate Roadmap"}
            </button>

            <input
              type="file"
              accept=".pdf"
              id="pdf-upload"
              className="hidden"
              onChange={handlePdfUpload}
            />
            <button
              onClick={() => (document.getElementById("pdf-upload") as HTMLInputElement | null)?.click()}
              className="px-4 py-2 bg-purple-600 rounded text-white"
            >
              {pdfProcessing ? "Processing PDF..." : "Upload PDF"}
            </button>

            <div className="flex gap-2 items-center">
              <button onClick={zoomOut} className="px-3 py-1 bg-gray-700 rounded">
                −
              </button>
              <span>Zoom</span>
              <button onClick={zoomIn} className="px-3 py-1 bg-gray-700 rounded">
                +
              </button>
            </div>
          </div>

          <div
            ref={treeContainerRef}
            className="border rounded-lg flex-1 overflow-auto"
            style={{ minHeight: "500px", height: "calc(100vh - 200px)" }}
          >
            {treeData ? (
              <Tree
                key={treeKey}
                data={treeData as any}
                translate={translate}
                orientation="horizontal"
                pathFunc="diagonal"
                zoom={zoom}
                collapsible
                renderCustomNodeElement={(rd3tProps) =>
                  renderCustomNode({
                    ...rd3tProps,
                    onNodeClick: (node: TreeNode) => setSelectedNode(node),
                  })
                }
                pathClassFunc={() => "custom-tree-link"}
                separation={{ siblings: 1.8, nonSiblings: 1.2 }}
                nodeSize={{ x: 300, y: 90 }}
              />
            ) : (
              <div className="text-gray-500 p-6 text-center">🌱 Enter text or upload a PDF to generate your roadmap</div>
            )}
          </div>
        </main>

        {/* Right Side: Content */}
        <aside className="w-1/3 border-l border-gray-800 bg-gray-950 p-4 overflow-auto">
          {selectedNode ? (
            <div>
              <h2 className="text-xl text-teal-400 font-semibold mb-2">{selectedNode.name}</h2>
              <p className="text-sm text-gray-300">{parseContent(selectedNode.attributes?.content || "").summary}</p>

              <hr className="my-3 border-gray-700" />

              <div className="text-gray-400 text-sm space-y-2">
                {parseContent(selectedNode.attributes?.content || "").details.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-gray-600 italic text-center mt-10">Click a node to view details here</div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default TreePage;
