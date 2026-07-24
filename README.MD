# Git User Activity CLI

A simple Node.js command-line tool that fetches a GitHub user's recent public activity and summarizes event counts in a readable output.

## Features

- Fetches the latest public events from the GitHub API for a given username
- Groups activity by event type, repository, and action
- Prints a human-readable summary of recent GitHub activity
- Can be installed globally for use as a CLI command

## Requirements

- Node.js 18 or newer (for built-in `fetch` support)

## Installation

From the project folder:

```bash
npm install
```

To install globally and use the CLI from anywhere:

```bash
npm install -g .
```

## Usage

Run the CLI with a GitHub username as the first argument:

```bash
node index.js <github-username>
```

If installed globally:

```bash
github-activity <github-username>
```

## Example

```bash
node index.js octocat
```

Output example:

```text
Output:
- Pushed to the repo octocat/Hello-World to the branch/tag refs/heads/main
- Created a repository at octocat/Hello-World
- Forked to octocat/Hello-World
```

## Notes

- The CLI uses the GitHub public events API: `https://api.github.com/users/{username}/events`
- GitHub API rate limits may apply for unauthenticated requests
- Only public user events are returned

## Project Info

- Entry file: `index.js`
- Package name: `Git_User_Activity_CLI`
- CLI command: `github-activity`

## License

ISC
This Project was made to learn using the Road map of:
https://roadmap.sh/projects/github-user-activity
