class homePage {

    //Elements
    getHomeMenu() {
        return cy.get("a[href='https://qaautomationlabs.com/']")
    }

    getAboutMenu(){
        return cy.get(".nav-item.nav-link[href='https://qaautomationlabs.com/about/']")
    }

    getCoursesMenu(){
        return cy.get(".nav-item.nav-link[href='https://qaautomationlabs.com/courses/']")
    }

    getEventsMenu(){
        return cy.get(".nav-item.nav-link[href='https://qaautomationlabs.com/events/']")
    }

    getShopMenu(){
        return cy.get(".fa.fa-angle-down.mt-1")
    }

    getTestingMenu(){
        return cy.get(".nav-item.nav-link[href='https://testing.qaautomationlabs.com/']")
    }

    getBlogMenu(){
        return cy.get(".nav-item.nav-link[href='https://qaautomationlabs.com/blog/']")
    }

    getContactMenu(){
        return cy.get(".nav-item.nav-link[href='https://qaautomationlabs.com/contacts/']")
    }


    //Actions
    clickHomeMenu(){
        this.getHomeMenu().click
    }

    clickAboutMenu(){
        this.getAboutMenu().click
    }

    clickCoursesMenu(){
        this.getCoursesMenu().click
    }

    clickEventsMenu(){
        this.getEventsMenu().click
    }

    clickShopMenu(){
        this.getShopMenu().click
    }

    clickTestingMenu(){
        this.getTestingMenu().click
    }

    clickBlogMenu(){
        this.getBlogMenu().click
    }

    clickContactMenu(){
        this.getContactMenu().click
    }

    //Verifications
    verifyHomeMenu(){
        this.getHomeMenu().should('be.visible')
    }

    verifyAboutMenu(){
        this.getAboutMenu().should('be.visible')
    }

    verifyCoursesMenu(){
        this.getCoursesMenu().should('be.visible')
    }

    verifyEventsMenu(){
        this.getEventsMenu().should('be.visible')
    }

    verifyShopMenu(){
        this.getShopMenu().should('be.visible')
    }

    verifyTestingMenu(){
        this.getTestingMenu().should('be.visible')
    }

    verifyBlogMenu(){
        this.getBlogMenu().should('be.visible')
    }

    verifyContactMenu(){
        this.getContactMenu().should('be.visible')
    }

}

export default homePage;