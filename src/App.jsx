import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "./App.css";
pdfjs.GlobalWorkerOptions.workerSrc =
  `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;


function App() {
  const [highlight, setHighlight] = useState(false);

  const triggerHighlight = () => {
    setHighlight((prev) => !prev);
  };

  const PDF_FILE = "/Maersk_Q2_2025.pdf";

  return (
    <div className="container">

      {/* LEFT SIDE — PDF VIEWER */}
      <div className="pdf-container">
        <div className="pdf-page-wrapper">
          <Document file={PDF_FILE}>
            <Page
              pageNumber={15}
              width={900}
              renderTextLayer={true}
              customTextRenderer={({ str }) => {
                const target = "assets, etc";

                if (highlight && str.toLowerCase().includes(target.toLowerCase())) {
                  return `<span class="pdf-highlight">${str}</span>`;
                }
                return str;
              }}
            />
          </Document>
        </div>
      </div>

      {/* RIGHT SIDE — TEXT PANEL */}
      <div className="text-container">

        <h2>Analysis</h2>
        <p>
          No extraordinary or one-off items affecting EBITDA were reported in Maersk’s Q2 2025 results.
          The report explicitly notes that EBITDA improvements stemmed from operational performance—
          including volume growth, cost control, and margin improvement across Ocean, Logistics & Services,
          and Terminals segments <span className="ref-click" onClick={triggerHighlight}>[1][2]</span>.
          Gains or losses from asset sales, shown separately under EBIT, are not included in EBITDA.
          The gain on sale of non-current assets was USD 25 m in Q2 2025, significantly lower than USD 208 m in
          Q2 2024, but these affect EBIT, not EBITDA <span className="ref-click" onClick={triggerHighlight}>[3]</span>.
        </p>

        <h2>Findings</h2>

        <p>
          <span className="page-link">Page 3</span> — Highlights Q2 2025 <br />
          EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed to operational improvements;
          no extraordinary or one-off items. <span className="ref-click" onClick={triggerHighlight}>[1]</span>
        </p>

        <p>
          <span className="page-link">Page 5</span> — Review Q2 2025 <br />
          EBITDA rise driven by higher revenue and cost control; no extraordinary gains or losses included.
          <span className="ref-click" onClick={triggerHighlight}>[2]</span>
        </p>

        <p>
          <span className="page-link">Page 15</span> — Condensed Income Statement <br />
          Gain on sale of non-current assets USD 25 m reported separately below EBITDA; therefore not part of EBITDA.
          <span className="ref-click" onClick={triggerHighlight}>[3]</span>
        </p>

        <h2>Supporting Evidence</h2>

        <p className="support">
          <span className="ref-orange">[1]</span> A.P. Moller – Maersk Q2 2025 Interim Report →
          <span className="page-link"> Page 3</span><br />
          “Maersk’s results continued to improve year-on-year… EBITDA of USD 2.3 bn (USD 2.1 bn)… driven by volume
          and other revenue growth in Ocean, margin improvements in Logistics & Services, and strong top-line growth
          in Terminals.”
        </p>

        <p className="support">
          <span className="ref-orange">[2]</span> A.P. Moller – Maersk Q2 2025 Interim Report →
          <span className="page-link"> Page 5</span><br />
          “EBITDA increased to USD 2.3 bn… driven by higher revenue and cost management… Ocean’s EBITDA slightly
          increased by USD 36 m… Logistics & Services contributed significantly with USD 71 m increase…
          Terminals’ EBITDA increased by USD 50 m.”
        </p>

        <p className="support">
          <span className="ref-orange">[3]</span> A.P. Moller – Maersk Q2 2025 Interim Report →
          <span className="page-link"> Page 15</span><br />
          “Gain on sale of non-current assets, etc., net 25 (208)… Profit before depreciation, amortisation
          and impairment losses (EBITDA) 2,298.”
        </p>

      </div>
    </div>
  );
}

export default App;
