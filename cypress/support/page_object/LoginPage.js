class LoginPage {
    get emailInput() {
        return cy.get('#email');
    }

    get passwordInput() {
        return cy.get('#password');
    }

    get loginButton() {
        return cy.get('input[data-test="login-submit"]');
    }

    get errorMessage() {
        return cy.get('.help-block');
    }

  
    open() {
        cy.visit('https://practicesoftwaretesting.com/auth/login');
    }

    login(email, password) {
        this.emailInput.type(email);
        this.passwordInput.type(password);
        this.loginButton.click();
    }

    getErrorMessage() {
        this.errorMessage.should('be.visible');
        return this.errorMessage.invoke('text');
    }

    isLoginPageDisplayed() {
        return cy.url().should('include', '/auth/login');
    }
}

export default LoginPage;