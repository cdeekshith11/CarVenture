/// <reference types="cypress" />     

describe('E2E:TestdriveDateBooking complete flow with restriction on seller', () => {

  it('search for car in user dashboard', () => {
    /* You're testing the whole app as it runs normally 
    — it already includes Redux, Router, etc.*/

// Login: seller
    cy.visit('/login');
    cy.url().should('include', '/login');
    cy.get('input[name="email"]').type('aarav@gmail.com');
    cy.get('input[name="password"]').type('Aarav!23456');
    cy.get('button[type="submit"]').click();

    cy.url().should('not.include', '/login');
    cy.url().should('include', '/userdashboard');
    cy.contains('Browse Available Cars').should('exist');
    cy.wait(2000);
    cy.contains('Seltos').click();
    cy.contains("Standard warranty included").should('exist');
    cy.contains("RC Transfer included").should('exist');

    cy.contains('FREE TEST DRIVE').should('be.disabled');
    cy.wait(3000);
    cy.contains('FREE TEST DRIVE').parent().realHover();
// Wait and check tooltip in MUI Tooltip Portal
    cy.get('body').contains('Sellers cannot book test drives for their own cars.').should('be.visible');
// logout 
    cy.get('[data-testid="avatar-button"]').click();
    cy.contains('Logout').click();
    cy.clearLocalStorage();
// Login as a buyer (test)
    cy.visit('/login');
    cy.get('input[name="email"]').type('test@gmail.com');
    cy.get('input[name="password"]').type('Test!23456');
    cy.get('button[type="submit"]').click();

// Sell Requested Cars section
    cy.url().should('not.include', '/login');
    cy.url().should('include', '/userdashboard');
    cy.contains('Browse Available Cars').should('exist');
    cy.wait(3000);
    cy.contains('Seltos').click();
    cy.contains("Standard warranty included").should('exist');
    cy.contains("RC Transfer included").should('exist');
    cy.contains('FREE TEST DRIVE').click();

// Enter fixed date
   cy.get('input[type="date"]')
   .clear({ force: true })
   .type('2025-07-27', { force: true })
   .blur();

//  Click the correct select field
  cy.get('label')
  .contains('Select Slot')
  .invoke('attr', 'for')
  .then((id) => {
    cy.get(`#${id}`).click({ force: true });
  });
//  Pick slot
  cy.get('ul[role="listbox"]')
  .contains('5:00 PM')
  .click();

//  Submit the form
    cy.contains('Submit').click();
    cy.contains('Booking Confirmed').should('be.visible');
    cy.contains(' has been booked.').should('be.visible');
  
    cy.wait(4000);

    cy.contains('Booking Confirmed').should('not.exist');
// navigate to the header nd testdrive
    cy.contains('Test Drive').should('exist');
    cy.contains('Test Drive').click();

    cy.contains('My Test Drive Dashboard').should('exist');
    cy.contains('Seltos').should('exist');
    cy.contains('Change Date').should('exist');
    cy.clearLocalStorage();

    //  Login: admin
    cy.visit('/login');
    cy.get('input[name="email"]').type('admin@gmail.com');
    cy.get('input[name="password"]').type('Admin!23456');
    cy.get('button[type="submit"]').click();
    cy.url().should('not.include', '/login');

    //  ADMIN testdrives dashboard  
    cy.contains('Test Drive').should('exist').click();
    cy.contains('Test Drive Management').should('exist');
    cy.contains('Schedule').should('exist');
    cy.contains('Booked').click();
    cy.contains('Seltos').should('exist');
    cy.contains('Actions').should('exist');

// test the tick button Done Icon
    cy.get('table tbody tr').first().within(() => {
      cy.get('button').eq(0).click(); 
    });
// after tick
    cy.contains('Completed').click();
    cy.contains('completed').should('exist');
    cy.contains('Seltos').should('exist');

   cy.clearLocalStorage();
//  Login: Validate as a Buyer 
    cy.visit('/login');
    cy.get('input[name="email"]').type('test@gmail.com');
    cy.get('input[name="password"]').type('Test!23456');
    cy.get('button[type="submit"]').click();
    cy.url().should('not.include', '/login');
    cy.visit('/testdrive');
    cy.contains(/completed/i, { timeout: 10000 }).should('exist');
    cy.contains('Completed').click();
    cy.contains(/seltos/i, { timeout: 10000 }).should('exist');
    cy.contains('Book Now').should('exist');
    cy.contains('Feedback').should('exist');
    cy.clearLocalStorage();
// validate as a Seller 
    cy.visit('/login');
    cy.get('input[name="email"]').type('aarav@gmail.com');
    cy.get('input[name="password"]').type('Aarav!23456');
    cy.get('button[type="submit"]').click();
    cy.url().should('not.include', '/login');
    cy.visit('/testdrive');
    cy.contains(/completed/i, { timeout: 10000 }).should('exist');
    cy.contains('Completed').click();
    cy.contains(/seltos/i, { timeout: 10000 }).should('not.exist');
    cy.contains('Book Now').should('not.exist');
    cy.contains('Feedback').should('not.exist');
  });
});
