/// <reference types="cypress" />

describe('E2E: SellForm to UserDashboard Flow with Login', () => {
  const fileName = 'images/car1.jpg'; // image path


  it('Should submit car and verify it appears in dashboard', () => {
    // login

    cy.visit('/login');
    cy.get('input[name="email"]').type('aarav@gmail.com');
    cy.get('input[name="password"]').type('Aarav!23456');
    cy.get('button[type="submit"]').click();

    // navigation.
    cy.url().should('not.include', '/login');
    cy.url().should('include', '/userdashboard');
    cy.contains('Sell Cars').should('exist').click();
    // cy.visit('/sell');
    // fill random data 
    cy.get('input[name="carName"]').type('Seltos');
    cy.get('input[name="brand"]').type('KIA');
    cy.get('input[name="model"]').type('HTK+');
    // cy.get('input[name="year"]').type('2020'); 
    cy.contains('Select Year').click();
    cy.contains('2023').click();
    cy.get('input[name="price"]').type('2200000');
    cy.get('input[name="expectedPrice"]').type('1950000');
    cy.get('input[name="mileage"]').type('20');
    cy.get('input[name="totalDistanceDriven"]').type('25000');
    cy.contains('Select Ownership').click().get('ul[role="listbox"]').contains('First').click();
    cy.contains('Select Fuel Type').click().get('ul[role="listbox"]').contains('Petrol').click();
    cy.contains('Select Transmission').click().get('ul[role="listbox"]').contains('Automatic').click();
    cy.get('input[name="location"]').type('Bangalore');
    // select Cover Image
    cy.get('input#cover-image-upload').selectFile(`cypress/fixtures/${fileName}`, { force: true });
    // Additional images (multiple)
    cy.get('input#additional-images-upload').selectFile([
      'cypress/fixtures/images/car2.jpg',
      'cypress/fixtures/images/car3.jpg',
      'cypress/fixtures/images/car4.jpg'
    ], { force: true });

    cy.contains('button', 'List My Car').click();
  
    // Snackbar/Alert success message
    cy.wait(2000);
    cy.contains('Your car details have been submitted and are pending for approval.').should('be.visible');
  
    cy.wait(4000);
    // accessing the Logout in AvatarMenuButton
    cy.get('[data-testid="avatar-button"]').click();
    cy.contains('Logout').click(); 
    
    cy.clearLocalStorage();
    cy.visit('/login');
    cy.get('input[name="email"]').type('admin@gmail.com');
    cy.get('input[name="password"]').type('Admin!23456');
    cy.get('button[type="submit"]').click();

    //  Validating IN Admin dashboard
    cy.url().should('not.include', '/login');
    cy.url().should('include', '/admindashboard');
    cy.contains('Seller Request').click();
    cy.contains('Sell Requested Cars').should('exist');
    cy.contains('Seltos').should('exist');
  });
});
