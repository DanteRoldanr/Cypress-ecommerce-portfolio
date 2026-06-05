/// <reference types="cypress" />

describe('Test set: Logout - Sauce Demo', () => {

    beforeEach(() => {
    
        cy.visit('https://www.saucedemo.com')
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
    
    })

    it('Test case: Should logout successfully', () => {
    
        cy.get('#react-burger-menu-btn').click()
        cy.get('[data-test="logout-sidebar-link"]').click()
        cy.url().should('include', 'saucedemo.com')
        cy.get('[data-test="login-button"]').should('be.visible')
    
    })

})