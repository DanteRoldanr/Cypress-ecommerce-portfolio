/// <reference types="cypress" />

describe('Test set: Login Negative - Sauce Demo', () => {

    beforeEach(() => {
    
        cy.visit('https://www.saucedemo.com')
    
    })

    it('Test case 1: Should show error with invalid credentials', () => {
    
        cy.get('[data-test="username"]').type('invalid_user')
        cy.get('[data-test="password"]').type('wrong_password')
        cy.get('[data-test="login-button"]').click()
        cy.get('[data-test="error"]').should('be.visible')
        cy.get('[data-test="error"]').should('contain', 'Username and password do not match')
    
    })

    it('Test case 2: Should show error with empty credentials', () => {
    
        cy.get('[data-test="login-button"]').click()
        cy.get('[data-test="error"]').should('be.visible')
        cy.get('[data-test="error"]').should('contain', 'Username is required')
    
    })

    it('Test case 3: Should show error with empty password', () => {
    
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="login-button"]').click()
        cy.get('[data-test="error"]').should('be.visible')
        cy.get('[data-test="error"]').should('contain', 'Password is required')
    
    })

})