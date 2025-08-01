import { Analysis } from '../analyzers/changeAnalyzer';
import { Config } from '../config/config';
import OpenAI from 'openai';

export async function generateCommitMessage(analysis: Analysis, config: Config): Promise<string> {
  const { detectedType, scope, description } = analysis;
  let finalDescription = description;

  if (config.ai?.enabled && config.ai.apiKey) {
    try {
      const openai = new OpenAI({ apiKey: config.ai.apiKey });
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'Generate a concise commit message description based on the following changes.' },
          { role: 'user', content: `Type: ${detectedType}, Scope: ${scope}, Initial description: ${description}` }
        ],
        max_tokens: 50,
      });
      finalDescription = response.choices[0].message.content?.trim() || description;
    } catch (error) {
      console.error('AI generation failed:', error);
      finalDescription = description;
    }
  }

  const templateKey = detectedType || 'default';
  const template = config.templates?.[templateKey] || '{type}{scoped}: {description}';
  return template
    .replace('{type}', detectedType)
    .replace('{scoped}', scope ? `(${scope})` : '')
    .replace('{scope}', scope || '')
    .replace('{description}', finalDescription);
}

// TODO: Load custom templates from config