import React from 'react';
import Footer from '../../src/components/footer/footer';
import { BrowserRouter } from 'react-router-dom';

describe('Footer Component', () => {
  beforeEach(() => {
    cy.mount(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
  });

  it('renders company name', () => {
    cy.contains('Car Venture').should('be.visible');
  });

  it('renders all footer links', () => {
    cy.contains('Home').should('exist');
    cy.contains('About us').should('exist');
    cy.contains('Reviews').should('exist');
    cy.contains('Contact us').should('exist');
  });

  it('shows subscription input and button', () => {
    cy.get('input[placeholder="Enter your email"]').should('exist');
    cy.contains('Subscribe').should('exist');
  });

  it('renders social icons', () => {
    cy.get('a[href^="https://wa.me"]').should('exist');
    cy.get('a[href^="mailto:"]').should('exist');
    cy.get('a[href^="https://instagram.com"]').should('exist');
  });

  it('has © copyright text', () => {
    cy.contains('© 2025 Car Venture. All Rights Reserved.').should('exist');
  });
});
