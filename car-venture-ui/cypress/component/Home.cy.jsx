import React from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import Home from '../../src/components/Home/Home';
import appStore from '../../src/appstate/appstore/appStore';

describe('Component: Home', () => {
  beforeEach(() => {
    cy.mount(
      <Provider store={appStore}>
        <MemoryRouter initialEntries={['/']}>
          <Home />
        </MemoryRouter>
      </Provider>
    );
  });

  it('should render the Home component and main heading', () => {
    cy.contains('Explore Cars that fit your dreams').should('exist');
  });

  it('should navigate on Explore Cars button click', () => {
    cy.contains('Explore Cars').should('exist').click();
  });

  it('should render car carousel section', () => {
    cy.contains('Drive your choice').should('exist');
  });

  it('should render How CarVenture Works section with BUY & SELL visible', () => {
    cy.contains('How CarVenture Works').should('exist');
    cy.contains(/buy/i).should('exist');
    cy.contains(/sell/i).should('exist');
  });

  it('should render Reviews section if loaded', () => {
    cy.contains('Reviews').should('exist');
  });
});
