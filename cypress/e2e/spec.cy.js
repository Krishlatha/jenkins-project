describe('Verify Practice Test Automation Page', () => {
    
    it('Launch the website and verify page title', () => {
        // Visit the website
        cy.visit('https://practicetestautomation.com/practice/');

        // Verify the page title
        cy.title().should('eq', 'PRACTICE TEST AUTOMATION');
    });

});
