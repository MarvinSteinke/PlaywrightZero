import { mkdirSync } from 'node:fs';
import path from 'node:path';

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

export function createPlaywrightRunDirectory(rootDirectory: string): string {
  const runsDirectory = path.resolve(rootDirectory, 'Playwright-Runs');

  try {
    mkdirSync(runsDirectory, { recursive: true });
  } catch (error) {
    process.stderr.write(`Could not create Playwright runs folder "${runsDirectory}": ${String(error)}\n`);
    throw error;
  }

  const timestamp = formatTimestamp(new Date());
  let destinationPath = path.join(runsDirectory, timestamp);
  let suffix = 1;

  while (true) {
    try {
      mkdirSync(destinationPath);
      return destinationPath;
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === 'EEXIST') {
        destinationPath = path.join(
          runsDirectory,
          `${timestamp}-${String(suffix).padStart(2, '0')}`,
        );
        suffix += 1;
        continue;
      }
      process.stderr.write(`Could not create Playwright run folder "${destinationPath}": ${String(error)}\n`);
      throw error;
    }
  }
}
