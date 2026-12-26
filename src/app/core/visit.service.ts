import { Service, computed, signal } from '@angular/core';

export const VISIT_STORAGE_KEY = 'dqg.visit-count.v1';

function getStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : (window.localStorage ?? null);
  } catch {
    return null;
  }
}

function readVisitCount(storage: Storage | null): number {
  if (!storage) return 0;
  try {
    const raw = storage.getItem(VISIT_STORAGE_KEY);
    const parsed = raw === null ? 0 : Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeVisitCount(storage: Storage | null, count: number): void {
  if (!storage) return;
  try {
    storage.setItem(VISIT_STORAGE_KEY, String(count));
  } catch {
  }
}

@Service()
export class VisitService {
  private readonly storage = getStorage();
  private readonly visits = signal(readVisitCount(this.storage));

  readonly visitCount = this.visits.asReadonly();
  readonly isFirstVisit = computed(() => this.visits() <= 1);

  recordVisit(): void {
    const next = this.visits() + 1;
    this.visits.set(next);
    writeVisitCount(this.storage, next);
  }
}
