import { generateCommitMessage } from '../src/generators/messageGenerator';
import { Analysis } from '../src/analyzers/changeAnalyzer';
import { Config } from '../src/config/config';

describe('generateCommitMessage', () => {
  const mockAnalysis: Analysis = {
    changes: [],
    detectedType: 'feat',
    scope: 'ui',
    description: 'add button',
  };

  it('should use default template', () => {
    const config: Config = { templates: {} };
    const message = generateCommitMessage(mockAnalysis, config);
    expect(message).toBe('feat(ui): add button');
  });

  it('should use custom template', () => {
    const config: Config = {
      templates: { feat: '{type} - {description} ({scope})' },
    };
    const message = generateCommitMessage(mockAnalysis, config);
    expect(message).toBe('feat - add button (ui)');
  });
});