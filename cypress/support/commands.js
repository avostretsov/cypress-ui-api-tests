Cypress.Commands.add('login', (username, password) => {
  cy.visit('/')
  username = username || Cypress.env('username')
  password = password || Cypress.env('password')
  cy.get('#user-name').type(username)
  cy.get('#password').type(password)
  cy.get('[data-test="login-button"]').click()
})
Cypress.Commands.add('verifyError', (errMessage) => {
  cy.contains('[data-test="error"]', errMessage)
})
