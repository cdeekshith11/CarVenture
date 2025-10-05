import React from 'react';
import { mount } from 'cypress/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../../src/appstate/appslicer/authSlice';
import TestdriveDashboard from '../../src/components/testdriveDash/testdriveDash';

// ⚙️ Minimal Redux setup with default auth state
const mountWithProviders = () => {
  const store = configureStore({
    reducer: { auth: authReducer },
    preloadedState: {
      auth: {
        isAuthenticated: true,
        userId: null,
        role: null,
        error: null,
      },
    },
  });

  mount(
    <Provider store={store}>
      <MemoryRouter>
        <TestdriveDashboard />
      </MemoryRouter>
    </Provider>
  );
};

describe('<TestdriveDashboard /> - Toggle Button Tests (Empty State)', () => {
  beforeEach(() => {
    mountWithProviders();
  });

  it('should default to "Upcoming" and show empty message', () => {
    cy.contains('Upcoming').should('have.class', 'Mui-selected');
    cy.contains('No Upcoming Test Drives').should('exist');
  });

  it('should switch to "Completed" and show empty message', () => {
    cy.contains('Completed').click();
    cy.contains('Completed').should('have.class', 'Mui-selected');
    cy.contains('No Test Drives Completed').should('exist');
  });
});
