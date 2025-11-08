describe('Funcionalidade: Checkout', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
    cy.login();
    cy.addToCart(2);
    cy.get('.shopping_cart_link').click();
    cy.get('button').contains('Checkout').click();
  })

  it('Ao preencher com dados válidos deve avançar à página de revisão', () => {
    cy.endCart();
    cy.url().should('include', 'checkout-step-two.html')
    cy.get('.title').should('have.text', 'Checkout: Overview')
  })

  it('Ao não preencher os campos, deve retornar um aviso de preenchimento obrigatório', () => {
    cy.get('input#continue').click();
    cy.get('.error-message-container').find('h3').should('be.visible').and('have.text', 'Error: First Name is required')

    cy.get('input#first-name').type('Teste');
    cy.get('input#continue').click();
    cy.get('h3').should('be.visible').and('have.text', 'Error: Last Name is required')

    cy.get('input#last-name').type('De Almeida');
    cy.get('input#continue').click();
    cy.get('h3').should('be.visible').and('have.text', 'Error: Postal Code is required')
  })

  it('Ao finalizar a compra deve retornar a mensagem "Thank you for your order!"', () => {
    cy.endCart();
    cy.get('button').contains('Finish').click();
    cy.get('.complete-header').should('contain', 'Thank you for your order!');
  })

  it('Ao chegar no checkout e cancelar a compra, deve retornar ao carrinho', () => {
    cy.get('button').contains('Cancel').click();

    cy.get('.title').should('have.text', 'Your Cart')
    cy.url().should('include', 'cart.html')
    cy.get('.cart_item').should('have.length', 2);
  })
})