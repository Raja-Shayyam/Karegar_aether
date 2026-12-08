export type ArchitectureComponent = {
  id: string;
  title: string;
  technology: string;
  detail: string;
  scope?: "Prototype scope" | "Exploration";
};

type EvidenceLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  contribution: string;
  status: "Prototype" | "In Development" | "Research";
  stack: string[];
  architecture: ArchitectureComponent[];
  source?: EvidenceLink;
  demo?: EvidenceLink;
  additional?: boolean;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "proofwork",
    title: "ProofWork",
    category: "Web3 / Blockchain / Talent Infrastructure",
    description: "A Web3 talent marketplace focused on verifiable portfolios, milestone-based collaboration, escrow workflows, and reputation.",
    contribution: "Implemented Solidity workflows for applications, escrow, milestones, funding and payments. Integrated wallet-connected contract interactions and blockchain-state synchronization.",
    status: "Prototype",
    stack: ["Full-Stack", "Blockchain", "Solidity", "Wallet integration"],
    featured: true,
    architecture: [
      { id: "interface", title: "Wallet-connected interface", technology: "Wallet integration", detail: "Connects user actions in the marketplace to contract interactions and presents the resulting blockchain state." },
      { id: "milestones", title: "Applications & milestones", technology: "Solidity", detail: "Contract workflows record applications and coordinate milestones as a collaboration progresses." },
      { id: "escrow", title: "Escrow, funding & payments", technology: "Solidity", detail: "The escrow workflow connects project funding to milestone payments." },
      { id: "state", title: "Blockchain-state synchronization", technology: "Blockchain", detail: "Keeps application state aligned with contract activity after wallet-connected actions." },
    ],
  },
  {
    slug: "splitflow",
    title: "SplitFlow",
    category: "Solana / Blockchain / Payments",
    description: "A Solana-based bill-splitting application exploring transparent expense sharing, wallet integration, Devnet payment flows, and settlement workflows.",
    contribution: "Individual implementation contributions are pending project documentation.",
    status: "In Development",
    stack: ["Solana", "Devnet", "Wallet integration"],
    architecture: [
      { id: "expenses", title: "Expense sharing", technology: "Bill splitting", detail: "Models participants and their shares for a shared expense.", scope: "Exploration" },
      { id: "wallet", title: "Wallet connection", technology: "Pollar wallet", detail: "Explores how participants connect a wallet to payment workflows.", scope: "Exploration" },
      { id: "settlement", title: "Devnet settlement", technology: "Solana", detail: "Explores how payment and settlement can be represented on Solana Devnet.", scope: "Exploration" },
    ],
  },
  {
    slug: "supplyfin",
    title: "SupplyFin",
    category: "Fintech / Blockchain / AI",
    description: "An SME invoice-financing testnet prototype exploring invoice verification, AI/OCR-assisted processing, blockchain receipts, and financing workflows.",
    contribution: "The repository documents the prototype’s frontend, contracts, and API. Individual contributions are pending project documentation.",
    status: "Prototype",
    stack: ["React", "Node.js", "Solidity", "AI / OCR", "Blockchain", "Fintech"],
    source: { label: "GitHub", href: "https://github.com/Raja-Shayyam/SupplyFin-Programmable-Invoice-Financing-for-Pakistan-s-SMEs" },
    architecture: [
      { id: "frontend", title: "Invoice interface", technology: "React", detail: "The React interface presents invoices and financing workflows. Contract writes are signed through the browser wallet." },
      { id: "api", title: "Application API & indexing", technology: "Node.js", detail: "The Express API uses Prisma and SQLite for application records, with read-only indexing of contract activity." },
      { id: "contracts", title: "Invoice & financing contracts", technology: "Solidity", detail: "The repository documents invoice, credit, and lending contracts for the testnet prototype." },
      { id: "document-ai", title: "Document intelligence", technology: "Applied AI", detail: "AI/OCR-assisted invoice processing is an exploration track for the prototype.", scope: "Exploration" },
    ],
  },
  {
    slug: "sunuproof",
    title: "SunuProof",
    category: "Commerce / Verification",
    description: "A commerce and order-management platform for independent sellers, with Bitcoin Lightning settlement exploration.",
    contribution: "Individual implementation contributions are pending project documentation.",
    status: "Research",
    stack: ["Commerce", "Bitcoin Lightning", "Full-Stack"],
    architecture: [
      { id: "commerce", title: "Seller and order workflows", technology: "Commerce", detail: "Explores product and order management for independent sellers.", scope: "Exploration" },
      { id: "settlement", title: "Settlement exploration", technology: "Bitcoin Lightning", detail: "Explores Lightning settlement as part of the seller payment workflow.", scope: "Exploration" },
    ],
  },
  {
    slug: "nft-marketplace",
    title: "NFT Marketplace",
    category: "Solidity / Web3",
    description: "A practical Web3 application implementing NFT workflows, smart-contract interaction, wallet connectivity, and blockchain-backed interface features.",
    contribution: "Built NFT workflows, wallet connectivity, contract interaction, and supporting frontend features during blockchain development practice.",
    status: "Prototype",
    stack: ["React", "Solidity", "Smart Contracts", "Wallet integration"],
    source: { label: "GitHub", href: "https://github.com/Raja-Shayyam/defilabs-nftMarketplace" },
    demo: { label: "Demo", href: "https://defilabs-nft-marketplace.vercel.app" },
    architecture: [
      { id: "frontend", title: "Marketplace interface", technology: "React", detail: "The frontend connects wallet-backed NFT interactions to the marketplace experience." },
      { id: "contracts", title: "NFT and marketplace contracts", technology: "Solidity", detail: "The repository includes separate ERC-721 NFT and marketplace contracts." },
    ],
    additional: true,
  },
  {
    slug: "voting-dapp",
    title: "Voting DApp",
    category: "Solidity / DApp",
    description: "A decentralized voting application developed to practice Solidity contracts and Web3-connected voting workflows.",
    contribution: "Developed smart-contract voting workflows and connected Web3 application interactions.",
    status: "Prototype",
    stack: ["Solidity", "Web3", "DApp"],
    source: { label: "Voting contract source", href: "https://github.com/Raja-Shayyam/solidity-CodeAlpha/blob/master/contracts/votings.sol" },
    architecture: [
      { id: "contract", title: "Voting contract", technology: "Solidity", detail: "The published Solidity file records voting logic in a contract." },
      { id: "interface", title: "Voting workflow", technology: "Web3", detail: "The portfolio documents practice connecting the voting contract to application interactions.", scope: "Prototype scope" },
    ],
    additional: true,
  },
  {
    slug: "minting-dapp",
    title: "NFT / Token Minting DApp",
    category: "Smart Contracts / Wallet integration",
    description: "A minting application exploring contract deployment, wallet transactions, token workflows, and frontend smart-contract interaction.",
    contribution: "Worked with contract deployment, wallet transactions, minting workflows, and frontend contract interaction.",
    status: "Prototype",
    stack: ["Smart Contracts", "Solidity", "Wallet integration", "Minting"],
    architecture: [
      { id: "contract", title: "Minting contract", technology: "Solidity", detail: "The practice scope includes contract deployment and token minting workflows.", scope: "Prototype scope" },
      { id: "wallet", title: "Wallet transaction flow", technology: "Wallet integration", detail: "The frontend practice connects wallet transactions to contract interactions.", scope: "Prototype scope" },
    ],
    additional: true,
  },
];

export const primaryProjects = projects.filter((project) => !project.additional);

export function projectPath(project: Project, component?: ArchitectureComponent) {
  const path = "/work/" + project.slug;
  return component ? path + "?component=" + encodeURIComponent(component.id) + "#case-architecture" : path;
}

export function technologyForTag(project: Project, tag: string) {
  const related = tag === "AI / OCR" ? "Applied AI" : tag === "Devnet" ? "Solana" : tag;
  return project.architecture.some((component) => component.technology === related) ? related : undefined;
}
