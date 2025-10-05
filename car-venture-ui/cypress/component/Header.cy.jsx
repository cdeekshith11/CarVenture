import React from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../../src/appstate/appslicer/authSlice'  
import Header from '../../src/components/header/Header';    

const mountWithProviders = () => {
  const store = configureStore({
    reducer: { auth: authReducer },
    preloadedState: {
      auth: { isAuthenticated: false, role: null, error: null }
    }
  });
  cy.mount(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <div id="about">Simple. Secure. Smart.</div>
                <div id="reviews"><p>Customer</p><p>Car Owner</p></div>
                <div id="contact">Car Venture</div>
                <div>Explore Cars</div>
              </>
            }
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('Header.cy.jsx', () => {
  beforeEach(() => {
    cy.viewport(1280, 720); 
    mountWithProviders();
  });

  it('should display header items', () => {
    cy.contains('Home').should('exist');
    cy.contains('About Us').should('exist');
    cy.contains('Review').should('exist');
    cy.contains('Contact Us').should('exist');
    cy.contains('Log In').should('exist');
    cy.contains('Sign Up').should('exist');
  });
  it('check Home navigation in header',() => {
    cy.contains('Home').click();    
    cy.contains('Explore Cars').should('exist');
  });
  it('check About Us navigation in header',() => {
    cy.contains('About Us').click();
    cy.contains('Simple. Secure. Smart.').should('exist');
  });
  it('check the review navigation in Header',() =>{
    cy.contains("Reviews").click();
    cy.contains('Customer').should('exist')
    cy.contains('Car Owner').should('exist')
  })
  it('check Contact Us navigation in header',() => {
    cy.contains('Home').click();
    cy.contains('Car Venture').should('exist');
  });

});