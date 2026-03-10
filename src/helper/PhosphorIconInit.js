'use client'
import { useEffect } from "react";
export default function PhosphorIconInit() {

  useEffect(() => {
    const head = document.getElementsByTagName("head")[0];
    if (!head) return;

    // The project uses regular, bold and fill classes.
    for (const weight of ["regular", "bold", "fill"]) {
      const id = `phosphor-${weight}-css`;
      if (document.getElementById(id)) continue;

      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.type = "text/css";
      link.href =
        "https://unpkg.com/@phosphor-icons/web@2.1.1/src/" + weight + "/style.css";
      head.appendChild(link);
    }
  }, [])

  return null
}
