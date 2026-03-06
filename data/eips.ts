export type EipCategory = "Core" | "ERC" | "Meta" | "Interface" | "Networking";
export type EipStatus = "Final" | "Draft" | "Stagnant";
export type EipEra =
  | "Frontier"
  | "Homestead"
  | "Metropolis"
  | "Istanbul"
  | "Berlin/London"
  | "The Merge"
  | "Shanghai/Cancun"
  | "Pectra";

export interface EipEntry {
  id: number;
  title: string;
  authors: string;
  year: number;
  category: EipCategory;
  status: EipStatus;
  officialStatus: string;
  hardFork: string | null;
  era: EipEra;
  impactScore: number;
  description: string;
  examplesInUse: string[];
  whyItMatters: string;
}

export const eraOrder: EipEra[] = [
  "Frontier",
  "Homestead",
  "Metropolis",
  "Istanbul",
  "Berlin/London",
  "The Merge",
  "Shanghai/Cancun",
  "Pectra",
];

export const eipDataset: EipEntry[] = [
  {
    id: 1,
    title: "EIP Purpose and Guidelines",
    authors: "Martin Becze, Hudson Jameson, et al.",
    year: 2015,
    category: "Meta",
    status: "Final",
    officialStatus: "Living",
    hardFork: null,
    era: "Frontier",
    impactScore: 10,
    description:
      "EIP-1 defines what an Ethereum Improvement Proposal is, how it moves through review, and how the ecosystem documents changes. It is the constitutional playbook for Ethereum's protocol, wallet, and standards process.",
    examplesInUse: [
      "Every modern EIP and ERC still follows the EIP-1 lifecycle",
      "Editors and core developers use it to classify proposals and statuses",
    ],
    whyItMatters:
      "Without EIP-1, Ethereum would have no shared process for coordinating protocol upgrades and ecosystem standards at internet scale.",
  },
  {
    id: 8,
    title: "devp2p Forward Compatibility Requirements for Homestead",
    authors: "Felix Lange",
    year: 2015,
    category: "Networking",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Homestead",
    era: "Frontier",
    impactScore: 8,
    description:
      "EIP-8 made Ethereum's peer-to-peer handshakes tolerant of future extensions instead of failing on small format changes. That early flexibility let clients evolve the network protocol without repeatedly fragmenting compatibility.",
    examplesInUse: [
      "Geth, Nethermind, and Erigon still benefit from flexible devp2p negotiation",
      "Forward-compatible peer discovery remained possible as the network matured",
    ],
    whyItMatters:
      "It solved a foundational networking problem early, making protocol iteration safer for every client implementation that came after.",
  },
  {
    id: 2,
    title: "Homestead Hard-fork Changes",
    authors: "Vitalik Buterin",
    year: 2015,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Homestead",
    era: "Frontier",
    impactScore: 10,
    description:
      "EIP-2 bundled the first major post-launch consensus fixes into Ethereum's Homestead upgrade. It tightened transaction signatures, adjusted difficulty logic, and established rules that still shape transaction validity today.",
    examplesInUse: [
      "Low-s signature enforcement is now universal across wallets and clients",
      "Homestead semantics remain part of every Ethereum execution client",
    ],
    whyItMatters:
      "This was the first proof that Ethereum could coordinate a live protocol upgrade and harden the chain without losing continuity.",
  },
  {
    id: 7,
    title: "DELEGATECALL",
    authors: "Vitalik Buterin",
    year: 2015,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Homestead",
    era: "Frontier",
    impactScore: 9,
    description:
      "EIP-7 introduced DELEGATECALL, which lets one contract execute another contract's code while keeping the caller's storage and identity. That single opcode became the basis of proxy patterns, modular contract systems, and upgradeable smart accounts.",
    examplesInUse: [
      "OpenZeppelin proxy contracts",
      "Safe modules and many upgradeable DeFi protocols",
    ],
    whyItMatters:
      "A huge share of modern contract architecture depends on DELEGATECALL, especially upgradeability and reusable logic.",
  },
  {
    id: 20,
    title: "Token Standard",
    authors: "Fabian Vogelsteller, Vitalik Buterin",
    year: 2015,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Frontier",
    impactScore: 10,
    description:
      "ERC-20 standardized fungible tokens so wallets, exchanges, and smart contracts could all interact with them the same way. It turned Ethereum into the default issuance layer for stablecoins, governance tokens, wrapped assets, and countless app economies.",
    examplesInUse: ["USDC", "WETH", "DAI", "UNI", "AAVE"],
    whyItMatters:
      "ERC-20 is the financial plumbing of Ethereum and the reason token interoperability became a solved problem across the ecosystem.",
  },
  {
    id: 779,
    title: "Hardfork Meta: DAO Fork",
    authors: "Casey Detrio",
    year: 2017,
    category: "Meta",
    status: "Final",
    officialStatus: "Final",
    hardFork: "DAO Fork",
    era: "Homestead",
    impactScore: 9,
    description:
      "EIP-779 records the extraordinary hard fork that reversed The DAO exploit and ultimately split Ethereum from Ethereum Classic. It is both a protocol document and a reminder that governance decisions can permanently shape a chain's identity.",
    examplesInUse: [
      "Historical reference for Ethereum versus Ethereum Classic chain history",
      "Frequently cited in governance and neutrality debates",
    ],
    whyItMatters:
      "No other EIP better captures the social layer of Ethereum - how community consensus can be as decisive as code.",
  },
  {
    id: 150,
    title: "Gas cost changes for IO-heavy operations",
    authors: "Vitalik Buterin",
    year: 2016,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Tangerine Whistle",
    era: "Homestead",
    impactScore: 9,
    description:
      "EIP-150 repriced underpriced opcodes after denial-of-service attacks exposed weaknesses in Ethereum's gas model. It also introduced the 63/64 gas forwarding rule that still affects how contract calls behave today.",
    examplesInUse: [
      "Modern gas estimators account for EIP-150 call semantics",
      "Every client enforces the 63/64 gas forwarding rule",
    ],
    whyItMatters:
      "It was a security-driven rebalancing of the EVM that protected the chain and permanently changed smart contract execution assumptions.",
  },
  {
    id: 155,
    title: "Simple replay attack protection",
    authors: "Vitalik Buterin",
    year: 2016,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Spurious Dragon",
    era: "Homestead",
    impactScore: 10,
    description:
      "EIP-155 added chain IDs to transaction signatures so a transaction valid on one network cannot be replayed on another. That made multi-chain Ethereum safe enough for mainnet, testnets, rollups, and sidechains to coexist cleanly.",
    examplesInUse: [
      "MetaMask signs with chainId on every transaction",
      "Hardware wallets protect users from cross-chain replay mistakes",
    ],
    whyItMatters:
      "Chain IDs are now so basic to Ethereum UX that it is easy to forget they solved a critical safety problem after the DAO era.",
  },
  {
    id: 137,
    title: "Ethereum Domain Name Service - Specification",
    authors: "Nick Johnson",
    year: 2016,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Homestead",
    impactScore: 9,
    description:
      "ERC-137 defines ENS, Ethereum's naming system for replacing long hex addresses with readable names. It gave Ethereum a native identity layer for wallets, websites, and on-chain resources.",
    examplesInUse: [".eth names", "Wallet address resolution", "ENS text records and avatars"],
    whyItMatters:
      "ENS is one of Ethereum's most visible user-facing standards because it makes cryptographic identities usable by normal people.",
  },
  {
    id: 191,
    title: "Signed Data Standard",
    authors: "Martin Holst Swende, Nick Johnson",
    year: 2016,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Homestead",
    impactScore: 8,
    description:
      "ERC-191 standardized the message-prefixing scheme used when Ethereum accounts sign arbitrary off-chain data. It helped prevent signed data from being misinterpreted as a raw transaction.",
    examplesInUse: ["personal_sign", "Off-chain approvals", "Wallet auth messages"],
    whyItMatters:
      "It made everyday wallet signatures safer and created a common baseline that later signature standards could build on.",
  },
  {
    id: 140,
    title: "REVERT instruction",
    authors: "Alex Beregszaszi, Nikolai Mushegian",
    year: 2017,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Byzantium",
    era: "Metropolis",
    impactScore: 9,
    description:
      "EIP-140 added the REVERT opcode so contracts can fail cleanly, undo state changes, and return error data without consuming all remaining gas. That made Solidity's require/revert error handling practical and predictable.",
    examplesInUse: [
      "require() and revert() in Solidity",
      "Custom errors returned by production DeFi contracts",
    ],
    whyItMatters:
      "Modern smart contract UX would be much harsher without REVERT, because developers and users rely on structured failure behavior.",
  },
  {
    id: 197,
    title: "Precompiled contracts for optimal ate pairing check on the elliptic curve alt_bn128",
    authors: "Vitalik Buterin, Christian Reitwiessner",
    year: 2017,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Byzantium",
    era: "Metropolis",
    impactScore: 9,
    description:
      "EIP-197 added the pairing precompile that made practical zkSNARK verification possible on Ethereum. It was a key enabler for privacy systems, bridges, and the first wave of zk applications.",
    examplesInUse: [
      "Groth16 verifier contracts",
      "Privacy protocols and early zk rollup verification",
    ],
    whyItMatters:
      "Ethereum's role as a proving layer for zero-knowledge systems starts with precompiles like this one.",
  },
  {
    id: 658,
    title: "Embedding transaction status code in receipts",
    authors: "Nick Johnson",
    year: 2017,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Byzantium",
    era: "Metropolis",
    impactScore: 8,
    description:
      "EIP-658 replaced the old receipt state root with a simple success or failure status code. That gave explorers, wallets, and indexers a reliable way to tell whether a transaction actually worked.",
    examplesInUse: [
      "receipt.status in JSON-RPC responses",
      "Etherscan success and failure indicators",
    ],
    whyItMatters:
      "It turned transaction result handling into something applications could reason about consistently instead of reconstructing indirectly.",
  },
  {
    id: 712,
    title: "Typed structured data hashing and signing",
    authors: "Remco Bloemen, Leonid Logvinov, Jacob Evans",
    year: 2017,
    category: "Interface",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Metropolis",
    impactScore: 9,
    description:
      "EIP-712 lets wallets sign structured, human-readable data instead of opaque blobs. It became the standard for permits, orders, governance signatures, and many of the safest wallet interactions in web3.",
    examplesInUse: [
      "Seaport orders",
      "Permit signatures",
      "DAO voting payloads",
    ],
    whyItMatters:
      "Readable signing drastically reduced blind-signing risk and made off-chain coordination much more usable.",
  },
  {
    id: 778,
    title: "Ethereum Node Records (ENR)",
    authors: "Felix Lange",
    year: 2017,
    category: "Networking",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Metropolis",
    impactScore: 9,
    description:
      "EIP-778 introduced a signed record format for publishing node identity, endpoints, and metadata. It became the portable identity card used by modern Ethereum discovery systems.",
    examplesInUse: [
      "Bootnode lists",
      "discv5 node advertisements",
      "DNS-based node trees",
    ],
    whyItMatters:
      "Ethereum clients need a secure, compact way to describe peers, and ENR became that common language.",
  },
  {
    id: 1014,
    title: "Skinny CREATE2",
    authors: "Vitalik Buterin",
    year: 2018,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Constantinople / St. Petersburg",
    era: "Metropolis",
    impactScore: 9,
    description:
      "EIP-1014 added CREATE2, which lets contracts be deployed to deterministic addresses known in advance. That unlocked counterfactual wallets, factory patterns, and predictable contract infrastructure.",
    examplesInUse: [
      "Uniswap V2 pair address derivation",
      "Counterfactual smart accounts",
      "CREATE2 factories",
    ],
    whyItMatters:
      "Deterministic deployment changed how developers design systems, especially when addresses must be known before code exists.",
  },
  {
    id: 1344,
    title: "ChainID opcode",
    authors: "Richard Meissner, Bryant Eisenbach",
    year: 2018,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Istanbul",
    era: "Metropolis",
    impactScore: 8,
    description:
      "EIP-1344 added the CHAINID opcode so contracts can read the current chain ID directly from the EVM. That made on-chain replay protection and domain separation more robust.",
    examplesInUse: [
      "EIP-712 domain separators",
      "Cross-chain aware smart contract logic",
    ],
    whyItMatters:
      "The EVM gained native awareness of which chain it is on, which is essential in a multi-network Ethereum world.",
  },
  {
    id: 165,
    title: "Standard Interface Detection",
    authors:
      "Christian Reitwiessner, Nick Johnson, Fabian Vogelsteller, Jordi Baylina, Konrad Feldmeier, William Entriken",
    year: 2018,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Metropolis",
    impactScore: 9,
    description:
      "ERC-165 gives contracts a standard way to declare which interfaces they support through supportsInterface. That simple discovery mechanism became essential glue for NFT, multi-token, and modular contract interoperability.",
    examplesInUse: [
      "ERC-721 and ERC-1155 interface checks",
      "Marketplace and tooling capability detection",
    ],
    whyItMatters:
      "It solved a universal interoperability problem: letting contracts ask each other what they can do before making assumptions.",
  },
  {
    id: 721,
    title: "Non-Fungible Token Standard",
    authors: "William Entriken, Dieter Shirley, Jacob Evans, Nastassia Sachs",
    year: 2018,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Metropolis",
    impactScore: 10,
    description:
      "ERC-721 standardized unique digital assets as first-class tokens on Ethereum. It became the base layer for profile-picture collections, art NFTs, gaming assets, and tokenized names.",
    examplesInUse: ["CryptoKitties", "ENS name wrappers", "OpenSea NFT collections"],
    whyItMatters:
      "ERC-721 did for unique assets what ERC-20 did for fungible value: it created a universal interface the whole market could share.",
  },
  {
    id: 1155,
    title: "Multi Token Standard",
    authors:
      "Witek Radomski, Andrew Cooke, Philippe Castonguay, James Therien, Eric Binet, Ronan Sandford",
    year: 2018,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Metropolis",
    impactScore: 8,
    description:
      "ERC-1155 lets one contract manage many fungible, semi-fungible, and non-fungible token IDs efficiently. That made batch minting, gaming inventories, and edition-style assets much cheaper and cleaner.",
    examplesInUse: [
      "Game items and in-game currencies",
      "Edition NFTs on major marketplaces",
    ],
    whyItMatters:
      "It expanded token design space beyond the one-contract-per-asset model and improved scale for high-volume applications.",
  },
  {
    id: 1193,
    title: "Ethereum Provider JavaScript API",
    authors: "Fabian Vogelsteller, Ryan Ghods, Victor Maia, Marc Garreau, Erik Marks",
    year: 2018,
    category: "Interface",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Metropolis",
    impactScore: 9,
    description:
      "EIP-1193 standardized how browser dapps talk to wallet providers like MetaMask and Rabby. It became the common wallet bridge for requests, events, accounts, and chain changes in modern Ethereum frontends.",
    examplesInUse: [
      "window.ethereum request flows",
      "Account and chainChanged events in web apps",
    ],
    whyItMatters:
      "Nearly every browser-based Ethereum app depends on provider behavior defined or influenced by EIP-1193.",
  },
  {
    id: 2028,
    title: "Transaction data gas cost reduction",
    authors: "Alexey Akhunov, Eli Ben Sasson, Tom Brand, Louis Guthmann, Avihu Levy",
    year: 2019,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Istanbul",
    era: "Istanbul",
    impactScore: 9,
    description:
      "EIP-2028 cut calldata costs from 68 gas per byte to 16 gas per byte. That directly improved the economics of rollups and any scaling design that posts compressed data back to Ethereum.",
    examplesInUse: [
      "Optimistic rollup calldata posting before blobs",
      "zk rollup proof and batch data publication",
    ],
    whyItMatters:
      "It was one of the earliest protocol changes made with rollup-centric scaling clearly in mind.",
  },
  {
    id: 2124,
    title: "Fork identifier for chain compatibility checks",
    authors: "Peter Szilagyi, Felix Lange",
    year: 2019,
    category: "Networking",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Istanbul",
    impactScore: 9,
    description:
      "EIP-2124 introduced forkid, a compact fingerprint that tells peers whether they are on compatible chains and upgrade histories. It helps clients avoid wasting time on bad peer connections around hard forks.",
    examplesInUse: [
      "Handshake compatibility checks across Ethereum clients",
      "Safer peering around network upgrades and sibling chains",
    ],
    whyItMatters:
      "Fork coordination is not only a governance challenge; it also has to work reliably at the networking layer.",
  },
  {
    id: 1474,
    title: "Remote procedure call specification",
    authors: "Paul Bouchon, Erik Marks",
    year: 2018,
    category: "Interface",
    status: "Stagnant",
    officialStatus: "Stagnant",
    hardFork: null,
    era: "Istanbul",
    impactScore: 7,
    description:
      "EIP-1474 tries to standardize Ethereum JSON-RPC method names, parameters, and error behavior. Even with a stagnant status, it heavily influenced the de facto RPC surface used by clients and infrastructure providers.",
    examplesInUse: [
      "eth_call and eth_getLogs conventions across providers",
      "Shared method behavior in hosted RPC services",
    ],
    whyItMatters:
      "Ethereum app developers depend on consistent RPC behavior, and EIP-1474 is one of the clearest attempts to codify that interface.",
  },
  {
    id: 1967,
    title: "Proxy Storage Slots",
    authors: "Santiago Palladino, Francisco Giordano, Hadrien Croubois",
    year: 2019,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Istanbul",
    impactScore: 8,
    description:
      "ERC-1967 standardized the storage slots used by upgradeable proxies for implementation and admin data. It gave explorers, libraries, and tooling a predictable way to inspect proxy-based contracts.",
    examplesInUse: [
      "OpenZeppelin transparent and UUPS proxy tooling",
      "Explorer detection of upgradeable implementations",
    ],
    whyItMatters:
      "Upgradeable contracts became much easier to build and audit once critical proxy metadata stopped living in arbitrary slot choices.",
  },
  {
    id: 2718,
    title: "Typed Transaction Envelope",
    authors: "Micah Zoltu",
    year: 2020,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Berlin",
    era: "Berlin/London",
    impactScore: 9,
    description:
      "EIP-2718 introduced typed transaction envelopes so Ethereum can add new transaction formats without awkward backward-compatible encoding tricks. It created the framework later used by access-list, fee-market, and blob transactions.",
    examplesInUse: [
      "Type 1 access-list transactions",
      "Type 2 EIP-1559 transactions",
      "Type 3 blob transactions",
    ],
    whyItMatters:
      "It future-proofed transaction evolution and made major UX and scaling changes possible without redesigning Ethereum's whole transaction layer.",
  },
  {
    id: 2929,
    title: "Gas cost increases for state access opcodes",
    authors: "Vitalik Buterin, Martin Swende",
    year: 2020,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Berlin",
    era: "Berlin/London",
    impactScore: 8,
    description:
      "EIP-2929 introduced warm and cold access costs for state reads and calls, making first touches more expensive and repeated access cheaper. It improved DoS resistance and changed gas accounting across the EVM.",
    examplesInUse: [
      "Gas estimation for SLOAD, BALANCE, and EXTCODEHASH",
      "Execution client witness and state-access modeling",
    ],
    whyItMatters:
      "Many modern gas patterns only make sense after Berlin's warm-versus-cold state access rules.",
  },
  {
    id: 2930,
    title: "Optional access lists",
    authors: "Vitalik Buterin, Martin Swende",
    year: 2020,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Berlin",
    era: "Berlin/London",
    impactScore: 7,
    description:
      "EIP-2930 added access-list transactions that declare which addresses and storage slots a transaction plans to touch. They reduce some uncertainty around gas costs and laid groundwork for later typed transactions.",
    examplesInUse: [
      "Type 1 transactions in client tooling",
      "Specialized workflows that predeclare touched state",
    ],
    whyItMatters:
      "It was an important transitional step between legacy transactions and Ethereum's newer typed transaction ecosystem.",
  },
  {
    id: 2612,
    title: "Permit Extension for EIP-20 Signed Approvals",
    authors: "Martin Lundfall",
    year: 2020,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Berlin/London",
    impactScore: 8,
    description:
      "ERC-2612 adds gasless approvals to ERC-20 by letting users sign an approval message instead of first sending an on-chain approve transaction. That makes token UX much smoother for swaps, vaults, and any app that needs allowance setup.",
    examplesInUse: [
      "Permit-enabled DeFi deposits",
      "One-click approvals in DEX and vault flows",
    ],
    whyItMatters:
      "It cuts one of the most annoying multi-step actions in DeFi and is now a core UX pattern for tokenized apps.",
  },
  {
    id: 2981,
    title: "NFT Royalty Standard",
    authors: "Zach Burks, James Morgan, Blaine Malone, James Seibel",
    year: 2020,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Berlin/London",
    impactScore: 6,
    description:
      "ERC-2981 standardizes how NFT contracts communicate royalty recipients and percentages to marketplaces. It does not enforce royalties on-chain, but it gave marketplaces a common royalty lookup method.",
    examplesInUse: [
      "royaltyInfo() support in NFT marketplaces",
      "Creator royalty metadata for collections and editions",
    ],
    whyItMatters:
      "It became the standard API for creator royalties even as the industry kept debating how royalties should actually be enforced.",
  },
  {
    id: 3085,
    title: "wallet_addEthereumChain RPC Method",
    authors: "Erik Marks, Pedro Gomes, Pandapip1",
    year: 2020,
    category: "Interface",
    status: "Stagnant",
    officialStatus: "Stagnant",
    hardFork: null,
    era: "Berlin/London",
    impactScore: 7,
    description:
      "EIP-3085 lets dapps ask a wallet to add a new EVM chain configuration for the user. It became a standard part of multichain onboarding as new L2s and app chains exploded.",
    examplesInUse: [
      "Add Base or Arbitrum prompts in wallets",
      "Chain setup flows in multichain dapps",
    ],
    whyItMatters:
      "Adding networks manually was a terrible user experience, and this proposal made chain onboarding much more practical.",
  },
  {
    id: 1559,
    title: "Fee market change for ETH 1.0 chain",
    authors:
      "Vitalik Buterin, Eric Conner, Rick Dudley, Matthew Slipper, Ian Norden, Abdelhamid Bakhta",
    year: 2019,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "London",
    era: "Berlin/London",
    impactScore: 10,
    description:
      "EIP-1559 replaced Ethereum's pure first-price gas auction with a burned base fee, priority tips, and elastic block sizes. It changed how every wallet estimates gas and introduced a persistent ETH burn tied to network usage.",
    examplesInUse: [
      "maxFeePerGas and maxPriorityFeePerGas in wallets",
      "ETH burn dashboards and block explorers",
    ],
    whyItMatters:
      "No everyday protocol change since the early years has been felt more directly by users, wallets, and Ethereum's monetary narrative.",
  },
  {
    id: 3326,
    title: "Wallet Switch Ethereum Chain RPC Method (`wallet_switchEthereumChain`)",
    authors: "Erik Marks",
    year: 2021,
    category: "Interface",
    status: "Stagnant",
    officialStatus: "Stagnant",
    hardFork: null,
    era: "Berlin/London",
    impactScore: 7,
    description:
      "EIP-3326 lets a dapp ask a wallet to switch from one configured chain to another. Together with EIP-3085, it defined the default UX for multichain wallet navigation.",
    examplesInUse: [
      "Switch network prompts in MetaMask-compatible apps",
      "One-click moves between mainnet, rollups, and testnets",
    ],
    whyItMatters:
      "This EIP is one of the reasons multichain Ethereum feels integrated instead of forcing users through manual network changes.",
  },
  {
    id: 3675,
    title: "Upgrade consensus to Proof-of-Stake",
    authors: "Mikhail Kalinin, Danny Ryan, Vitalik Buterin",
    year: 2021,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Paris / The Merge",
    era: "The Merge",
    impactScore: 10,
    description:
      "EIP-3675 is the execution-layer spec for The Merge, when Ethereum switched from Proof of Work to Proof of Stake. It changed the chain's security model, validator economics, and energy profile overnight.",
    examplesInUse: [
      "Ethereum validators replaced miners",
      "Staking became the core security mechanism for mainnet",
    ],
    whyItMatters:
      "The Merge was one of the most consequential live upgrades in blockchain history, and EIP-3675 is the protocol heart of that transition.",
  },
  {
    id: 4337,
    title: "Account Abstraction Using Alt Mempool",
    authors:
      "Vitalik Buterin, Yoav Weiss, Dror Tirosh, Shahaf Nacson, Alex Forshtat, Kristof Gazso, Tjaden Hess",
    year: 2021,
    category: "ERC",
    status: "Draft",
    officialStatus: "Review",
    hardFork: null,
    era: "The Merge",
    impactScore: 8,
    description:
      "ERC-4337 brings smart-account style account abstraction to Ethereum without a consensus change by using an alternative mempool and entry point contract. It is already powering production smart accounts, gas sponsorship, session keys, and batching.",
    examplesInUse: [
      "Safe and Kernel-based smart accounts",
      "Bundlers and paymasters in consumer wallet apps",
    ],
    whyItMatters:
      "It made account abstraction real in production years before a fully native protocol version was available.",
  },
  {
    id: 4361,
    title: "Sign-In with Ethereum",
    authors: "Wayne Chang, Gregory Rocco, Brantly Millegan, Nick Johnson, Oliver Terbu",
    year: 2021,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "The Merge",
    impactScore: 7,
    description:
      "ERC-4361 standardizes wallet-based login messages so users can authenticate with Ethereum instead of usernames and passwords. It turned wallet signatures into a reliable sign-in primitive for apps, communities, and identity flows.",
    examplesInUse: [
      "SIWE login in web3 apps",
      "Wallet auth flows in RainbowKit and NextAuth stacks",
    ],
    whyItMatters:
      "It connected Ethereum identity to the broader web in a clean and reusable way.",
  },
  {
    id: 4399,
    title: "Supplant DIFFICULTY opcode with PREVRANDAO",
    authors: "Mikhail Kalinin, Danny Ryan",
    year: 2021,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Paris / The Merge",
    era: "The Merge",
    impactScore: 7,
    description:
      "EIP-4399 repurposed the old DIFFICULTY opcode after The Merge to expose beacon-chain randomness through PREVRANDAO. It gave contracts a protocol-native source of entropy that made sense in a PoS world.",
    examplesInUse: [
      "On-chain games and raffles",
      "Contracts reading block.prevrandao for randomness inputs",
    ],
    whyItMatters:
      "It bridged a subtle but important gap between execution-layer contracts and Ethereum's new consensus reality after The Merge.",
  },
  {
    id: 4626,
    title: "Tokenized Vaults",
    authors: "Joey Santoro, t11s, Jet Jadeja, Alberto Cuesta Canada, Senor Doggo",
    year: 2021,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "The Merge",
    impactScore: 8,
    description:
      "ERC-4626 standardizes tokenized vault interfaces for deposits, withdrawals, accounting, and share pricing. It made yield-bearing vaults much easier for wallets, aggregators, and protocols to integrate generically.",
    examplesInUse: [
      "Yield vault integrations in DeFi routers",
      "Standardized vault adapters across lending and staking products",
    ],
    whyItMatters:
      "DeFi needed a common vault API, and ERC-4626 became the closest thing to a shared standard for yield-bearing token wrappers.",
  },
  {
    id: 7568,
    title: "Hardfork Meta Backfill - Berlin to Shapella",
    authors: "Tim Beiko",
    year: 2023,
    category: "Meta",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Berlin through Shapella",
    era: "The Merge",
    impactScore: 8,
    description:
      "EIP-7568 backfills a missing canonical record for Ethereum upgrades from Berlin through Shapella. It is less about changing consensus directly and more about making the upgrade history legible again in one official place.",
    examplesInUse: [
      "Historical mapping for Berlin, London, Paris, and Shapella",
      "Reference point for upgrade-tracking tools and documentation",
    ],
    whyItMatters:
      "Ethereum's upgrade history is part of the product, and backfilling that history matters when dozens of proposals ship across multiple forks.",
  },
  {
    id: 4788,
    title: "Beacon block root in the EVM",
    authors: "Alex Stokes, Ansgar Dietrichs, Danny Ryan, Martin Holst Swende, lightclient",
    year: 2022,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Cancun / Dencun",
    era: "Shanghai/Cancun",
    impactScore: 8,
    description:
      "EIP-4788 exposes recent beacon block roots inside the EVM, giving contracts trust-minimized access to consensus-layer data. That opens the door for smarter bridges, staking apps, and restaking systems that need direct consensus proofs.",
    examplesInUse: [
      "Staking and restaking contracts",
      "Bridges and proof-verification systems using beacon data",
    ],
    whyItMatters:
      "It narrows the gap between Ethereum's execution and consensus layers by making consensus state useful inside smart contracts.",
  },
  {
    id: 4844,
    title: "Shard Blob Transactions",
    authors:
      "Vitalik Buterin, Dankrad Feist, Diederik Loerakker, George Kadianakis, Matt Garnett, Mofi Taiwo, Ansgar Dietrichs",
    year: 2022,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Cancun / Dencun",
    era: "Shanghai/Cancun",
    impactScore: 10,
    description:
      "EIP-4844 introduced blob-carrying transactions, giving rollups access to much cheaper temporary data availability on Ethereum. It is the first major step toward danksharding and one of the most important scaling upgrades Ethereum has shipped.",
    examplesInUse: [
      "Blob posting by Base, Optimism, Arbitrum, and zk rollups",
      "Lower L2 data availability costs after Dencun",
    ],
    whyItMatters:
      "Rollup-centric Ethereum needed a data layer upgrade, and blobs changed the economics of L2 scaling almost immediately.",
  },
  {
    id: 4895,
    title: "Beacon chain push withdrawals as operations",
    authors: "Alex Stokes, Danny Ryan",
    year: 2022,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Shanghai / Shapella",
    era: "Shanghai/Cancun",
    impactScore: 10,
    description:
      "EIP-4895 enabled validator withdrawals from the beacon chain to execution-layer addresses. It completed a critical part of Ethereum's post-Merge staking design by letting validators finally access rewards and exited stake.",
    examplesInUse: [
      "Solo staker withdrawals",
      "Liquid staking protocol reward and exit flows",
    ],
    whyItMatters:
      "Staking could not feel complete until withdrawals were live, which makes this one of the most user-visible post-Merge upgrades.",
  },
  {
    id: 1153,
    title: "Transient storage opcodes",
    authors: "Alexey Akhunov, Moody Salem",
    year: 2018,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Cancun / Dencun",
    era: "Shanghai/Cancun",
    impactScore: 8,
    description:
      "EIP-1153 adds TLOAD and TSTORE, a transaction-scoped scratchpad for temporary state that disappears after execution ends. It makes several advanced contract patterns cheaper by avoiding full persistent storage writes.",
    examplesInUse: [
      "Reentrancy locks and temporary accounting",
      "Gas-sensitive designs such as Uniswap v4 hooks",
    ],
    whyItMatters:
      "It gives contract developers a long-requested middle ground between memory and storage, which improves efficiency for sophisticated applications.",
  },
  {
    id: 6963,
    title: "Multi Injected Provider Discovery",
    authors:
      "Pedro Gomes, Kosala Hemachandra, Richard Moore, Gregory Markou, Kyle Den Hartog, Glitch, Jake Moxey, Pierre Bertet, Darryl Yeo, Yaroslav Sergievsky",
    year: 2023,
    category: "Interface",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Shanghai/Cancun",
    impactScore: 7,
    description:
      "EIP-6963 fixes the long-running problem of multiple browser wallets fighting over window.ethereum. It gives dapps a standard discovery flow for listing many installed wallets side by side.",
    examplesInUse: [
      "Modern connect-wallet modals with multiple injected wallet choices",
      "Improved wallet coexistence in wagmi and Web3Modal-style stacks",
    ],
    whyItMatters:
      "As the wallet ecosystem grew, the old single-provider model broke down, and this proposal modernized browser wallet discovery.",
  },
  {
    id: 2464,
    title: "eth/65: transaction announcements and retrievals",
    authors: "Peter Szilagyi, Gary Rong, Tim Beiko",
    year: 2020,
    category: "Networking",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Shanghai/Cancun",
    impactScore: 8,
    description:
      "EIP-2464 upgraded the eth protocol so peers can announce transaction hashes and fetch full transactions only when needed. That reduces bandwidth waste and improves transaction propagation efficiency.",
    examplesInUse: [
      "Mempool propagation in execution clients",
      "Lower-bandwidth transaction gossip on the p2p network",
    ],
    whyItMatters:
      "Ethereum's networking layer has to scale alongside user demand, and more efficient transaction relay is part of that invisible infrastructure.",
  },
  {
    id: 7569,
    title: "Hardfork Meta - Dencun",
    authors: "Tim Beiko",
    year: 2023,
    category: "Meta",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Dencun",
    era: "Shanghai/Cancun",
    impactScore: 9,
    description:
      "EIP-7569 is the official bundle document for the Dencun upgrade. It ties together the execution- and consensus-layer proposals that collectively shipped blobs and other key post-Merge improvements.",
    examplesInUse: [
      "Reference page for Dencun scope and included proposals",
      "Upgrade coordination across client teams",
    ],
    whyItMatters:
      "Big Ethereum upgrades are multi-proposal packages, and EIP-7569 is the canonical map of one of the most important recent ones.",
  },
  {
    id: 6110,
    title: "Supply validator deposits on chain",
    authors: "Mikhail Kalinin, Danny Ryan, Peter Davies",
    year: 2022,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Pectra",
    era: "Pectra",
    impactScore: 7,
    description:
      "EIP-6110 moves validator deposit data directly onto the execution layer so clients no longer depend on a slower voting mechanism to track deposits. It simplifies validator onboarding plumbing between Ethereum's two layers.",
    examplesInUse: [
      "Cleaner validator deposit processing for staking infrastructure",
      "Reduced complexity in consensus-execution deposit handling",
    ],
    whyItMatters:
      "It improves the reliability and elegance of how new validators enter the system, which matters more as staking infrastructure grows.",
  },
  {
    id: 7002,
    title: "Execution layer triggerable withdrawals",
    authors: "Danny Ryan, Mikhail Kalinin, Ansgar Dietrichs, Hsiao-Wei Wang, lightclient, Felix Lange",
    year: 2023,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Pectra",
    era: "Pectra",
    impactScore: 7,
    description:
      "EIP-7002 lets validators trigger exits and withdrawal credential updates from the execution layer. That creates new flexibility for smart staking setups and improves recoverability for some validator workflows.",
    examplesInUse: [
      "Smart-contract controlled validators",
      "More flexible validator exit logic after Pectra",
    ],
    whyItMatters:
      "It is a key step toward making staking infrastructure more programmable and better integrated with the execution layer.",
  },
  {
    id: 7251,
    title: "Increase the MAX_EFFECTIVE_BALANCE",
    authors: "mike, Francesco, dapplion, Mikhail, Aditya, Justin, lightclient, Felix Lange",
    year: 2023,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Pectra",
    era: "Pectra",
    impactScore: 8,
    description:
      "EIP-7251 raises the validator effective balance cap from 32 ETH to 2048 ETH. That lets large operators consolidate validators and lets some stakers compound without fragmenting into many validator instances.",
    examplesInUse: [
      "Validator consolidation by large staking operators",
      "Improved capital efficiency for compounding validators",
    ],
    whyItMatters:
      "A more scalable validator set improves network efficiency while preserving Ethereum's staking design.",
  },
  {
    id: 7691,
    title: "Blob throughput increase",
    authors: "Parithosh Jayanthi, Toni Wahrstatter, Sam Calder-Mason, Andrew Davis, Ansgar Dietrichs",
    year: 2024,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Pectra",
    era: "Pectra",
    impactScore: 8,
    description:
      "EIP-7691 increases the target and maximum number of blobs per block after Dencun's initial rollout. It pushes Ethereum's blob-based scaling path forward by giving rollups more room to publish data.",
    examplesInUse: [
      "Higher blob capacity for rollups",
      "Lower blob congestion during L2 demand spikes",
    ],
    whyItMatters:
      "Proto-danksharding only matters if throughput can keep rising, and EIP-7691 is the first major follow-on expansion.",
  },
  {
    id: 7702,
    title: "Set Code for EOAs",
    authors: "Vitalik Buterin, Sam Wilson, Ansgar Dietrichs, lightclient",
    year: 2024,
    category: "Core",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Pectra",
    era: "Pectra",
    impactScore: 9,
    description:
      "EIP-7702 lets externally owned accounts temporarily delegate behavior to code through a new transaction type. It brings smart-account features like batching, sponsorship, and permissions to normal wallets without forcing a full account migration.",
    examplesInUse: [
      "Pectra-ready wallets with gas sponsorship",
      "Batched transactions and upgraded wallet behavior for EOAs",
    ],
    whyItMatters:
      "It is one of the clearest attempts to make Ethereum wallets meaningfully smarter while staying compatible with how most users already hold assets.",
  },
  {
    id: 7600,
    title: "Hardfork Meta - Pectra",
    authors: "Tim Beiko",
    year: 2024,
    category: "Meta",
    status: "Final",
    officialStatus: "Final",
    hardFork: "Pectra",
    era: "Pectra",
    impactScore: 8,
    description:
      "EIP-7600 is the canonical bundle page for the Prague-Electra, or Pectra, upgrade. It tracks which proposals made the fork and serves as the coordination anchor for one of Ethereum's biggest post-Dencun upgrades.",
    examplesInUse: [
      "Primary reference for Pectra scope",
      "Upgrade coordination across execution and consensus teams",
    ],
    whyItMatters:
      "When an upgrade includes many related EIPs, the hardfork-meta document becomes the map that keeps the whole process coherent.",
  },
  {
    id: 7723,
    title: "Network Upgrade Inclusion Stages",
    authors: "Tim Beiko, Alex Stokes",
    year: 2024,
    category: "Meta",
    status: "Draft",
    officialStatus: "Last Call",
    hardFork: null,
    era: "Pectra",
    impactScore: 8,
    description:
      "EIP-7723 standardizes labels like Proposed, Considered, Scheduled, and Included for Ethereum upgrade planning. It makes the path from idea to hard fork easier for contributors and the wider community to follow.",
    examplesInUse: [
      "Core dev calls and upgrade tracking boards",
      "Clearer communication about fork candidate proposals",
    ],
    whyItMatters:
      "Ethereum ships through coordination, so better upgrade-stage vocabulary directly improves the public upgrade process.",
  },
  {
    id: 1271,
    title: "Standard Signature Validation Method for Contracts",
    authors:
      "Francisco Giordano, Matt Condon, Philippe Castonguay, Amir Bandeali, Jorge Izquierdo, Bertrand Masius",
    year: 2018,
    category: "ERC",
    status: "Final",
    officialStatus: "Final",
    hardFork: null,
    era: "Metropolis",
    impactScore: 8,
    description:
      "ERC-1271 gives smart-contract accounts a standard way to prove whether a signature is valid. It became essential infrastructure for multisigs, smart accounts, and dapps that need to support non-EOA users.",
    examplesInUse: [
      "Safe isValidSignature checks",
      "Orderbooks and auth systems that accept contract wallet signatures",
    ],
    whyItMatters:
      "Without ERC-1271, contract wallets would remain second-class citizens across much of the Ethereum application layer.",
  },
];

