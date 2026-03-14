class ShopCategories {

    //URL
    visit() {
        cy.visit('https://shop.qaautomationlabs.com/shop.php');
      }

      //Elements
      getMenShoppingCategory() {
        return cy.get("body > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > a:nth-child(3)")
      }

        getWomenShoppingCategory() {
        return cy.get("body > div:nth-child(4) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > a:nth-child(3)")
    }

    getKidsShoppingCategory() {
        return cy.get("body > div:nth-child(4) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > a:nth-child(3)")
    }

    getElectronicsShoppingCategory() {
        return cy.get("body > div:nth-child(4) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(2) > a:nth-child(3)")
    }

    getBackToHomeButton() {
        return cy.get(".btn.btn-primary.btn-lg")
    }

    


    //Actions
    clickMenShoppingCategory() {
        this.getMenShoppingCategory().click();
    }
    
    clickWomenShoppingCategory() {
        this.getWomenShoppingCategory().click();
    } 

    clickKidsShoppingCategory() {
        this.getKidsShoppingCategory().click();
    }

    clickElectronicsShoppingCategory() {
        this.getElectronicsShoppingCategory().click();
    }

    clickBackToHomeButton() {
        this.getBackToHomeButton().click();
    }





    //Verification
    verifyEachShoppingCategory() {
    cy.get('.product-item').should('exist')
    this.clickBackToHomeButton()
    cy.wait(1000)
}
    
    verifyShoppingCategoryPage(){
    this.getMenShoppingCategory().should('be.visible');
    this.getWomenShoppingCategory().should('be.visible');
    this.getKidsShoppingCategory().should('be.visible');
    this.getElectronicsShoppingCategory().should('be.visible');
}
    


    //Combined actions
    navigateToMenShoppingCategory() {
        this.clickMenShoppingCategory();
        cy.wait(1000);
        this.verifyShoppingCategory();
    }

    navigateToWomenShoppingCategory() {
        this.clickWomenShoppingCategory();
        cy.wait(1000);
        this.verifyShoppingCategory();
    }

    navigateToKidsShoppingCategory() {
        this.clickKidsShoppingCategory();
        cy.wait(1000);
        this.verifyShoppingCategory();
    }

    navigateToElectronicsShoppingCategory() {
        this.clickElectronicsShoppingCategory();
        cy.wait(1000);
        this.verifyShoppingCategory();
    }


//Combined verification
    VerifyAllShoppingCategories() {
        this.navigateToElectronicsShoppingCategory();
        this.navigateToKidsShoppingCategory();
        this.navigateToWomenShoppingCategory();
        this.navigateToMenShoppingCategory();
    }
}

export default ShopCategories