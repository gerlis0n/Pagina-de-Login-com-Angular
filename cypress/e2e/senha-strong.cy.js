describe('Validação de senha forte', () => {
  beforeEach(() => {
    cy.visit('/cadastro');
  });

  it('deve exibir erro para senha fraca', () => {
    cy.get('input[formControlName="name"]').type('Usuário Teste');
    cy.get('input[formControlName="email"]').type('teste@email.com');
    cy.get('input[formControlName="phone"]').type('11999999999');
    cy.get('input[formControlName="password"]').type('123');
    cy.get('button[type="submit"]').click();
    cy.get('form').should('have.class', 'ng-invalid');
    cy.contains('Preencha todos os campos corretamente.').should('be.visible');
  });

  it('deve aceitar senha forte', () => {
    cy.get('input[formControlName="name"]').type('Usuário Teste');
    cy.get('input[formControlName="email"]').type('teste@email.com');
    cy.get('input[formControlName="phone"]').type('11999999999');
    cy.get('input[formControlName="password"]').type('SenhaForte123');
    cy.get('button[type="submit"]').click();
    cy.get('form').should('have.class', 'ng-valid');
  });
});
