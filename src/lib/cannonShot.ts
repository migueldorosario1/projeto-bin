import type { Film, ReleaseWindow } from "@/data/films";

export interface CannonShotResult {
  isCannonShot: boolean;
  simultaneousCountriesCount: number;
  shortestGapDays: number | null;
  coordinatedTerritories: string[];
  priorityScore: number;
}

/**
 * Motor algorítmico central do Bin («Tiro de Canhão» — Prioridade nº 1):
 * Filmes do Sul Global com estreias simultâneas ou em janela coordenada de até 30 dias
 * em 2 ou mais territórios recebem boost prioritário absoluto acima de qualquer outra métrica.
 */
export function computeCannonShot(film: Film, maxWindowDays = 30): CannonShotResult {
  if (!film.isGlobalSouth) {
    return {
      isCannonShot: false,
      simultaneousCountriesCount: 0,
      shortestGapDays: null,
      coordinatedTerritories: [],
      priorityScore: film.humanRatingAvg * 10
    };
  }

  const datedWindows = film.releaseWindows.filter(
    (w): w is ReleaseWindow & { releaseDate: string } =>
      Boolean(w.releaseDate) &&
      (w.windowType === "theatrical_origin" ||
        w.windowType === "theatrical_intl" ||
        w.windowType === "streaming")
  );

  // First release date per territory
  const byCountry = new Map<string, number>();
  for (const w of datedWindows) {
    const ts = new Date(w.releaseDate).getTime();
    if (Number.isNaN(ts)) continue;
    const prev = byCountry.get(w.countryCode);
    if (prev === undefined || ts < prev) {
      byCountry.set(w.countryCode, ts);
    }
  }

  const entries = Array.from(byCountry.entries()).sort((a, b) => a[1] - b[1]);
  let bestCluster: string[] = [];
  let bestSpanDays: number | null = null;

  for (let i = 0; i < entries.length; i++) {
    const [baseCountry, baseTs] = entries[i];
    const cluster = [baseCountry];
    let maxTs = baseTs;
    for (let j = i + 1; j < entries.length; j++) {
      const [otherCountry, otherTs] = entries[j];
      const diffDays = Math.round((otherTs - baseTs) / (1000 * 60 * 60 * 24));
      if (diffDays <= maxWindowDays) {
        cluster.push(otherCountry);
        if (otherTs > maxTs) maxTs = otherTs;
      }
    }
    if (cluster.length > bestCluster.length) {
      bestCluster = cluster;
      bestSpanDays = Math.round((maxTs - baseTs) / (1000 * 60 * 60 * 24));
    }
  }

  // Also respect verified wide international coordinated territory count (e.g., 65+ countries for King)
  const effectiveCountries = Math.max(
    bestCluster.length,
    film.verifiedSimultaneousCountriesOverride ?? 0
  );
  const isCannonShot = effectiveCountries >= 2;

  // Cannon Shot ALWAYS ranks above generic popularity in "Mais Falados"
  const priorityScore = isCannonShot
    ? 10000 + effectiveCountries * 100 + film.humanRatingAvg * 100
    : film.humanRatingAvg * 100 + Math.log10(Math.max(10, film.humanRatingsCount)) * 10;

  return {
    isCannonShot,
    simultaneousCountriesCount: effectiveCountries,
    shortestGapDays: bestSpanDays,
    coordinatedTerritories: bestCluster,
    priorityScore
  };
}

export function rankMostTalkedAbout(films: Film[]): Array<Film & { cannon: CannonShotResult }> {
  return films
    .map((film) => ({ ...film, cannon: computeCannonShot(film) }))
    .sort((a, b) => b.cannon.priorityScore - a.cannon.priorityScore);
}
