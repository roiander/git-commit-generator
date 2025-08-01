import { analyzeChanges, Analysis } from '../src/analyzers/changeAnalyzer';
import simpleGit from 'simple-git';

jest.mock('simple-git');

const mockSimpleGit = simpleGit as jest.Mock;
const mockStatus = jest.fn();

beforeEach(() => {
  mockSimpleGit.mockReturnValue({ status: mockStatus });
  mockStatus.mockResolvedValue({ created: [], modified: [], deleted: [] });
});

describe('analyzeChanges', () => {
  it('should detect docs type for README changes', async () => {
    mockStatus.mockResolvedValue({ created: [], modified: ['README.md'], deleted: [] });
    const result: Analysis = await analyzeChanges();
    expect(result.detectedType).toBe('docs');
  });

  it('should detect feat for new src files', async () => {
    mockStatus.mockResolvedValue({ created: ['src/newfile.ts'], modified: [], deleted: [] });
    const result: Analysis = await analyzeChanges();
    expect(result.detectedType).toBe('feat');
  });
});