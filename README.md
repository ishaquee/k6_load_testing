# k6 Load Testing Suite

A k6-based performance testing project that simulates concurrent load against a REST API, validates CRUD operations under load, and automatically files a Jira issue when performance thresholds are breached.

## What this does

- Runs load test scenarios against [JSONPlaceholder](https://jsonplaceholder.typicode.com) (a public REST API used for testing/prototyping) covering Create, Read, Update, and Delete operations on posts
- Simulates **100 virtual users** over a **30-second** test window
- Integrates with **Jenkins CI** for automated execution as part of a pipeline
- Generates HTML and JSON performance reports after each run
- Automatically creates a **Jira issue** via the Jira REST API when performance thresholds fail, closing the loop between load testing and defect tracking

## Tech stack

- **k6** — load testing engine
- **JavaScript** — test scripts
- **Jenkins** — CI/CD pipeline integration
- **Jira REST API** — automated issue creation on failure

## Project structure

| File | Purpose |
|---|---|
| `createPosts.js` | Load test for POST (create) operations |
| `getPosts.js` | Load test for GET (read) operations |
| `editPosts.js` | Load test for PUT/PATCH (update) operations |
| `deletePosts.js` | Load test for DELETE operations |
| `config.js` | Test configuration — target URL, virtual users, duration, Jira integration settings |
| `Jenkinsfile` | CI pipeline definition for automated execution |

## Setup

1. Install [k6](https://k6.io/docs/get-started/installation/)
2. Clone this repo
3. Set Jira credentials in the environment; never put real credentials in source files:
   ```sh
   export JIRA_USERNAME='your-jira-email'
   export JIRA_API_TOKEN='your-new-jira-api-token'
   ```
4. Run a test:
   ```sh
   k6 run createPosts.js
   ```

The Jira integration reads `JIRA_USERNAME` and `JIRA_API_TOKEN` from k6's `__ENV`. Keep local secret files out of version control; `secrets.js` is gitignored.

## Security incident response

If a credential was ever committed, treat it as compromised and revoke it immediately. Removing a secret from the current files does not remove it from earlier commits; removing it from the commit history requires a coordinated history rewrite and force-push, and existing clones or forks may still retain the old commit.

## Note

This project targets a public test API (JSONPlaceholder) for demonstration purposes — the same load testing and CI/Jira-integration pattern is built to be reusable against any REST API by updating the configuration.
