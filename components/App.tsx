"use client";

import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import Whiteboard from "./Whiteboard";

function parseHash(): string | null {
  const m = window.location.hash.match(/^#\/b\/([^/]+)/);
  return m ? m[1] : null;
}

export default function App() {
  const [boardId, setBoardId] = useState<string | null>(() => parseHash());

  useEffect(() => {
    const onHash = () => setBoardId(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  if (boardId) {
    return <Whiteboard key={boardId} boardId={boardId} />;
  }
  return <Dashboard />;
}
