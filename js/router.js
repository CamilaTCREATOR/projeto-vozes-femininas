import { renderHomePage, renderProfilesPage, renderNominatePage } from './templates.js';
import { initNominateFormValidation } from './validation.js';

const mainContent = document.getElementById('app-content');

const routes = {
    '/': renderHomePage,
    '/perfis': renderProfilesPage,
    '/indique': renderNominatePage
};

export function handleRoute() {
    const path = window.location.hash.substring(1) || '/';
    const renderFunction = routes[path] || routes['/'];
    
    mainContent.innerHTML = renderFunction();
    
    if (path === '/indique') {
        initNominateFormValidation();
    }
}

export function initRouter() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
}