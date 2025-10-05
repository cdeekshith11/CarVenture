/// <reference types="cypress" />     

describe('E2E: Admin Approves Car and User Sees it in Dashboard', () => {
  const carName = 'Seltos';

  it('Admin approves car, in their dashboard', () => {
    /* You're testing the whole app as it runs normally 
    — it already includes Redux, Router, etc.*/

    // Login: admin
    cy.visit('/login');
    cy.get('input[name="email"]').type('admin@gmail.com');
    cy.get('input[name="password"]').type('Admin!23456');
    cy.get('button[type="submit"]').click();

    // Sell Requested Cars section
    cy.url().should('not.include', '/login');
    cy.url().should('include', '/admindashboard');
    cy.contains('Seller Request').click();
    cy.contains('Sell Requested Cars').should('exist');
    cy.contains('EMI').click();
    cy.contains("Pending Approval").should('exist');
    cy.contains('button', 'Accept').click();
  
    // Snackbar/Alert success message
    cy.contains('Car submission has been marked as available').should('be.visible');
  
    cy.wait(4000);

    // accessing the Logout in AvatarMenuButton
    cy.get('[data-testid="avatar-button"]').click();
    cy.contains('Logout').click();

    // Logout/clear localStorage
    cy.clearLocalStorage();

    // Login: user
    cy.visit('/login');
    cy.get('input[name="email"]').type('aarav@gmail.com');
    cy.get('input[name="password"]').type('Aarav!23456');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/userdashboard');
    cy.contains(carName).should('exist');

    // also visible on other login users
    cy.clearLocalStorage();
    cy.visit('/login');
    cy.get('input[name="email"]').type('test@gmail.com');
    cy.get('input[name="password"]').type('Test!23456');
    cy.get('button[type="submit"]').click();

    // user dashboard
    cy.url().should('include', '/userdashboard');

    // Check that the approved car appears
    cy.contains(carName).should('exist');
  });
});
