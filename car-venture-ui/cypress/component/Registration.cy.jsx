import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { mount } from 'cypress/react';
import Registration from '../../src/components/Login&Signup/Registration';
import { createMockStore } from '../support/mockStore';

  const mountWithProviders = () => {
    const store = createMockStore();
    mount(
      <Provider store={store}>
        <BrowserRouter>
          <Registration />
        </BrowserRouter>
      </Provider>
    );
  };
  describe('<Registration />', () => {
  beforeEach(() => {
    mountWithProviders();
  });

  it('renders all form fields and the signup button', () => {
    cy.get('input[placeholder="Full Name"]').should('exist');
    cy.get('input[placeholder="Phone Number"]').should('exist');
    cy.get('input[placeholder="Email"]').should('exist');
    cy.get('input[placeholder="Password"]').should('exist');
    cy.get('input[placeholder="Confirm Password"]').should('exist');
    cy.contains('Signup').should('exist');
  });

  it('shows validation errors when submitting empty form', () => {
    cy.contains('Signup').click();
    cy.contains('Required').should('exist');
  });

  it('shows password mismatch error', () => {
    cy.get('input[placeholder="Full Name"]').type('Aarav');
    cy.get('input[placeholder="Phone Number"]').type('9876543210');
    cy.get('input[placeholder="Email"]').type('aarav@example.com');
    cy.get('input[placeholder="Password"]').type('password123');
    cy.get('input[placeholder="Confirm Password"]').type('wrongpassword');
    cy.contains('Signup').click();
    cy.contains('Passwords must match').should('exist');
  });
});
