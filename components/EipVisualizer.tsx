"use client";

import { type PointerEvent as ReactPointerEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EipCategory, EipEntry, eraOrder } from "@/data/eips";
import { EthereumDiamond } from "@/components/EthereumDiamond";
import { ImpactRing } from "@/components/ImpactRing";
import { ParticleNetwork } from "@/components/ParticleNetwork";

type FilterKey =
  | "all"
  | "protocol"
  | "erc"
  | "interface"
  | "hardForks"
  | "meta"
  | "networking";

interface EipVisualizerProps {
  entries: EipEntry[];
}

interface FilterOption {
  key: FilterKey;
  label: string;
  description: string;
}

const filterOptions: FilterOption[] = [
  { key: "all", label: "All", description: "Everything on the timeline" },
  { key: "protocol", label: "Core Protocol", description: "Consensus, gas, execution" },
  { key: "erc", label: "ERC Standards", description: "Tokens, vaults, identity" },
  { key: "interface", label: "Wallet & Interface", description: "Provider and RPC UX" },
  { key: "hardForks", label: "Hard Forks", description: "Fork-shipped proposals" },
  { key: "meta", label: "Meta", description: "Process and upgrade planning" },
  { key: "networking", label: "Networking", description: "Peer discovery and wire protocol" },
];

const categoryColors: Record<EipCategory, string> = {
  Core: "#627EEA",
  ERC: "#00D4FF",
  Meta: "#8A4FFF",
  Interface: "#78E8FF",
  Networking: "#A98BFF",
};

function normalizeFilterMatch(entry: EipEntry, filter: FilterKey) {
  if (filter === "all") {
    return true;
  }

  if (filter === "protocol") {
    return entry.category === "Core";
  }

  if (filter === "erc") {
    return entry.category === "ERC";
  }

  if (filter === "interface") {
    return entry.category === "Interface";
  }

  if (filter === "networking") {
    return entry.category === "Networking";
  }

  if (filter === "meta") {
    return entry.category === "Meta";
  }

  return entry.hardFork !== null;
}

function sortEntries(entries: EipEntry[]) {
  const eraIndex = new Map(eraOrder.map((era, index) => [era, index]));

  return [...entries].sort((left, right) => {
    const leftEra = eraIndex.get(left.era) ?? 0;
    const rightEra = eraIndex.get(right.era) ?? 0;

    if (leftEra !== rightEra) {
      return leftEra - rightEra;
    }

    if (left.year !== right.year) {
      return left.year - right.year;
    }

    return left.id - right.id;
  });
}

function hardForkCount(entries: EipEntry[]) {
  const countedForks = new Set<string>();

  entries.forEach((entry) => {
    if (entry.category === "Core" && entry.hardFork) {
      countedForks.add(entry.hardFork);
    }

    if (entry.id === 779) {
      countedForks.add("DAO Fork");
    }
  });

  return countedForks.size;
}

