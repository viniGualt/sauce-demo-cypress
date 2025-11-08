// Comando de login para se utilizar nos testes
Cypress.Commands.add("login", (user = "standard_user", password = "secret_sauce") => {
    cy.get("#user-name").type(user);
    cy.get("#password").type(password);
    cy.get("#login-button").click();
})

Cypress.Commands.add("addToCart", (quantity) => {
    for(var i = 0; i < quantity; i++) {
      cy.get('button').contains('Add to cart').click();
    }
})

Cypress.Commands.add("endCart", (firstName = 'Teste', lastname = 'Da Silva Pix Junior', zipcode = '17525-181') => {
cy.get('input#first-name').type(firstName);
    cy.get('input#last-name').type(lastname);
    cy.get('input#postal-code').type(zipcode);
    cy.get('input#continue').click();
})


// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })