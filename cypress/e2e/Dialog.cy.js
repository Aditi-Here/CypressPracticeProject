beforeEach(()=>{
    cy.visit('/')
    cy.get('[title="Modal & Overlays"]').click()
    cy.get('[title="Dialog"]').click()
})
it('Dialog', ()=>{
    cy.contains('nb-card','Random dialog').then(dialog =>{
        
        cy.wrap(dialog).contains('Enter Name').click()
        cy.on('window:alert',(message)=>{
            expect(message).to.equal('Reminder, name should start with capital case!')
            cy.contains('button','OK').click()
            // cy.window().then((win) => {
            //     cy.stub(win, 'prompt').returns('Aditi')
            // })

        })
    })
})