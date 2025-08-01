import { cosmiconfig } from 'cosmiconfig';

export interface Config {
  convention?: string;
  language?: string;
  scopes?: string[];
  types?: { [key: string]: string };
  templates?: { [key: string]: string };
  ai?: { enabled: boolean; provider: string; apiKey: string };
}

const explorer = cosmiconfig('gitmsg');

export async function loadConfig(): Promise<Config> {
  const result = await explorer.search();
  const config = result ? result.config : getDefaultConfig();
  if (process.env.OPENAI_API_KEY) {
    config.ai.apiKey = process.env.OPENAI_API_KEY;
  }
  return config;
}

function getDefaultConfig(): Config {
  return {
    convention: 'conventional',
    language: 'en',
    scopes: ['ui', 'api', 'auth', 'db'],
    types: {
      feat: 'new feature',
      fix: 'bug fix',
      docs: 'documentation',
      style: 'formatting changes',
      refactor: 'code refactoring',
      test: 'adding tests',
      chore: 'maintenance'
    },
    templates: {
      default: '{type}{scope}: {description}'
    },
    ai: { enabled: false, provider: 'openai', apiKey: '' }
  };
}