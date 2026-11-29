beforeEach(() =>{
    cy.visit('/')
    cy.get('[title="Forms"]').click()
    cy.get('[title="Form Layouts"]').click()
   
})
it('Inline Form',()=>{
    cy.contains('nb-card','Inline form').then(form =>{
        cy.wrap(form).find('[placeholder="Jane Doe"]').should('be.visible')
        .should('be.enabled').type('Aditi',{force:true})
        cy.wrap(form).find('[placeholder="Email"]').type('aditi@gmail.com',{force:true})
        cy.wrap(form).find('span.custom-checkbox').click()
        cy.wrap(form).find('[type="submit"]').click()
        
    })
   
})

it('Using the grid', ()=>{
    cy.contains('nb-card', 'Using the Grid').then(form => {
        cy.wrap(form).find('#inputEmail1').type('aditi@gmail.com')
        cy.wrap(form).find('#inputPassword2').type('aditihere')
        cy.wrap(form).find('[type="radio"]').then(rbutton =>{
            cy.wrap(rbutton).eq(0).check({force:true})
        })

    })
})