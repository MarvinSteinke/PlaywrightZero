import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import type { Reporter } from '@playwright/test/reporter';

type PlaywrightRunReporterOptions = {
  runDirectory: string;
};

function formatTimestamp(date: Date): string {
  const datePart = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('');
  const timePart = [
    String(date.getHours()).padStart(2, '0'),
    String(date.getMinutes()).padStart(2, '0'),
    String(date.getSeconds()).padStart(2, '0'),
  ].join('-');

  return `${datePart}_${timePart}`;
}

export function getPlaywrightRunDirectory(rootDirectory: string): string {
  const runsDirectory = path.resolve(rootDirectory, 'Playwright-Runs');
  return path.join(runsDirectory, `${formatTimestamp(new Date())}-${randomUUID()}`);
}

function createPlaywrightRunDirectory(runDirectory: string): void {
  const runsDirectory = path.dirname(runDirectory);

  try {
    mkdirSync(runsDirectory, { recursive: true });
    mkdirSync(runDirectory);
  } catch (error) {
    process.stderr.write(`Could not create Playwright run folder "${runDirectory}": ${String(error)}\n`);
    throw error;
  }
}

class PlaywrightRunReporter implements Reporter {
  constructor(private readonly options: PlaywrightRunReporterOptions) {}

  onBegin(): void {
    createPlaywrightRunDirectory(this.options.runDirectory);
  }
}

export default PlaywrightRunReporter;
