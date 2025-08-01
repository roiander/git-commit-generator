import * as dotenv from 'dotenv';
import { Command } from 'commander';
import { generateCommitMessage } from './generators/messageGenerator'; // Placeholder
import { analyzeChanges } from './analyzers/changeAnalyzer'; // Placeholder
import { loadConfig } from './config/config';
import simpleGit from 'simple-git';
dotenv.config();

const program = new Command();

program
  .name('gcm')
  .description('Git Commit Message Generator')
  .version('1.0.0');

program
  .action(async () => {
    const config = await loadConfig();
    if (program.opts().ai && config.ai) {
      config.ai.enabled = true;
    }
    const changes = await analyzeChanges();
    const message = await generateCommitMessage(changes, config);
    console.log(message);
  });

program
  .option('--commit', 'Generate and commit automatically')
  .option('--interactive', 'Interactive mode with options')
  .option('--ai', 'Use AI to enhance commit message (requires API key)');

program.parse(process.argv);

(async () => {
  const options = program.opts();
  if (options.commit) {
    const config = await loadConfig();
    // Enable AI if --ai flag is used
    if (options.ai && config.ai) {
      config.ai.enabled = true;
    }
    const changes = await analyzeChanges();
    const message = await generateCommitMessage(changes, config);
    const git = simpleGit();
    await git.commit(message);
    console.log(`Committed with message: ${message}`);
  } else if (options.interactive) {
    // TODO: Implement interactive mode, perhaps using prompts
    console.log('Interactive mode not yet implemented');
  }
})();