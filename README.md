# QA Bootcamp Starter

## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone <repo-url>
   cd qa-bootcamp-week2-starter
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   `.env` already contains the Toolshop website URL (`TOOLSHOP_URL`) and the Toolshop API URL (`TOOLSHOP_API_URL`).

5. Check that your setup works:

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

> **Warning:** never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## Folders

| Folder     | What it is for |
|------------|----------------|
| `tests/`   | Your Playwright tests. It is empty for now; you will add tests during the week. |
| `scripts/` | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |
| `Page/TC-03-sort-by-price.ts` | It's a page object model, that has methods and locators used to create a test that checks the sort by price.|
| `tests/smoke.spec.ts` | It checks the live site ToolShop loads correctly. |
| `tests/TC-01-API-Search-by-name.spec.ts` | It's an API test that checks the search name is not case sensitive and every result name contains the search term |
| `tests/TC-03-sort-by-price.spec.ts` | It's an UI test that checks the first products returns the cheapest one. |
| `tests/TC-0-sort-byprice.spec.ts` | It's an UI test that checks the first product returns the expensive product. |
| `tests/TC-06-no-match-empty-list.spec.ts` | It's an API test that checks a no match search returns an empty list without errors. That is 200 response code. |

## How to run in 3 steps.
1. `npm install` - it installs the dependency.
2. `npx playwright install chromium`
3. `npx playwright test` it runs the playwright tests in `test/`


## What suite does not cover
1. TC-08 Search `hammer`, apply a filter, sort by price: all three stay applied 
2. TC-09 -An out-of-stock product is hidden or has its quantity control disabled 

- `npm run check`: checks your `.env` and that you can reach the Toolshop API.
- `npm test`: runs the Playwright tests in `tests/`.
