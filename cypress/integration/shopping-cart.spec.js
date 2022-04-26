describe('Shopping cart link', () => {
    before(() => {
        cy.login()
        cy.get('body').then(body => {
            if (body.find('#add-to-cart-sauce-labs-backpack').length > 0) {
                cy.get('#add-to-cart-sauce-labs-backpack').click()
            }
        })
    })
    beforeEach(() => {
        Cypress.Cookies.preserveOnce('session-username')
    })
    it('should redirect to the Shopping Cart page', () => {
        cy.get('.shopping_cart_link').click()
        cy.url().should('include', '/cart.html')
    })
    context('Shopping cart page', () => {
        it('should include item\'s qty set to one', () => {
            cy.get('.cart_quantity').invoke('text').should('eq', '1')
        })
        it('include item\'s name', () => {
            cy.get('.inventory_item_name').invoke('text')
            .should('exist')
        })
        it('include item\'s description', () => {
            cy.get('.inventory_item_desc').invoke('text')
            .should('exist')
        })
        it('include item\'s price', () => {
            cy.get('.inventory_item_price').invoke('text')
            .should('exist')
        })
        it('include Continue Shopping button', () => {
            cy.get('.back-image')
            .should('have.attr', 'src')
        })
        it('include Remove button', () => {
            cy.contains('Remove')
        })
        it('functioning Checkout button', () => {
            cy.get('#checkout').click()
            cy.url().should('include', '/checkout-step-one.html')
            cy.contains('.title', 'Checkout: Your Information')
        })
    })
})
