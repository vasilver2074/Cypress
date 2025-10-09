export class HomePage {

  goToPlaywrightPage() {
     cy.visit("https://playwright.dev/");
  }

  goToSaucedemoPage() {
    cy.visit("https://www.saucedemo.com/");
  }
  
  getPlaywrightLogo(logoText) {
    cy.get(".navbar__title")
      .should("exist")
      .should("be.visible")
      .should("have.text", logoText);
  }

  getDocsNavigationTab(docsText, hrefLink) {
    cy.get('.theme-layout-navbar-left > [href="/docs/intro"]')
    .should("exist")
    .should("be.visible")
    .should("have.text", docsText)
    .should("have.attr", hrefLink);
  }

  getApiNavigationTab(apiText, hrefLink) {
    cy.get('[href="/docs/api/class-playwright"]')
    .should("exist")
    .should("be.visible")
    .should("have.text", apiText)
    .should("have.attr", hrefLink);
  }
}

export const homePage = new HomePage();
