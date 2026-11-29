const { faker } = require('@faker-js/faker')

describe('Checkout page', () => {
    before(() => {
        cy.login()
        cy.addFirstItemIfNotAdded()
        cy.get('.shopping_cart_link').click()
        cy.get('#checkout').click()
    })
    it('should load', () => {
        cy.contains('.title', 'Checkout: Your Information')
    })
    context('User should not be able to checkout', () => {
        it('without entering First Name, Last Name and zip code', () => {
            cy.get('.submit-button').click()
            cy.verifyError('Error: First Name is required')
        })
        it('only entering First Name', () => {
            cy.get('#first-name').type(faker.person.firstName())
            cy.get('.submit-button').click()
            cy.verifyError('Error: Last Name is required')
        })
        it('only entering First and Last Name', () => {
            cy.get('#first-name').clear().type(faker.person.firstName())
            cy.get('#last-name').type(faker.person.lastName())
            cy.get('.submit-button').click()
            cy.verifyError('Error: Postal Code is required')
        })
    })
    context('User should be able to checkout', () => {
        it('entering First Name, Last Name and zip code', () => {
            cy.get('#first-name').clear().type(faker.person.firstName())
            cy.get('#last-name').clear().type(faker.person.lastName())
            cy.get('#postal-code').type(faker.location.zipCode())
            cy.get('#continue').click()
            cy.get('[data-test="finish"]').click()
            cy.contains('.title', 'Checkout: Complete!')
            cy.contains('.complete-header', 'thank you for your order', { matchCase: false })
        })
    })
})
