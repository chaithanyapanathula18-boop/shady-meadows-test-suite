# Shady Meadows B&B – Test Suite

Automated test suite for [https://automationintesting.online](https://automationintesting.online).

- **Part 1 – API tests:** Karate DSL (Java/Maven)
- **Part 2 – UI tests:** Playwright (TypeScript)

---

## Project Structure

```
shady-meadows-test-suite/
├── karate/                              # API automation (Karate DSL)
│   ├── pom.xml
│   └── src/test/
│       ├── java/runners/TestRunner.java
│       └── resources/
│           ├── karate-config.js         # Environment-aware config
│           └── features/
│               ├── branding.feature
│               ├── rooms.feature
│               ├── booking.feature
│               ├── auth.feature         # Authentication API tests
│               └── health.feature       # Health & response validation
├── playwright/                          # UI automation (Playwright)
│   ├── playwright.config.ts             # Multi-env, multi-browser config
│   ├── package.json
│   ├── tsconfig.json
│   └── tests/
│       ├── pages/                       # Page Object Model
│       │   ├── BasePage.ts
│       │   ├── HomePage.ts
│       │   ├── LoginPage.ts
│       │   ├── AdminPage.ts
│       │   └── index.ts
│       ├── fixtures/                    # Test data & constants
│       │   └── test-data.ts
│       ├── homepage.spec.ts
│       └── admin.spec.ts
├── .github/workflows/test.yml           # CI/CD pipeline
└── README.md
```

---

## Patterns Used

- **Page Object Model** — UI locators and actions live in `tests/pages/` (`HomePage`, `LoginPage`, `AdminPage`), all extending a shared `BasePage`. Keeps the spec files clean.
- **Test Data Fixtures** — credentials, form data, and expected values are in `tests/fixtures/test-data.ts` so they're easy to update in one place.
- **Environment Switching** — both suites support pointing at different environments:

```bash
# Playwright
BASE_URL=https://staging.example.com npm test

# Karate
mvn test -Dkarate.env=staging
mvn test -Dkarate.env=local
mvn test                          # defaults to prod
```

---

## Prerequisites

| Tool         | Version  |
|-------------|----------|
| Java        | 11+      |
| Maven       | 3.8+     |
| Node.js     | 18+      |
| npm         | 9+       |

---

## Part 1 – Running Karate API Tests

```bash
cd karate
mvn test
```

### View the Report

```bash
open karate/target/karate-reports/karate-summary.html     # macOS
xdg-open karate/target/karate-reports/karate-summary.html  # Linux
```

### What is tested

| Feature File       | Scenarios                                                                 |
|--------------------|---------------------------------------------------------------------------|
| `branding.feature` | Brand name verification; email regex validation; Content-Type header check |
| `rooms.feature`    | Non-empty room array; price > 0 for all rooms; required field types |
| `booking.feature`  | Dynamic room ID booking; booking response structure; missing field error handling |
| `auth.feature`     | Valid login returns token; invalid login rejected; empty body error |
| `health.feature`   | Response time < 5s; 404 on unknown endpoints; Content-Type validation; booking structure |

---

## Part 2 – Running Playwright UI Tests

```bash
cd playwright
npm install
npx playwright install --with-deps
npm test
```

### Available Scripts

| Script             | Description                          |
|--------------------|--------------------------------------|
| `npm test`         | Run all tests (Chromium + Firefox + Mobile) |
| `npm run test:chromium` | Run on Chromium only             |
| `npm run test:firefox`  | Run on Firefox only              |
| `npm run test:mobile`   | Run on Mobile Chrome (Pixel 5)   |
| `npm run test:headed`   | Run with browser visible         |
| `npm run test:debug`    | Run in debug mode                |
| `npm run test:homepage` | Run homepage tests only          |
| `npm run test:admin`    | Run admin tests only             |
| `npm run test:ci`       | Run in CI mode (retries, JUnit report) |
| `npm run test:report`   | Open last HTML report            |

### What is tested

| Spec File            | Tests                                                                                    |
|----------------------|------------------------------------------------------------------------------------------|
| `homepage.spec.ts`   | Contact form visibility; form submission with valid data; empty submission validation; invalid email rejection; room cards rendered; Book Now links; page branding |
| `admin.spec.ts`      | Login redirect to dashboard; logout flow; wrong credentials rejected; navigation links present; rooms listing; messages page; unauthenticated redirect; login form retry |

---

## CI/CD Integration

A GitHub Actions workflow is included at `.github/workflows/test.yml`.

### How it works

1. **On every push or pull request to `main`**, both suites run automatically.
2. **Karate** runs via Maven on a Java 11 runner.
3. **Playwright** runs on a Node 18 runner with Chromium and Firefox.
4. **Test reports are uploaded as artifacts** (retained 7 days) and can be downloaded from the GitHub Actions run page.

---

## Bugs Observed

| # | Area         | Description                                                                                           | Severity |
|---|--------------|-------------------------------------------------------------------------------------------------------|----------|
| 1 | Booking API  | The POST `/booking/` endpoint occasionally returns `500` when checkin/checkout dates overlap with an existing booking, rather than a descriptive `409 Conflict` response. | Medium   |
| 2 | Homepage UI  | The "Book this room" button is rendered inside a collapsed accordion on mobile viewports — it is not visible without user interaction, which may be an accessibility concern. | Low      |
| 3 | Admin Portal | The admin login form does not show any error message when invalid credentials are submitted — the page simply reloads silently, giving no feedback to the user. | Medium   |
| 4 | Booking API  | The `phone` field in the booking payload is not validated server-side — non-numeric or empty strings are accepted without error. | Low      |

---

## Approach

### Karate (API)
Tests are designed to be self-contained — for example, the booking tests fetch a real `roomid` from `/room/` before creating a booking, so there's no dependency on pre-seeded data. The config supports switching environments via `-Dkarate.env`, and Karate's built-in matchers (`#regex`, `#number`, etc.) handle schema validation without extra libraries.

### Playwright (UI)
Tests use the Page Object Model to keep locators separate from test logic. Locators prefer `getByRole` and `getByText` over CSS selectors since they're less likely to break. The suite runs on Chromium, Firefox, and Mobile Chrome — admin tests are skipped on mobile since the dashboard isn't responsive (documented in bugs). Screenshots and traces are captured on failure, and there's retry support (1 local, 2 in CI) to deal with the occasional flaky network call.
