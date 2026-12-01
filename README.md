<<<<<<< HEAD
# Playwright Automation – Sign Up, OTP & Onboarding

Playwright Test framework (JavaScript + Page Object Model) covering:

**Login → Sign Up → Email OTP Verification → First Onboarding Screen**

## Project Structure

```text
playwright-automation/
├── src/
│   ├── config/          # Environment configuration
│   ├── fixtures/        # Playwright test fixtures (page objects)
│   ├── locators/        # Selectors per page
│   ├── pages/           # Page Object classes
│   ├── test-data/       # Reusable / generated test data
│   └── utils/otp/       # Email OTP retrieval utilities
├── tests/smoke/         # Smoke tests
├── .env                 # Local secrets (not committed)
├── playwright.config.js
└── package.json
```

## Prerequisites

- Node.js 18+
- A reachable application URL (`BASE_URL`)
- An email provider for OTP retrieval (see below)

## Setup

1. Install dependencies:

```bash
npm install
npx playwright install chromium
```

2. Copy and configure environment variables in `.env`:

```env
BASE_URL=https://your-app.example.com
EMAIL_SERVICE=mailslurp
MAILSLURP_API_KEY=your_api_key
TEST_FULL_NAME=Test User
TEST_PASSWORD=Test@Password123
```

3. Update locators in `src/locators/` to match your application DOM.

## Email / OTP Services

Set `EMAIL_SERVICE` to one of:

| Service   | Use case | Required `.env` keys |
|-----------|----------|----------------------|
| `mailslurp` | Unique inbox per test run (recommended) | `MAILSLURP_API_KEY` |
| `mailosaur` | Catch-all addresses on a Mailosaur server | `MAILOSAUR_API_KEY`, `MAILOSAUR_SERVER_ID` |
| `imap`      | Gmail/Outlook with plus-addressing | `EMAIL_USERNAME`, `EMAIL_PASSWORD`, `EMAIL_IMAP_HOST` |

OTP is extracted dynamically using `OTP_REGEX` (default: 6-digit code). Do **not** hardcode OTP values.

### Using Gmail for sign up

1. Turn on **2-Step Verification** for your Google account.
2. Create an **App Password**: Google Account → Security → App passwords → generate one for “Mail”.
3. Set these in `.env`:

```env
EMAIL_SERVICE=imap
EMAIL_USERNAME=yourname@gmail.com
EMAIL_PASSWORD=your_16_char_app_password
EMAIL_IMAP_HOST=imap.gmail.com
EMAIL_IMAP_PORT=993
```

4. Choose how sign-up email is picked:
   - **Fixed Gmail pool** – set `TEST_EMAILS` as a comma-separated list. One address is used per test run (rotates automatically).
   - **Single fixed Gmail** – set `TEST_EMAIL=yourname@gmail.com`.
   - **Unique per run** – leave both empty; uses Gmail plus-addressing with `EMAIL_USERNAME`.

Use a Gmail **App Password** in `EMAIL_PASSWORD` if IMAP login fails with your normal password (Google requires 2-Step Verification + App Password for IMAP).

## Run Tests

```bash
# All tests
npm test

# Smoke suite only
npm run test:smoke

# Headed / debug
npm run test:headed
npm run test:debug

# HTML report
npm run report
```

## Smoke Test Flow

```text
Open Login → Verify Login Page → Click Sign Up → Verify Sign Up Page
→ Enter Full Name / Email / Password → Submit Sign Up → Verify OTP Screen
→ Retrieve OTP from Email → Enter OTP → Click Verify → Verify OTP Success
→ Verify First Onboarding Screen → STOP
```

## Extending the Framework

- Add new locators under `src/locators/`
- Add page objects under `src/pages/`
- Register fixtures in `src/fixtures/test.fixtures.js`
- Add onboarding step 2+ tests without changing existing architecture

## Configuration

`playwright.config.js` includes:

- `BASE_URL` from `.env`
- Chromium browser
- 180s test timeout / 15s expect timeout
- HTML report
- Screenshot, trace, and video on failure
=======
# Stamps
>>>>>>> 8801e7a7eb09620e67109f724ca914f6d7183bf8
