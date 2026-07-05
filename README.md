# Playwright Automation Framework

A scalable end-to-end test automation framework built with **Playwright**, **TypeScript**, and **Cucumber**, designed for testing modern web applications.

The framework provides both **technical execution reports** for engineers and **business-friendly stakeholder reports** that support release decisions after every test execution.


# Features

* End-to-End UI automation using Playwright
* TypeScript-based architecture
* Behaviour-Driven Development (BDD) using Cucumber
* Dynamic release decision generation after every test run
* Technical HTML reports for QA and developers
* Stakeholder-friendly reports summarizing release readiness
* Authentication testing for applications using Clerk
* Modular and reusable Page Object Model structure
* Cross-browser testing
* Configurable environments
* Easy CI/CD integration

---

# Tech Stack

| Technology              | Purpose                                     |
| ----------------------- | ------------------------------------------- |
| TypeScript              | Test development                            |
| Playwright              | Browser automation                          |
| Cucumber                | BDD scenarios and stakeholder reporting     |
| Node.js                 | Runtime environment                         |
| Clerk                   | Authentication testing                      |
| HTML Reports            | Technical execution reports                 |
| Custom Reporting Script | Automated release recommendation generation |



# Project Structure

```text
project-root
│
├── features/
│   ├── login.feature
│   ├── dashboard.feature
│
├── step-definitions/
│
├── pages/
│
├── helpers/
│
├── utils/
│
├── reports/
│   ├── technical/
│   └── stakeholder/
│
├── scripts/
│   └── generate-release-report.ts
│
├── playwright.config.ts
├── cucumber.js
└── package.json


# Framework Architecture


Feature Files
      │
      ▼
Step Definitions
      │
      ▼
Page Objects
      │
      ▼
Playwright
      │
      ▼
Test Results
      │
      ▼
Technical Reports
      │
      ▼
Release Decision Script
      │
      ▼
Stakeholder Report


# Reporting Strategy

This framework generates two different reports after execution.

## Technical Report

Designed for QA Engineers and Developers.

Includes:

* Execution summary
* Passed tests
* Failed tests
* Stack traces
* Screenshots 
* Browser information
* Execution duration


## Stakeholder Report

Designed for Product Owners, Project Managers and Business Stakeholders.

Instead of exposing technical implementation details, this report provides a concise summary of:

* Overall execution status
* Test summary
* Number of passed and failed scenarios
* Critical failures
* Functional areas tested
* Release recommendation


# Release Decision Logic

After every execution, a custom TypeScript reporting script analyses the test results and automatically generates a release recommendation.

Possible outcomes include:

* Release Approved
* Release with Known Risks
* Do Not Release


# Authentication

The application uses **Clerk** for authentication.

The framework supports authenticated user flows by automating the Clerk sign-in process before executing protected application tests.


# Generate Reports

Technical report/ Stakeholder report



# Design Principles

This framework was built with the following goals:

* Readability
* Maintainability
* Reusability
* Scalability
* Business-focused reporting
* Separation of technical and business concerns


