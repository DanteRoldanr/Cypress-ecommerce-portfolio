/// <reference types="cypress" />

describe('Test set: Add to Cart - Sauce Demo', () => {

    beforeEach(() => {

        cy.visit('https://www.saucedemo.com')
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
    
    })

    it('Test case 1: Should add a product to the cart successfully', () => {
    
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
    
    })

    it('Test case 2: Should display the product in the cart', () => {
    
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('.cart_item').should('be.visible')
        cy.get('.inventory_item_name').should('contain', 'Sauce Labs Backpack')
    
    })

})
