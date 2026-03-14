class LoginPage {

//URL

  visit() {
    cy.visit('https://shop.qaautomationlabs.com/index.php');
  }

  //Elements
    getEmailInput() {
      return cy.get("#email");
    }

    getPasswordInput() {
      return cy.get("#password");
    }

    getLoginButton() {
      return cy.get("#loginBtn");
    }

    //Actions
 enterEmail(email) {
  if (email) {
    this.getEmailInput().clear().type(email);
  }
}

enterPassword(password) {
  if (password) {
    this.getPasswordInput().clear().type(password);
  }
}

  clickLoginButton() {
    this.getLoginButton().click();
  }

  //Cobined action
login(email, password) {

  if (email) {
    this.enterEmail(email);
  } else {
    this.getEmailInput().clear();
  }

  if (password) {
    this.enterPassword(password);
  } else {
    this.getPasswordInput().clear();
  }

  this.clickLoginButton();
}
}

export default LoginPage;