/* Because you're testing one small piece alone and it doesn't know about Redux or 
routing unless you add them.*/
import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { createMockStore } from '../support/mockStore';
import Login from '../../src/components/Login&Signup/Login';                 

// helper function to mount the Login component with Redux and Routing
const mountWithProviders = () => {
  const store = createMockStore();

  cy.mount(
    <Provider store={store}>
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    </Provider>
  );
};

describe('<Login />', () => {
  beforeEach(() => {
    mountWithProviders();
  });

  it('renders email & password fields', () => {
    cy.get('input[placeholder="Email"]').should('exist');
    cy.get('input[placeholder="Password"]').should('exist');
    cy.contains('Login').should('exist');
  });

  it('shows invalid-email error', () => {
    cy.get('input[placeholder="Email"]').type('bad-email');
    cy.get('input[placeholder="Password"]').type('123456');
    cy.contains('Login').click();
    cy.contains('Invalid email').should('exist');
  });

  it('shows “Min 6 characters” for short password', () => {
    cy.get('input[placeholder="Email"]').type('user@example.com');
    cy.get('input[placeholder="Password"]').type('123');
    cy.contains('Login').click();
    cy.contains('Min 6 characters').should('exist');
  });

  it('opens, handles, and closes “Forgot Password” flow', () => {
    cy.contains('Forgot Password?').click();
    cy.contains('Reset Password').should('exist');

    cy.get('input[type="email"]').type('reset@example.com');
    cy.contains('Send Reset Link').click();

    cy.contains('Password reset link sent to reset@example.com').should('exist');
    cy.contains('Reset Password').should('not.exist'); // dialog closed
  });

  it('submits valid credentials', () => {
    cy.get('input[placeholder="Email"]').type('user@example.com');
    cy.get('input[placeholder="Password"]').type('Strongpass');
    cy.contains('Login').click();
  });
});
