# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.5.2](https://github.com/HandoverKey/HandoverKey/compare/v1.5.1...v1.5.2) (2026-12-08)


### Bug Fixes

* **api:** add ioredis, which BullMQ 6 no longer installs ([7ed3536](https://github.com/HandoverKey/HandoverKey/commit/7ed35360cf851490f0da1037f1f04ed82b69af30))
* **api:** import URL from node:url instead of a lint-disable the hook removes ([9c185b1](https://github.com/HandoverKey/HandoverKey/commit/9c185b12f761bc99f9751bc5320bfd92ed1f5eff))
* **deps:** replace ts-node-dev with tsx ([7a1bf65](https://github.com/HandoverKey/HandoverKey/commit/7a1bf65cd1f9f42ac73ebef289d0eee309b5bec9))
* **deps:** resolve the 8 Dependabot alerts ([f8843ff](https://github.com/HandoverKey/HandoverKey/commit/f8843ff69e79880c99da60cd7288e1f1f5a02bf6))
* **security:** resolve CodeQL alerts in sanitizers, vault modal and stale workflow ([25c7cb0](https://github.com/HandoverKey/HandoverKey/commit/25c7cb0bbc840c5f6a0da6c1ef72ba6a377896ee))

## [1.5.1](https://github.com/HandoverKey/HandoverKey/compare/v1.5.0...v1.5.1) (2026-09-12)


### Bug Fixes

* **security:** upgrade astro to patch critical XSS vulnerability ([#336](https://github.com/HandoverKey/HandoverKey/issues/336)) ([6b7319a](https://github.com/HandoverKey/HandoverKey/commit/6b7319a1ac855377ee17f537633ffa7d94bf9b25))

## [1.5.0](https://github.com/HandoverKey/HandoverKey/compare/v1.4.3...v1.5.0) (2026-07-25)


### Features

* docs site, legal pages, password visibility, and pre-launch polish ([7eac992](https://github.com/HandoverKey/HandoverKey/commit/7eac9922958935780400ce61f5eadd4fa2b238b7))
* **docs:** add shared favicon from main app ([b9075a0](https://github.com/HandoverKey/HandoverKey/commit/b9075a03d8d1b23dd5e3e34e6d614f51f51daaea))
* link docs and main app to each other ([23d1434](https://github.com/HandoverKey/HandoverKey/commit/23d143485c6efd1f6f4b103ef3274cea07eb4f44))


### Bug Fixes

* **docs:** favicon expects string path not object in Starlight 0.32 ([f0ef03f](https://github.com/HandoverKey/HandoverKey/commit/f0ef03f007546ad1e39b0528ecea3a19a0bfe1ea))
* **docs:** scope Vercel build to docs workspace from monorepo root ([f385345](https://github.com/HandoverKey/HandoverKey/commit/f385345345528c0afe3d96e039a33437d54b1cc7))
* **docs:** set Vercel output directory and build command for Astro ([b9552e1](https://github.com/HandoverKey/HandoverKey/commit/b9552e1288c46f21977d186440a2d59ef6046108))
* **docs:** simplify Vercel config — Root Directory must be apps/docs ([e2e08ab](https://github.com/HandoverKey/HandoverKey/commit/e2e08abacaba55ba3fb52453061ee8090b8749ae))
* **web:** add EyeIcon and EyeSlashIcon to heroicons test mocks ([67cad0a](https://github.com/HandoverKey/HandoverKey/commit/67cad0acd973e7820c4fcccf1b6d67d7ffd22f94))
* **web:** update auth tests for password visibility toggle and T&C checkbox ([c531905](https://github.com/HandoverKey/HandoverKey/commit/c53190525c85e750d19cba2fe51db915efb8ca41))

## [1.4.3](https://github.com/HandoverKey/HandoverKey/compare/v1.4.2...v1.4.3) (2026-07-08)


### Bug Fixes

* **ci:** sync lock file and fix prettier formatting ([90cd643](https://github.com/HandoverKey/HandoverKey/commit/90cd64320c7baa487625899c67b52a8c82f8e2bf))

## [1.4.2](https://github.com/HandoverKey/HandoverKey/compare/v1.4.1...v1.4.2) (2026-07-08)


### Bug Fixes

* **deploy:** apply DB migrations on API container startup ([df3dbbb](https://github.com/HandoverKey/HandoverKey/commit/df3dbbb10046242969b130ff9afefbf7eec6b61a))

## [1.4.1](https://github.com/HandoverKey/HandoverKey/compare/v1.4.0...v1.4.1) (2026-07-05)


### Bug Fixes

* harden auth flows and fix handover, crypto, and inactivity bugs ([3b3715a](https://github.com/HandoverKey/HandoverKey/commit/3b3715a7aa59e330cb9c4221240c4ece02f8fb11))

## [1.4.0](https://github.com/HandoverKey/HandoverKey/compare/v1.3.0...v1.4.0) (2026-06-27)


### Features

* **web:** redesign landing page — warm, trustworthy, illustration-driven ([#280](https://github.com/HandoverKey/HandoverKey/issues/280)) ([47d1334](https://github.com/HandoverKey/HandoverKey/commit/47d13346d894b187a675dbc0ac4dce37e8fbc9d9))
* **web:** richer landing page explainer + brand PNG icons ([#283](https://github.com/HandoverKey/HandoverKey/issues/283)) ([eed1079](https://github.com/HandoverKey/HandoverKey/commit/eed10797de9e6161b5638432893317a419efe4e3))

## [1.3.0](https://github.com/HandoverKey/HandoverKey/compare/v1.2.0...v1.3.0) (2026-06-12)


### Features

* trust UX & accessibility ([#261](https://github.com/HandoverKey/HandoverKey/issues/261)) ([ce805e0](https://github.com/HandoverKey/HandoverKey/commit/ce805e0ca744bc4f45a7baa36e83e9a154d0f261))


### Bug Fixes

* close critical zero-knowledge & dead-man's-switch trust gaps ([#258](https://github.com/HandoverKey/HandoverKey/issues/258)) ([c5e7956](https://github.com/HandoverKey/HandoverKey/commit/c5e79565bc3c83b608e7843bdab9f3b83e4f7a43))
* consolidate migrations & make horizontal scaling safe ([#259](https://github.com/HandoverKey/HandoverKey/issues/259)) ([8a42a78](https://github.com/HandoverKey/HandoverKey/commit/8a42a7821a432c497a40e69fa6ddc56ff137512c))
* harden sessions, refresh tokens & pause limits ([#260](https://github.com/HandoverKey/HandoverKey/issues/260)) ([eba8eae](https://github.com/HandoverKey/HandoverKey/commit/eba8eae37199df13165b9cc45da24ec18de144ca))

## [1.2.0](https://github.com/HandoverKey/HandoverKey/compare/v1.1.3...v1.2.0) (2026-05-02)


### Features

* add pricing, waitlist, Stripe billing, and tier-based gating ([#245](https://github.com/HandoverKey/HandoverKey/issues/245)) ([6758b1f](https://github.com/HandoverKey/HandoverKey/commit/6758b1ff90c02b20c37f11dcf7deb1b4d1bbc4ef))
* UI polish accessibility ([#250](https://github.com/HandoverKey/HandoverKey/issues/250)) ([0fc2c44](https://github.com/HandoverKey/HandoverKey/commit/0fc2c4479b5a2f960f27a12edbce4c0601f2e11c))
* **web:** add dark mode, skeleton loaders, and accessibility improvements ([#248](https://github.com/HandoverKey/HandoverKey/issues/248)) ([8ae8406](https://github.com/HandoverKey/HandoverKey/commit/8ae8406cce7ee270682cb70851697a4ae667ddd8))

## [1.1.3](https://github.com/HandoverKey/HandoverKey/compare/v1.1.2...v1.1.3) (2026-04-20)


### Bug Fixes

* admin panel nav visibility, audit trail, and activity display ([#234](https://github.com/HandoverKey/HandoverKey/issues/234)) ([be2d43e](https://github.com/HandoverKey/HandoverKey/commit/be2d43ef1f27441180836a902512e63f6e9c6bff))
* resolve Redis initialization race condition on startup ([#232](https://github.com/HandoverKey/HandoverKey/issues/232)) ([962cb7b](https://github.com/HandoverKey/HandoverKey/commit/962cb7b7230c07d17dc2daa91199e255c71b405b))

## [1.1.2](https://github.com/HandoverKey/HandoverKey/compare/v1.1.1...v1.1.2) (2026-04-20)


### Bug Fixes

* exclude release-please files from prettier checks ([#230](https://github.com/HandoverKey/HandoverKey/issues/230)) ([8542e88](https://github.com/HandoverKey/HandoverKey/commit/8542e88dc8830dd144d8fd9b68bd0cb3e6a5c36d))

## [1.1.1](https://github.com/HandoverKey/HandoverKey/compare/v1.1.0...v1.1.1) (2026-04-20)


### Bug Fixes

* auto-include www variant in CORS allowed origins ([#228](https://github.com/HandoverKey/HandoverKey/issues/228)) ([1e8b63c](https://github.com/HandoverKey/HandoverKey/commit/1e8b63c51600c2150a820d00cffcaaeb39cfbe1b))

## [1.1.0](https://github.com/HandoverKey/HandoverKey/compare/v1.0.0...v1.1.0) (2026-04-20)

### Features

- add FAQ section, handover routes, and onboarding checklist ([#222](https://github.com/HandoverKey/HandoverKey/issues/222)) ([f94cbaf](https://github.com/HandoverKey/HandoverKey/commit/f94cbaf0abcddfc936752da83d9e8497c257ffe8))

### Bug Fixes

- improve UX across auth, vault, and successor flows ([#223](https://github.com/HandoverKey/HandoverKey/issues/223)) ([bac8cb1](https://github.com/HandoverKey/HandoverKey/commit/bac8cb14216ed9daa8ca324c1910bae066a38c84))
- resolve all Dependabot security vulnerabilities ([#226](https://github.com/HandoverKey/HandoverKey/issues/226)) ([e12c7e6](https://github.com/HandoverKey/HandoverKey/commit/e12c7e681ffbf3678bc72b062e92bd5212ff0d16))

## [1.0.0] - 2026-04-20

### Added

- **Core Platform**
  - Zero-knowledge encryption architecture using Web Crypto API (AES-256-GCM)
  - Dead man's switch functionality with configurable inactivity periods
  - Multi-party handover using Shamir's Secret Sharing
  - Secure vault for storing passwords, documents, and notes

- **Frontend (`apps/web`)**
  - React 19 + Vite SPA with Tailwind CSS
  - Dashboard, vault management, activity logs, and settings pages
  - Successor assignment UI with per-entry access controls
  - Admin dashboard for platform-level operational metrics
  - Route-level code splitting with React.lazy
  - SEO meta tags and conditional Vercel Analytics

- **Backend (`apps/api`)**
  - Express 5 REST API with Node.js 22
  - PostgreSQL 16 with Kysely for type-safe queries
  - Redis 7 integration for job queues (BullMQ) and rate limiting
  - Structured logging (Pino) and Prometheus metrics
  - End-to-end TOTP 2FA with recovery codes
  - Vault export/import for encrypted backup portability
  - Realtime WebSocket notifications with authenticated user-scoped broadcasts
  - Handover orchestration with successor response processing
  - Redis-backed rate limiting in production via rate-limit-redis
  - OpenAPI 3.1 specification (`docs/openapi.yaml`)

- **Security**
  - httpOnly cookie-based JWT authentication
  - CORS origin allowlist enforcement
  - Zod-based environment variable validation at startup
  - Input sanitization with prototype pollution protection
  - Helmet.js security headers
  - Admin role enforcement via email allowlist
  - Secure public check-in link validation

- **Infrastructure**
  - Turborepo monorepo with npm workspaces
  - Docker Compose setup for local development and production
  - GitHub Actions CI/CD pipeline (lint, build, test, Docker, release)
  - Husky + lint-staged + commitlint for commit quality
  - Dependabot for automated dependency updates

- **Testing**
  - API integration tests against real PostgreSQL + Redis
  - Frontend tests with Vitest and @testing-library/react
  - Crypto package with 80% coverage threshold
  - Database package unit tests

- **Documentation**
  - Architecture guide, security model, API reference, deployment guide
  - HTML email templates for notifications
