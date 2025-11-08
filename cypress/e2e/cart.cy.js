describe('Funcionalidade: Carrinho', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
    cy.login();
  })
  
  it('Adicionar 1 produto ao carrinho o contador do carrinho deve representar a quantidade', () => {
    cy.addToCart(1);
    cy.get('.shopping_cart_badge').should('have.text', 1);
  })

  it('Adicionar 2 produtos ao carrinho, o contador do carrinho deve representar a quantidade', () => {
    cy.addToCart(2);
    cy.get('.shopping_cart_badge').should('have.text', 2);
  })

  it('Ao adicionar 2 produtos ao carrinho e remover um, o carrinho deve contabilizar um produto', () => {
    cy.addToCart(2);
    cy.get('.shopping_cart_badge').should('have.text', 2);

    cy.get('.shopping_cart_link').click();
    cy.get('button').contains('Remove').click();

    cy.get('.shopping_cart_badge').should('have.text', 1);
  })

  it('Ao adicionar 2 produtos ao carrinho e visualizá-lo, os itens devem estar presentes', () => {
    cy.addToCart(2);
    cy.get('.shopping_cart_link').click();
    cy.get('.cart_item').should('have.length', 2);
  })
})