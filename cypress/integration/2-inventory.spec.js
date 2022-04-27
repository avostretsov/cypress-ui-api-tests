describe('Inventory page', () => {
    before(() => {
        cy.login()
    })
    it('should have at least one item listed', () => {
        cy.get('.inventory_item')
        .its('length').should('be.above', 0)
    })
    context('First item should include', () => {
        beforeEach(() => {
            cy.get('.inventory_item').first().as('firstItem')
        })
        it('image', () => {
            cy.get('@firstItem').find('.inventory_item_img .inventory_item_img').should('have.attr', 'src')
        })
        it('name', () => {
            cy.get('@firstItem').find('.inventory_item_name').invoke('text')
            .should('exist')
        })
        it('description', () => {
            cy.get('@firstItem').find('.inventory_item_description').invoke('text')
            .should('exist')
        })
        it('price', () => {
            cy.get('@firstItem').find('.inventory_item_price').invoke('text')
            .should('exist')
        })
        it('functioning Add to Cart button', () => {
            cy.get('@firstItem').find('.btn_inventory').as('firstItemAddToCartBtn').click()
            cy.get('@firstItemAddToCartBtn').should('have.text', 'Remove')
            // adding chai's expect assertion as an example
            cy.get('@firstItemAddToCartBtn').invoke('text').then(text => {
                expect(text).to.eql('Remove')
            })
            cy.contains('.shopping_cart_badge', 1)
        })
    })
})
