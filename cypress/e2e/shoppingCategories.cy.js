import LoginPage from "../pages/loginPage";
import ShopCategories from "../pages/shopCategories";



describe('Shopping Categories Page', () => {
    //const shoppingCategories = new ShoppingCategories();
    const loginPage = new LoginPage();
    const shopCategories = new ShopCategories();

    beforeEach(function() {
        cy.clearCookies()
        cy.clearLocalStorage()
        loginPage.visit();
        
        cy.fixture('loginCredential').then((credentials) =>{
            this.credentials = credentials;
            loginPage.login(this.credentials.validEmail, this.credentials.validPassword);
    
        });

    });

        it('should navigate to the shopping categories and verify page', function() {
            shopCategories.verifyShoppingCategoryPage();
        })

        it("should navigate to all shopping categories successfully", function(){
            shopCategories.VerifyAllShoppingCategories();
        })
       

})
