import simpleGit from 'simple-git';
import * as path from 'path';

export interface Change {
  file: string;
  type: 'added' | 'modified' | 'deleted';
}

export interface Analysis {
  changes: Change[];
  detectedType: string;
  scope: string;
  description: string;
}

export async function analyzeChanges(): Promise<Analysis> {
  const git = simpleGit();
  const status = await git.status();
  const changes: Change[] = [];

  status.created.forEach(file => changes.push({ file, type: 'added' }));
  status.modified.forEach(file => changes.push({ file, type: 'modified' }));
  status.deleted.forEach(file => changes.push({ file, type: 'deleted' }));

  // Simple type detection logic
  let detectedType = 'chore';
  let scope = '';
  let description = 'update files';

  if (changes.some(c => c.file.startsWith('test/') || c.file.endsWith('.test.ts'))) {
    detectedType = 'test';
    scope = 'testing';
    description = 'add or update tests';
  } else if (changes.some(c => c.file.startsWith('docs/') || c.file === 'README.md')) {
    detectedType = 'docs';
    scope = 'documentation';
    description = 'update documentation';
  } else if (changes.some(c => c.file.startsWith('src/') && c.type === 'added')) {
    detectedType = 'feat';
    scope = 'core';
    description = 'add new feature';
  } else if (changes.some(c => c.file.startsWith('src/') && c.type === 'modified')) {
    detectedType = 'fix';
    scope = 'core';
    description = 'fix bug';
  }

  // More sophisticated analysis can be added here

  return { changes, detectedType, scope, description };
}