import { useId, useRef, useState } from "react";

export type EvidenceDocument = {
  title: string;
  url: string;
  format: "pdf" | "image";
  verificationUrl?: string;
};

export const resumeDocument: EvidenceDocument = {
  title: "Abdul Muqeet Rehan’s résumé",
  url: "/resume/abdul-muqeet-rehan-resume.pdf",
  format: "pdf",
};

export default function DocumentPreview({ document, label }: { document: EvidenceDocument; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [opened, setOpened] = useState(false);

  return (
    <>
      <button type="button" className="evidence-button" onClick={() => {
        dialog.current?.showModal();
        setOpened(true);
      }}>{label}</button>
      <dialog ref={dialog} className="document-dialog" aria-labelledby={titleId} onClose={() => setOpened(false)}>
        <div className="document-toolbar">
          <h2 id={titleId}>{document.title}</h2>
          <form method="dialog"><button type="submit" className="icon-button" aria-label="Close preview">×</button></form>
        </div>
        {opened && (document.format === "pdf"
          ? <iframe src={document.url} title={document.title} />
          : <img src={document.url} alt={document.title} />)}
        <div className="document-links">
          <a href={document.url} target="_blank" rel="noreferrer">Open document ↗</a>
          {document.verificationUrl && <a href={document.verificationUrl} target="_blank" rel="noreferrer">Verify with issuer ↗</a>}
        </div>
      </dialog>
    </>
  );
}
