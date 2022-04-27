describe('Inventory page', () => {
    before(() => {
        cy.login()
    })
    it('should have at least one item listed', () => {
        cy.get('.inventory_item')
        .its('length').should('be.above', 0)
    })
    context('Each item should include', () => {
        beforeEach(() => {
            cy.get('.inventory_item').as('inventoryItems')
        })

        it('jpg image', () => {
            cy.get('@inventoryItems').each($el => {
                cy.wrap($el).find('.inventory_item_img .inventory_item_img')
                .should('have.attr', 'src')
                .and('include', '.jpg')
            })
        })
        it('product name', () => {
            cy.get('@inventoryItems').each($el => {
                cy.wrap($el).find('.inventory_item_name').invoke('text').should('exist')
            })
        })
        it('product description', () => {
            cy.get('@inventoryItems').each($el => {
                cy.wrap($el).find('.inventory_item_description').invoke('text').should('exist')
            })
        })
        it('product price', () => {
            cy.get('@inventoryItems').each($el => {
                cy.wrap($el).find('.inventory_item_price').invoke('text')
                .should('exist')
                .and('include', '$')
            })
        })
        it('functioning Add to Cart button', () => {
            cy.get('@inventoryItems').each($el => {
                cy.wrap($el).find('.btn_inventory').click()
                cy.wrap($el).find('.btn_inventory').should('have.text', 'Remove')
            })
            cy.get('@inventoryItems').then(el => {
                cy.get('.shopping_cart_badge').invoke('text').then(text => {
                    expect(parseInt(text)).to.eql(el.length)
                })
            })
        })
    })
})
