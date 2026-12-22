import { describe, expect, it } from 'vitest';
import en from '@/shared/i18n/locales/en.json';
import { TASKS } from './tasks';

/** Resolves a dot path (e.g. "guide.tasks.sell.title") in en.json. */
function lookup(path: string): unknown {
  return path.split('.').reduce<unknown>(
    (node, key) => (node && typeof node === 'object' ? (node as Record<string, unknown>)[key] : undefined),
    en,
  );
}

/** Every guide.* key the page and task model reference (UI chrome + each task's title/steps/warnings). */
function modelKeys(): string[] {
  const keys = [
    'guide.title', 'guide.subtitle', 'guide.sections.daily', 'guide.sections.owner',
    'guide.who.me', 'guide.who.owner', 'guide.who.app', 'guide.who.partner',
    'guide.stepOf', 'guide.back', 'guide.next', 'guide.open', 'guide.close',
  ];
  for (const task of TASKS) {
    keys.push(`guide.tasks.${task.key}.title`);
    task.steps.forEach((step, i) => {
      keys.push(`guide.tasks.${task.key}.s${i + 1}`);
      if (step.warn) keys.push(`guide.tasks.${task.key}.w${i + 1}`);
    });
  }
  return keys;
}

/** Flattens a nested locale object into dot-joined leaf paths. */
function leafKeys(node: Record<string, unknown>, prefix = 'guide'): string[] {
  return Object.entries(node).flatMap(([key, value]) =>
    value && typeof value === 'object'
      ? leafKeys(value as Record<string, unknown>, `${prefix}.${key}`)
      : [`${prefix}.${key}`],
  );
}

/** App routes the guide may link to (mirrors client/src/app/routes/index.tsx). */
const VALID_ROUTES = new Set([
  '/sell', '/items', '/customers', '/sales', '/batches', '/purchases/walk-in',
  '/partners', '/transfers/new', '/stock-counts', '/close-day', '/expenses',
  '/suppliers', '/investors', '/reports/profit',
]);

describe('guide tasks', () => {
  it('has a non-empty English string for every key the page needs', () => {
    for (const key of modelKeys()) {
      const value = lookup(key);
      expect(typeof value, key).toBe('string');
      expect((value as string).trim().length, key).toBeGreaterThan(0);
    }
  });

  it('leaves no guide.* key in en.json unused', () => {
    const actual = leafKeys(en.guide as Record<string, unknown>).sort();
    expect(actual).toEqual([...new Set(modelKeys())].sort());
  });

  it('points every task at a route that exists', () => {
    for (const task of TASKS) {
      expect(VALID_ROUTES.has(task.link), task.key).toBe(true);
    }
  });

  it('keeps cost and profit out of seller (daily) task text', () => {
    const forbidden = /\b(cost|profit)\b/i;
    const tasks = en.guide.tasks as Record<string, Record<string, string>>;
    for (const task of TASKS.filter((t) => t.section === 'daily')) {
      for (const [field, text] of Object.entries(tasks[task.key])) {
        expect(forbidden.test(text), `${task.key}.${field}`).toBe(false);
      }
    }
  });
});
