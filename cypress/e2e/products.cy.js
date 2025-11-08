describe('Funcionalidade: Lista de produtos', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
    cy.login();
  })
  
  it('Ao acessar o site, todos os produtos devem ser retornados', () => {
    cy.get("#inventory_container").should('be.visible');
    cy.get(".inventory_item").should('be.visible');
  })

  it('Ao acessar o site e ordenar os produtos de A à Z eles devem retornar em ordem alfabética crescente', () => {
    cy.get('.product_sort_container').select('az')
    //   cy.get('.inventory_item_name').each((item, index, list) => {
    //      if (list == list.sort())
    //        cy.log(item);
    //    })

    cy.get('.product_sort_container').should('contain', 'Name (A to Z)')
    cy.get('.inventory_item_name').first().should('contain', 'Sauce Labs Backpack')
    cy.get("#inventory_container").should('be.visible');
    cy.get(".inventory_item").should('be.visible');
  })

  it('Ao acessar o site e ordenar os produtos de Z à A eles devem retornar em ordem alfabética decrescente', () => {
    cy.get('.product_sort_container').select('za')

    cy.get('.product_sort_container').should('contain', 'Name (Z to A)')
    cy.get('.inventory_item_name').first().should('contain', 'Test.allTheThings() T-Shirt (Red)')
    cy.get("#inventory_container").should('be.visible');
    cy.get(".inventory_item").should('be.visible');
  })
})