export function EipVisualizer({ entries }: EipVisualizerProps) {
  const sortedEntries = useMemo(() => sortEntries(entries), [entries]);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedEntry, setSelectedEntry] = useState<EipEntry | null>(null);
  const [animatedStats, setAnimatedStats] = useState({
    total: 0,
    yearsActive: 0,
    hardForks: 0,
  });

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const carouselSectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const dragStateRef = useRef({
    isPointerDown: false,
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const visibleEntries = useMemo(
    () => sortedEntries.filter((entry) => normalizeFilterMatch(entry, activeFilter)),
    [activeFilter, sortedEntries],
  );

  const currentEntry = visibleEntries[Math.min(activeIndex, Math.max(visibleEntries.length - 1, 0))] ?? null;

  const stats = useMemo(() => {
    const yearsActive = new Date().getFullYear() - 2015 + 1;

    return {
      total: sortedEntries.length,
      yearsActive,
      hardForks: hardForkCount(sortedEntries),
    };
  }, [sortedEntries]);

  const eraIndexMap = useMemo(() => {
    const map = new Map<string, number>();

    visibleEntries.forEach((entry, index) => {
      if (!map.has(entry.era)) {
        map.set(entry.era, index);
      }
    });

    return map;
  }, [visibleEntries]);

  const requestCardRefresh = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = window.requestAnimationFrame(() => {
      const carousel = carouselRef.current;

      if (!carousel) {
        return;
      }

      const center = carousel.scrollLeft + carousel.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, index) => {
        if (!card) {
          return;
        }

        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const normalizedDistance = (cardCenter - center) / Math.max(card.offsetWidth * 0.92, 1);
        const clampedDistance = Math.max(-2.8, Math.min(2.8, normalizedDistance));
        const absoluteDistance = Math.abs(clampedDistance);
        const rotateY = clampedDistance * -20;
        const translateY = absoluteDistance * 14;
        const translateZ = Math.max(0, 110 - absoluteDistance * 42);
        const scale = 1 - Math.min(absoluteDistance * 0.075, 0.26);
        const opacity = 1 - Math.min(absoluteDistance * 0.14, 0.52);

        card.style.transform = `translate3d(0, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
        card.style.opacity = `${opacity}`;

        if (absoluteDistance < closestDistance) {
          closestDistance = absoluteDistance;
          closestIndex = index;
        }
      });

      setActiveIndex((previousIndex) => (previousIndex === closestIndex ? previousIndex : closestIndex));
    });
  }, []);

  const scrollToCard = useCallback(
    (targetIndex: number, behavior: ScrollBehavior = "smooth") => {
      const carousel = carouselRef.current;
      const card = cardRefs.current[targetIndex];

      if (!carousel || !card) {
        return;
      }

      const scrollLeft = card.offsetLeft - (carousel.clientWidth - card.offsetWidth) / 2;

      carousel.scrollTo({
        left: scrollLeft,
        behavior,
      });
    },
    [],
  );

  useEffect(() => {
    let animationFrame = 0;
    const startedAt = performance.now();
    const duration = 1400;

    const animate = (timestamp: number) => {
      const progress = Math.min(1, (timestamp - startedAt) / duration);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setAnimatedStats({
        total: Math.round(stats.total * easedProgress),
        yearsActive: Math.round(stats.yearsActive * easedProgress),
        hardForks: Math.round(stats.hardForks * easedProgress),
      });

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
    };
  }, [stats]);

  useEffect(() => {
    window.requestAnimationFrame(() => {
      scrollToCard(0, "auto");
      requestCardRefresh();
    });
  }, [activeFilter, requestCardRefresh, scrollToCard, visibleEntries.length]);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) {
      return undefined;
    }

    const handleScroll = () => {
      requestCardRefresh();
    };

    const handleResize = () => {
      requestCardRefresh();
    };

    requestCardRefresh();

    carousel.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      carousel.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [requestCardRefresh]);

  useEffect(() => {
    if (!selectedEntry) {
      return undefined;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedEntry(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedEntry]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const carousel = carouselRef.current;

    if (!carousel) {
      return;
    }

    dragStateRef.current = {
      isPointerDown: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: carousel.scrollLeft,
      moved: false,
    };

    carousel.setPointerCapture(event.pointerId);
    carousel.classList.add("is-dragging");
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const carousel = carouselRef.current;

    if (!carousel || !dragStateRef.current.isPointerDown) {
      return;
    }

    const delta = event.clientX - dragStateRef.current.startX;

    if (Math.abs(delta) > 6) {
      dragStateRef.current.moved = true;
    }

    carousel.scrollLeft = dragStateRef.current.startScrollLeft - delta;
  };

  const releaseDrag = useCallback(() => {
    const carousel = carouselRef.current;

    dragStateRef.current.isPointerDown = false;

    if (carousel) {
      carousel.classList.remove("is-dragging");
    }

    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 20);
  }, []);

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const carousel = carouselRef.current;

    if (carousel && carousel.hasPointerCapture(event.pointerId)) {
      carousel.releasePointerCapture(event.pointerId);
    }

    releaseDrag();
  };

  const handlePointerCancel = () => {
    releaseDrag();
  };

  const jumpToEra = (era: string) => {
    const targetIndex = eraIndexMap.get(era);

    if (targetIndex === undefined) {
      return;
    }

    scrollToCard(targetIndex);
  };

  const scrollToAtlas = () => {
    carouselSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="eip-page">
      <ParticleNetwork />
      <div className="page-grid" aria-hidden="true" />
      <div className="page-glow page-glow-blue" aria-hidden="true" />
      <div className="page-glow page-glow-purple" aria-hidden="true" />

      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Ethereum EIP Atlas</span>
          <h1>
            Explore the proposals that rewired Ethereum from Frontier to the Pectra era.
          </h1>
          <p className="hero-summary">
            This atlas curates the most consequential EIPs across protocol upgrades, ERC standards,
            wallet interfaces, networking, and governance. Scroll the 3D rail, jump by era, and open
            any proposal to see what changed and why it still matters.
          </p>
          <div className="hero-actions">
            <button className="primary-action" type="button" onClick={scrollToAtlas}>
              Launch the atlas
            </button>
            <button className="secondary-action" type="button" onClick={() => jumpToEra("Pectra")}>
              Jump to Pectra
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat-card">
              <span className="hero-stat-value">{animatedStats.total}</span>
              <span className="hero-stat-label">high-signal EIPs</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-value">{animatedStats.yearsActive}</span>
              <span className="hero-stat-label">years of evolution</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-value">{animatedStats.hardForks}</span>
              <span className="hero-stat-label">major fork arcs</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <EthereumDiamond />
          <div className="hero-visual-panel">
            <div className="hero-visual-line">
              <span>Live atlas status</span>
              <strong>{visibleEntries.length} nodes in view</strong>
            </div>
            <div className="hero-visual-line">
              <span>Current focal point</span>
              <strong>{currentEntry ? `EIP-${currentEntry.id}` : "Loading"}</strong>
            </div>
            <div className="hero-visual-line">
              <span>Dominant era</span>
              <strong>{currentEntry?.era ?? "Frontier"}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="filters-shell">
        <div className="filters-copy">
          <span className="eyebrow">Interactive controls</span>
          <h2>Filter the evolution of Ethereum by layer, standard type, or hard fork impact.</h2>
        </div>
        <div className="filter-chip-row">
          {filterOptions.map((filter) => {
            const isActive = activeFilter === filter.key;

            return (
              <button
                key={filter.key}
                className={`filter-chip ${isActive ? "is-active" : ""}`}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.key);

                  if (selectedEntry && !normalizeFilterMatch(selectedEntry, filter.key)) {
                    setSelectedEntry(null);
                  }
                }}
              >
                <span>{filter.label}</span>
                <small>{filter.description}</small>
              </button>
            );
          })}
        </div>
      </section>

      <section ref={carouselSectionRef} className="atlas-section">
        <div className="atlas-header">
          <div>
            <span className="eyebrow">3D proposal carousel</span>
            <h2>{activeFilter === "all" ? "All significant EIPs" : filterOptions.find((item) => item.key === activeFilter)?.label}</h2>
          </div>
          <div className="atlas-active-pill">
            <span>Active card</span>
            <strong>{currentEntry ? `EIP-${currentEntry.id}` : "No match"}</strong>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="carousel-shell"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerLeave={handlePointerCancel}
        >
          {visibleEntries.map((entry, index) => {
            const glowColor = categoryColors[entry.category];
            const isCurrent = currentEntry?.id === entry.id;

            return (
              <button
                key={entry.id}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                className={`eip-card ${isCurrent ? "is-current" : ""}`}
                type="button"
                style={{ ["--card-glow" as string]: glowColor }}
                onClick={() => {
                  if (!dragStateRef.current.moved) {
                    setSelectedEntry(entry);
                  }
                }}
              >
                <div className="eip-card-sheen" aria-hidden="true" />
                <div className="eip-card-header">
                  <div>
                    <span className="eip-number">EIP-{entry.id}</span>
                    <h3>{entry.title}</h3>
                  </div>
                  <ImpactRing score={entry.impactScore} />
                </div>

                <div className="eip-card-badges">
                  <span className="badge badge-year">{entry.year}</span>
                  <span className="badge" style={{ backgroundColor: `${glowColor}20`, color: glowColor }}>
                    {entry.category}
                  </span>
                  <span className="badge badge-status">{entry.status}</span>
                </div>

                <p className="eip-card-description">{entry.description}</p>

                <div className="eip-card-footer">
                  <span>{entry.era}</span>
                  <span>{entry.hardFork ?? "Application layer"}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="timeline-shell">
          <div className="timeline-rule" aria-hidden="true" />
          <div className="timeline-eras">
            {eraOrder.map((era) => {
              const isEnabled = eraIndexMap.has(era);
              const isActive = currentEntry?.era === era;

              return (
                <button
                  key={era}
                  className={`timeline-era ${isActive ? "is-active" : ""}`}
                  type="button"
                  disabled={!isEnabled}
                  onClick={() => jumpToEra(era)}
                >
                  <span>{era}</span>
                  <small>{isEnabled ? `${visibleEntries[eraIndexMap.get(era) ?? 0]?.year ?? ""}` : "No match"}</small>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {selectedEntry ? (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedEntry(null)}>
          <aside
            className="detail-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="eip-detail-heading"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="detail-close" type="button" onClick={() => setSelectedEntry(null)}>
              Close
            </button>

            <div className="detail-header">
              <span className="eyebrow">Detailed view</span>
              <h2 id="eip-detail-heading">
                EIP-{selectedEntry.id}: {selectedEntry.title}
              </h2>
              <div className="detail-badges">
                <span className="badge badge-year">{selectedEntry.year}</span>
                <span
                  className="badge"
                  style={{
                    backgroundColor: `${categoryColors[selectedEntry.category]}20`,
                    color: categoryColors[selectedEntry.category],
                  }}
                >
                  {selectedEntry.category}
                </span>
                <span className="badge badge-status">{selectedEntry.status}</span>
                {selectedEntry.hardFork ? <span className="badge">{selectedEntry.hardFork}</span> : null}
              </div>
            </div>

            <div className="detail-grid">
              <div className="detail-panel">
                <span className="detail-label">Authors</span>
                <p>{selectedEntry.authors}</p>
              </div>
              <div className="detail-panel">
                <span className="detail-label">Era</span>
                <p>{selectedEntry.era}</p>
              </div>
              <div className="detail-panel">
                <span className="detail-label">Hard fork context</span>
                <p>{selectedEntry.hardFork ?? "No protocol fork inclusion - adopted at the standards or application layer."}</p>
              </div>
              <div className="detail-panel">
                <span className="detail-label">Impact score</span>
                <p>{selectedEntry.impactScore}/10 based on ecosystem adoption, protocol criticality, and long-term relevance.</p>
              </div>
            </div>

            <div className="detail-story">
              <section className="story-block">
                <h3>Plain-English summary</h3>
                <p>{selectedEntry.description}</p>
              </section>

              <section className="story-block">
                <h3>Used today in</h3>
                <div className="example-pill-row">
                  {selectedEntry.examplesInUse.map((example) => (
                    <span key={example} className="example-pill">
                      {example}
                    </span>
                  ))}
                </div>
              </section>

              <section className="story-block emphasis-block">
                <h3>Why it matters</h3>
                <p>{selectedEntry.whyItMatters}</p>
              </section>
            </div>
          </aside>
        </div>
      ) : null}
    </main>
  );
}
