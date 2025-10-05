import '@cypress/code-coverage/support';
import './commands'; // if you have any Cypress custom commands
import { mount } from 'cypress/react';

Cypress.Commands.add('mount', mount);