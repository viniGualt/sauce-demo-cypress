describe('Funcionalidade: Login', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('Login com credenciais válidas, deve exibir a página de catálogo', () => {
    const user = "standard_user";
    const password = "secret_sauce";

    cy.login(user, password);

    cy.get(".app_logo").should("be.visible").and('contain', 'Swag Labs');
    cy.get(".title").should("be.visible").and('contain', 'Products');
  })

  it('Login com senha inválida, deve exibir mensagem de erro', () => {
    const user = "standard_user";
    const password = "senhateste12314@";

    cy.login(user, password);

    cy.get("h3[data-test=error]").should('contain', 'Epic sadface: Username and password do not match any user in this service').and("be.visible")
  })

  it('Login com usuário bloqueado, deve exibir mensagem de erro', () => {
    const user = "locked_out_user";
    const password = "secret_sauce";

    cy.login(user, password);

    cy.get("h3[data-test=error]").should('contain', 'Epic sadface: Sorry, this user has been locked out.').and("be.visible")
  })

  it('Login com campos vazios, deve exibir mensagem de erro', () => {
    cy.get("#login-button").click();
    cy.get("h3[data-test=error]").should('contain', 'Epic sadface: Username is required').and("be.visible")

    cy.get("#user-name").type("teste");

    cy.get("#login-button").click();
    cy.get("h3[data-test=error]").should('contain', 'Epic sadface: Password is required').and("be.visible")
  })
})