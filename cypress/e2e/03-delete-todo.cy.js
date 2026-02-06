describe('Delete Todo Functionality', () => {
  beforeEach(() => {
    cy.visit('/')
    // Add some todos
    const todos = ['Task 1', 'Task 2', 'Task 3']
    todos.forEach((todo) => {
      cy.get('.input-field').type(todo)
      cy.get('button').contains(/Add|\+/).click()
    })
  })

  it('should delete a todo from the list', () => {
    // Verify todo exists
    cy.contains('Task 2').should('be.visible')
    
    // Delete the todo
    cy.contains('Task 2')
      .closest('.todo-item')
      .find('button[class*="delete"]')
      .click()
    
    // Verify todo is removed
    cy.contains('Task 2').should('not.exist')
    
    // Other todos should still exist
    cy.contains('Task 1').should('be.visible')
    cy.contains('Task 3').should('be.visible')
  })

  it('should update total count when deleting a todo', () => {
    // Initial count should be 3
    cy.contains('Total').parent().should('contain', '3')
    
    // Delete a todo
    cy.contains('Task 1')
      .closest('.todo-item')
      .find('button[class*="delete"]')
      .click()
    
    // Count should be 2
    cy.contains('Total').parent().should('contain', '2')
  })

  it('should delete multiple todos', () => {
    // Delete first todo
    cy.contains('Task 1')
      .closest('.todo-item')
      .find('button[class*="delete"]')
      .click()
    
    // Delete second todo
    cy.contains('Task 2')
      .closest('.todo-item')
      .find('button[class*="delete"]')
      .click()
    
    // Only Task 3 should remain
    cy.contains('Task 1').should('not.exist')
    cy.contains('Task 2').should('not.exist')
    cy.contains('Task 3').should('be.visible')
  })

  it('should show empty state after deleting all todos', () => {
    // Delete all todos
    cy.get('.todo-item').each(() => {
      cy.get('.todo-item').first().find('button[class*="delete"]').click()
    })
    
    // Verify empty state is shown
    cy.contains(/No tasks|empty/i).should('be.visible')
  })

  it('should delete completed todos', () => {
    // Complete a todo
    cy.contains('Task 2')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
    
    // Delete the completed todo
    cy.contains('Task 2')
      .closest('.todo-item')
      .find('button[class*="delete"]')
      .click()
    
    // Verify it's deleted
    cy.contains('Task 2').should('not.exist')
    cy.contains('Completed').parent().should('contain', '0')
  })

  it('should update remaining count when deleting incomplete todo', () => {
    // Initial remaining should be 3
    cy.contains('Remaining').parent().should('contain', '3')
    
    // Delete an incomplete todo
    cy.contains('Task 1')
      .closest('.todo-item')
      .find('button[class*="delete"]')
      .click()
    
    // Remaining should be 2
    cy.contains('Remaining').parent().should('contain', '2')
  })
})
