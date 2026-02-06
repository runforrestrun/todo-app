describe('Complete User Flow', () => {
  it('should handle complete todo workflow', () => {
    cy.visit('/')
    
    // Step 1: Verify empty state
    cy.contains(/No tasks|empty/i).should('be.visible')
    cy.contains('Total').parent().should('contain', '0')
    
    // Step 2: Add first todo
    cy.get('.input-field').type('Design homepage')
    cy.get('button').contains(/Add|\+/).click()
    cy.contains('Design homepage').should('be.visible')
    cy.contains('Total').parent().should('contain', '1')
    cy.contains('Remaining').parent().should('contain', '1')
    
    // Step 3: Add second todo
    cy.get('.input-field').type('Implement backend API')
    cy.get('button').contains(/Add|\+/).click()
    cy.contains('Implement backend API').should('be.visible')
    cy.contains('Total').parent().should('contain', '2')
    
    // Step 4: Add third todo
    cy.get('.input-field').type('Write documentation')
    cy.get('button').contains(/Add|\+/).click()
    cy.contains('Write documentation').should('be.visible')
    cy.contains('Total').parent().should('contain', '3')
    cy.contains('Remaining').parent().should('contain', '3')
    
    // Step 5: Complete first task
    cy.contains('Design homepage')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
    cy.contains('Design homepage')
      .should('have.css', 'text-decoration')
      .and('include', 'line-through')
    cy.contains('Completed').parent().should('contain', '1')
    cy.contains('Remaining').parent().should('contain', '2')
    
    // Step 6: Complete second task
    cy.contains('Implement backend API')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
    cy.contains('Completed').parent().should('contain', '2')
    cy.contains('Remaining').parent().should('contain', '1')
    
    // Step 7: Delete completed task
    cy.contains('Design homepage')
      .closest('.todo-item')
      .find('button[class*="delete"]')
      .click()
    cy.contains('Design homepage').should('not.exist')
    cy.contains('Total').parent().should('contain', '2')
    cy.contains('Completed').parent().should('contain', '1')
    
    // Step 8: Uncomplete a task
    cy.contains('Implement backend API')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
    cy.contains('Completed').parent().should('contain', '0')
    cy.contains('Remaining').parent().should('contain', '2')
    
    // Step 9: Delete another task
    cy.contains('Write documentation')
      .closest('.todo-item')
      .find('button[class*="delete"]')
      .click()
    cy.contains('Write documentation').should('not.exist')
    cy.contains('Total').parent().should('contain', '1')
    cy.contains('Remaining').parent().should('contain', '1')
    
    // Step 10: Complete and delete last task
    cy.contains('Implement backend API')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
    cy.contains('Implement backend API')
      .closest('.todo-item')
      .find('button[class*="delete"]')
      .click()
    
    // Step 11: Verify we're back to empty state
    cy.contains(/No tasks|empty/i).should('be.visible')
    cy.contains('Total').parent().should('contain', '0')
    cy.contains('Completed').parent().should('contain', '0')
    cy.contains('Remaining').parent().should('contain', '0')
  })

  it('should handle rapid add and delete operations', () => {
    cy.visit('/')
    
    // Add multiple todos rapidly
    const todos = [
      'Quick task 1',
      'Quick task 2',
      'Quick task 3',
      'Quick task 4',
    ]
    
    todos.forEach((todo) => {
      cy.get('.input-field').type(todo)
      cy.get('button').contains(/Add|\+/).click()
    })
    
    cy.contains('Total').parent().should('contain', '4')
    
    // Delete rapidly
    cy.contains('Quick task 2').closest('.todo-item').find('button[class*="delete"]').click()
    cy.contains('Quick task 4').closest('.todo-item').find('button[class*="delete"]').click()
    
    cy.contains('Total').parent().should('contain', '2')
    cy.contains('Quick task 1').should('be.visible')
    cy.contains('Quick task 3').should('be.visible')
  })

  it('should handle mixed operations correctly', () => {
    cy.visit('/')
    
    // Add 5 todos
    for (let i = 1; i <= 5; i++) {
      cy.get('.input-field').type(`Todo ${i}`)
      cy.get('button').contains(/Add|\+/).click()
    }
    
    // Complete odd-numbered todos
    for (let i = 1; i <= 5; i += 2) {
      cy.contains(`Todo ${i}`).closest('.todo-item').find('input[type="checkbox"]').click()
    }
    
    cy.contains('Completed').parent().should('contain', '3')
    cy.contains('Remaining').parent().should('contain', '2')
    
    // Delete some completed todos
    cy.contains('Todo 1').closest('.todo-item').find('button[class*="delete"]').click()
    cy.contains('Todo 5').closest('.todo-item').find('button[class*="delete"]').click()
    
    cy.contains('Total').parent().should('contain', '3')
    cy.contains('Completed').parent().should('contain', '1')
    cy.contains('Remaining').parent().should('contain', '2')
  })
})
