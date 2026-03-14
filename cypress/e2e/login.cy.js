import LoginPage from "../pages/loginPage"
import HomePage from "../pages/homePage";


describe('Login Page', () => {
    const loginPage = new LoginPage();
    const homePage = new HomePage();

  beforeEach(function() {
    cy.clearCookies()
    cy.clearLocalStorage()
     loginPage.visit();
     cy.fixture('loginCredential').then((credentials) => {
      this.credentials = credentials;
    });
  });

  it('should display the login form', () => {
    loginPage.getEmailInput().should('be.visible', {delay: 200})
    loginPage.getPasswordInput().should('be.visible', {delay: 200})
    loginPage.getLoginButton().should('be.visible', {delay: 200})
  })

  it('should login successfully with valid credentials', function() {
      loginPage.login(this.credentials.validEmail, this.credentials.validPassword);
      cy.url().should('include', '/shop'); 
      cy.get('.navbar-toggler-icon').should('exist');
  })
  
  it('should show error message with invalid credentials', function() {
    loginPage.login(this.credentials.invalidEmail, this.credentials.invalidPassword);
    cy.get('#errorMsg').should('be.visible').and('contain', 'Invalid email or password!');

})

it('should show error message with empty email credentials', function() {
  loginPage.login('', this.credentials.validPassword);
  cy.get('#emailerror').should('be.visible').and('contain', 'Please enter your email.');

})

it('should show error message with empty password credentials', function() {
  loginPage.login(this.credentials.validEmail, '');
  cy.get('#passerror').should('be.visible').and('contain', 'Please enter your password.');

})

it("Verify home menu navigation", function() {
  loginPage.login(this.credentials.validEmail, this.credentials.validPassword);
  homePage.verifyHomeMenu();
  homePage.verifyAboutMenu();
  homePage.verifyCoursesMenu();
  homePage.verifyShopMenu();
  homePage.verifyEventsMenu();
  homePage.verifyTestingMenu();
  homePage.verifyBlogMenu();
  homePage.verifyContactMenu();

})

it("Verify shop menu dropdown navigation", function() {
  loginPage.login(this.credentials.validEmail, this.credentials.validPassword);
  homePage.clickShopMenu();
  homePage.verifyShopMenu();

})

it("Verify accessibility of all menu items", function() {
  loginPage.login(this.credentials.validEmail, this.credentials.validPassword);
  homePage.clickHomeMenu({delay: 1000});
  homePage.clickAboutMenu({delay: 1000});
  homePage.clickCoursesMenu({delay: 1000});
  homePage.clickShopMenu({delay: 1000});
  homePage.clickEventsMenu({delay: 1000});
  homePage.clickTestingMenu({delay: 1000});
  homePage.clickBlogMenu({delay: 1000});
  homePage.clickContactMenu({delay: 1000});

})

})