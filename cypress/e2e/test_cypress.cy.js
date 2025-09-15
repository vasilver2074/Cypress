/// <reference types="cypress" />
const requiredExample = require("../fixtures/credentials");
import { homePage } from "../pages/homePage";

describe("example to-do app", () => {
  beforeEach(() => {
    //cy.visit('https://playwright.dev/')
    cy.fixture("credentials.json").as("credentials");
  });
});

it("displays Playwright logo", () => {
  cy.visit("https://playwright.dev/");
  homePage.getPlaywrightLogo("Playwright");
});

it("displays Playwright Docs navigation tab", () => {
  cy.visit("https://playwright.dev/");
  homePage.getDocsNavigationTab("Docs", "href");
});

it.only("displays Playwright API navigation tab", () => {
  cy.visit("https://playwright.dev/");
  homePage.getApiNavigationTab("API", "href");
});

it("displays Playwright Node.js navigation tab", () => {
  cy.visit("https://playwright.dev/");
  cy.get(".dropdown > .navbar__link")
    .should("exist")
    .should("be.visible")
    .should("have.text", "Node.js")
    .should("have.attr", "href");
});

it("displays Playwright Community navigation tab", () => {
  cy.visit("https://playwright.dev/");
  cy.get('[href="/community/welcome"]')
    .should("exist")
    .should("be.visible")
    .should("have.text", "Community")
    .should("have.attr", "href");
});

it("displays GitHub link", () => {
  cy.visit("https://playwright.dev/");
  cy.get(".header-github-link")
    .should("exist")
    .should("be.visible")
    .should("have.attr", "href");
});

it("displays Search field", () => {
  cy.visit("https://playwright.dev/");
  cy.get(".DocSearch-Button-Placeholder")
    .should("exist")
    .should("be.visible")
    .should("have.text", "Search");
});

it("displays Playwright Get started button", () => {
  cy.visit("https://playwright.dev/");
  cy.get(".getStarted_Sjon")
    .should("exist")
    .should("be.visible")
    .should("have.text", "Get started")
    .should("have.attr", "href");
});

it("displays navigation to Get started page", () => {
  cy.visit("https://playwright.dev/");
  cy.get(".getStarted_Sjon").click();
  cy.visit("https://playwright.dev/docs/intro");
  cy.get("h1");
  cy.get('[data-test="error"]')
    .should("be.visible")
    .should("have.text", "Installation");
});

it("secessfyl login", () => {
  cy.visit("https://www.saucedemo.com/");
  cy.fixture("credentials").then((credentials) => {
    cy.get('[data-test="username"]').type(credentials.correct_username);
    cy.get('[data-test="password"]').type(credentials.correct_password);
    cy.get('[data-test="login-button"]').click();
    //cy.visit("https://www.saucedemo.com/__/#/specs/runner?file=cypress/e2e/test_cypress.cy.js");
    cy.get('[data-test="error"]').should("not.exist");
    cy.get('[data-test="title"]')
      .should("exist")
      .should("be.visible")
      .should("have.text", "Products");
  });
});

it("unsecessfyl login (incorrect password)", () => {
  cy.visit("https://www.saucedemo.com/");
  cy.fixture("credentials").then((credentials) => {
    cy.get('[data-test="username"]').type(credentials.correct_username);
    cy.get('[data-test="password"]').type(credentials.incorrect_password);
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should("exist").should("be.visible");
  });
});

it("unsecessfyl login (incorrect username)", () => {
  cy.visit("https://www.saucedemo.com/");
  cy.fixture("credentials").then((credentials) => {
    cy.get('[data-test="username"]').type(credentials.incorrect_username);
    cy.get('[data-test="password"]').type(credentials.correct_password);
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should("exist").should("be.visible");
  });
});

it("unsecessfyl login (incorrect username and incorrect password)", () => {
  cy.visit("https://www.saucedemo.com/");
  cy.fixture("credentials").then((credentials) => {
    cy.get('[data-test="username"]').type(credentials.incorrect_username);
    cy.get('[data-test="password"]').type(credentials.incorrect_password);
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should("exist").should("be.visible");
  });
});
