/// <reference types="cypress" />



describe('Test set: Login - Sauce Demo', () => {

    beforeEach(() => {

        cy.visit('https://www.saucedemo.com')
    
    })

    it('Test case: Should login successfully with valid credentials', () => {
    
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
        cy.url().should('include', '/inventory')
        cy.get('.inventory_list').should('be.visible')
    
    })

})