describe('User', () => {
  context('should not be able to login', () => {
    it('without entering credentials', () => {
      cy.login(` {backspace}`, ` {backspace}`)
      cy.verifyError('Epic sadface: Username is required')
    })
    it('with only username entered', () => {
      cy.login(undefined, ` {backspace}`)
      cy.verifyError('Epic sadface: Password is required')
    })
    it('with only password entered', () => {
      cy.login(` {backspace}`)
      cy.verifyError('Epic sadface: Username is required')
    })
    it('with invalid username and valid password entered', () => {
      cy.login('invalid-username')
      cy.verifyError('Epic sadface: Username and password do not match any user in this service')
    })
    it('with valid username and invalid password entered', () => {
      cy.login(undefined, 'invalid-password')
      cy.verifyError('Epic sadface: Username and password do not match any user in this service')
    })
    it('with invalid username and invalid password entered', () => {
      cy.login('invalid-username', 'invalid-password')
      cy.verifyError('Epic sadface: Username and password do not match any user in this service')
    })
  })
  context('should be able to login', () => {
    it('with valid credentials', () => {
      cy.login()
      cy.url().should('include', '/inventory.html')
      cy.get('.title').should('have.text', 'Products')
    })
  })
})
