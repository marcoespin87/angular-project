import { Component, computed, input, resource } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { MetricsSummary } from './metrics-dashboard.model';

/**
 * Simulates an API call that returns metrics for a given accountId.
 * Replace with a real HttpClient call in production.
 */
async function fetchMetrics(
  accountId: string,
  abortSignal: AbortSignal
): Promise<MetricsSummary> {
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(resolve, 1200);
    abortSignal.addEventListener('abort', () => {
      clearTimeout(timeout);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });

  if (abortSignal.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  // Simulated data keyed by accountId
  const mockData: Record<string, MetricsSummary> = {
    'ACC-001': { transactions: 42, balance: 15_800.5, points: 1_250 },
    'ACC-002': { transactions: 7, balance: 320.0, points: 80 },
  };

  return (
    mockData[accountId] ?? { transactions: 0, balance: 0, points: 0 }
  );
}

@Component({
  selector: 'app-metrics-dashboard',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './metrics-dashboard.component.html',
  styleUrl: './metrics-dashboard.component.css',
})
export class MetricsDashboardComponent {
  // ── Inputs ──────────────────────────────────────────────────────────────
  /** Account identifier passed in by the parent component. */
  accountId = input.required<string>();

  // ── Async resource ───────────────────────────────────────────────────────
  /**
   * `resource` re-fetches automatically whenever `accountId` changes.
   * Calling `.reload()` forces a fresh fetch without changing the params.
   */
  metricsResource = resource<MetricsSummary, { accountId: string }>({
    request: () => ({ accountId: this.accountId() }),
    loader: ({ request, abortSignal }) =>
      fetchMetrics(request.accountId, abortSignal),
  });

  // ── Derived (computed) state ─────────────────────────────────────────────
  /** "Cuenta VIP" when points exceed 1 000, otherwise a neutral label. */
  accountLabel = computed<string>(() => {
    const points = this.metricsResource.value()?.points ?? 0;
    return points > 1_000 ? 'Cuenta VIP ⭐' : 'Cuenta Estándar';
  });

  // ── Actions ──────────────────────────────────────────────────────────────
  reload(): void {
    this.metricsResource.reload();
  }
}
