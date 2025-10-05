describe('E2E: Buy Car Flow - enabled for Buyer(Test) & Disabled for seller(Aarav)', () => {
  const sellerEmail = 'aarav@gmail.com';
  const sellerPassword = 'Aarav!23456';
  const buyerEmail = 'test@gmail.com';
  const buyerPassword = 'Test!23456';
  const adminEmail = 'admin@gmail.com';
  const adminPassword = 'Admin!23456';
  const carModel = 'Seltos';

  it('Purchasing a car Buyer/Seller', () => {
    
    // Step 1: Login as seller
    cy.visit('/login');
    cy.get('input[name="email"]').type(sellerEmail);
    cy.get('input[name="password"]').type(sellerPassword);
    cy.get('button[type="submit"]').click();

    cy.url().should('not.include', '/login');
    cy.url().should('include', '/userdashboard');

    cy.contains('Browse Available Cars').should('exist');

    cy.contains(carModel).should('exist').click();

    cy.contains('BOOK NOW').should('be.disabled');
// Wait and check tooltip 
    cy.contains('BOOK NOW').parent().realHover();
    cy.get('body').contains('Sellers cannot purchase their own cars.').should('be.visible');
    
//  Logout
    cy.get('[data-testid="avatar-button"]').click();
    cy.contains('Logout').click();
    cy.clearLocalStorage();

    cy.visit('/login');
// Buyer Login
    cy.get('input[name="email"]').type(buyerEmail);
    cy.get('input[name="password"]').type(buyerPassword);
    cy.get('button[type="submit"]').click();

    cy.url().should('not.include', '/login');
    cy.url().should('include', '/userdashboard');

    cy.contains('Browse Available Cars').should('exist');

    cy.contains(carModel).should('exist').click();

    cy.contains('BOOK NOW').click();

    cy.contains('Complete Payment').should('exist');
    cy.contains(carModel).should('exist')

// Choose Payment Method - Net Banking > HDFC
    cy.contains('Net Banking').should('exist').click();
    cy.wait(3000);
    cy.contains('HDFC').should('exist').click();

    cy.contains('Pay ₹').should('exist').click();
    cy.contains('Payment Successful!').should('be.visible');
    cy.wait(3000);
    cy.contains('Continue to Dashboard').should('exist').click();

// navigated to testdrive dahboard back
    cy.contains('Seltos').should('not.exist');

    cy.get('[data-testid="avatar-button"]').click();
    cy.contains('Transactions').click(); 
    cy.url().should('include', '/usertransactions');

    cy.contains('Purchased').should('exist').click();
    cy.contains(carModel).should('not.exist');
    cy.clearLocalStorage();
  });


  it('Admin verifies the successful transaction', () => {
    // Step 11: Admin Login
    cy.visit('/login');
    cy.get('input[name="email"]').type(adminEmail);
    cy.get('input[name="password"]').type(adminPassword);
    cy.get('button[type="submit"]').click();

    cy.url().should('not.include', '/login');
    cy.url().should('include', '/admindashboard');

// Account Settings Avatar Icon > Transactions.
    cy.get('[data-testid="avatar-button"]').click();
    cy.contains('Transactions').click(); 
    cy.url().should('include', '/admintransactions');

// Verify Successful Transaction
    cy.contains('Successful Transaction').should('exist');
    cy.contains(carModel).should('exist');
    cy.contains('Profit').should('exist');
  });
});
