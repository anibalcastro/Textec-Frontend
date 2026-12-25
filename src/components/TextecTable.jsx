import React, { useLayoutEffect, useRef } from "react";

export default function TextecTable({ children, cards = false, ...props }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const table = ref.current;
    if (!cards) return;
    const sync = () => {
      const head = table.tHead?.rows[0];
      if (!head) return;
      const headings = Array.from(head.cells, cell => cell.textContent.trim());
      for (const body of table.tBodies) {
        for (const row of body.rows) {
          const simple = row.cells.length === headings.length && headings.length > 1;
          for (const cell of row.cells) {
            const title = simple ? headings[cell.cellIndex] : "";
            if (title) { if (cell.dataset.ttLabel !== title) cell.dataset.ttLabel = title; }
            else delete cell.dataset.ttLabel;
          }
        }
      }
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(table,{ childList:true, subtree:true, characterData:true });
    return () => observer.disconnect();
  },[cards]);
  return <div className={cards ? "tt-table tt-stack" : "tt-table"} role="region" tabIndex={0} aria-label="Tabla de datos">
    <table {...props} ref={ref}>{children}</table>
  </div>;
}
