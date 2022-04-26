describe('Inventory page', () => {
    before(() => {
        cy.login()
    })
    it('should have at least one item listed', () => {
        cy.get('.inventory_item')
        .its('length').should('be.above', 0)
    })
    context('First item should include', () => {
        it('image', () => {
            cy.get('.inventory_item_img').eq(1).should('have.attr', 'src')
        })
        it('name', () => {
            cy.get('.inventory_item_name').first().invoke('text')
            .should('exist')
        })
        it('description', () => {
            cy.get('.inventory_item_description').first().invoke('text')
            .should('exist')
        })
        it('price', () => {
            cy.get('.inventory_item_price').first().invoke('text')
            .should('exist')
        })
        it('functioning Add to Cart button', () => {
            cy.get('.btn_inventory').first().as('firstItemAddToCartBtn').click()
            cy.get('@firstItemAddToCartBtn').should('have.text', 'Remove')
            cy.contains('.shopping_cart_badge', 1)
        })
    })
})
