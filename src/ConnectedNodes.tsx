import type { CSSProperties } from "react";

type ConnectionNode = { id: string; title: string; detail: string };
type Props = {
  title: string;
  label: string;
  nodes: ConnectionNode[];
  value: string;
  related?: string[];
  preview?: string | null;
  onSelect: (id: string) => void;
  onPreview?: (id: string | null) => void;
};

export default function ConnectedNodes({ title, label, nodes, value, related, preview, onSelect, onPreview }: Props) {
  return (
    <div className="connected-nodes" onPointerLeave={() => onPreview?.(null)}>
      <div className="connected-root">
        <span>{label}</span>
        <strong>{title}</strong>
      </div>
      <div className="connected-branches" role="group" aria-label={title} style={{ "--node-count": nodes.length } as CSSProperties}>
        {nodes.map((node) => (
          <div className="connected-branch" key={node.id} data-linked={node.id === (preview ?? value) || related?.includes(node.id) || undefined}>
            <button
              type="button"
              aria-pressed={node.id === value}
              data-previewed={node.id === preview || undefined}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") onPreview?.(node.id); }}
              onClick={() => { onPreview?.(null); onSelect(node.id); }}
            >
              <i aria-hidden="true" />
              <span><strong>{node.title}</strong><small>{node.detail}</small></span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
