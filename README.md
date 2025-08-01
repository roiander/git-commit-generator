# Git Commit Message Generator

A CLI tool to automatically generate professional git commit messages based on staged changes, following Conventional Commits.

## Installation

```bash
npm install -g git-commit-message-generator
```

## Usage

Stage your changes:
```bash
git add .
```

Generate and preview message:
```bash
gcm
```

Generate and commit:
```bash
gcm --commit
```

Generate with AI enhancement:
```bash
gcm --commit --ai
```

Interactive mode (WIP):
```bash
gcm --interactive
```

## Configuration

Create `.gitmsg.config.json` in your project root:
```json
{
  "convention": "conventional",
  "language": "en",
  "scopes": ["ui", "api"],
  "types": {
    "feat": "new feature",
    "fix": "bug fix"
  },
  "templates": {
    "default": "{type}{scope}: {description}"
  },
  "ai": {
    "enabled": true,
    "provider": "openai",
    "apiKey": "your-openai-api-key"
  }
}
```

**Note:** For security, it's recommended to set the API key via environment variable `OPENAI_API_KEY` instead of in the config file.

## Development

```bash
npm install
npm run build
npm test
```

## Testing

Uses Jest. Run `npm test`.

## Contributing

Pull requests welcome!