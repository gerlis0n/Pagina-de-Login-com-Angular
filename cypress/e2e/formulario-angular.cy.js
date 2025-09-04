describe('Formulário Angular - E2E', () => {
  beforeEach(() => {
    cy.visit('/cadastro');
  });

  it('deve exibir o formulário', () => {
    cy.get('form').should('exist');
    cy.get('input[formControlName="name"]').should('exist');
    cy.get('input[formControlName="email"]').should('exist');
    cy.get('input[formControlName="phone"]').should('exist');
    cy.get('input[formControlName="password"]').should('exist');
  });

  it('deve validar campos obrigatórios', () => {
    cy.get('button[type="submit"]').click();
    cy.get('form').should('have.class', 'ng-invalid');
  });

  it('deve submeter o formulário válido', () => {
    cy.get('input[formControlName="name"]').type('Usuário Teste');
    cy.get('input[formControlName="email"]').type('teste@email.com');
    cy.get('input[formControlName="phone"]').type('11999999999');
    cy.get('input[formControlName="password"]').type('SenhaForte123');
    cy.get('button[type="submit"]').click();
    cy.contains('Erro de API').should('not.exist');
  });
});
