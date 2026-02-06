describe('Toggle Todo Completion', () => {
  beforeEach(() => {
    cy.visit('/')
    // Add a todo first
    cy.get('.input-field').type('Complete this task')
    cy.get('button').contains(/Add|\+/).click()
  })

  it('should toggle todo completion status', () => {
    // Find the todo item and its checkbox
    cy.contains('Complete this task')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .should('not.be.checked')
      .click()
      .should('be.checked')
  })

  it('should apply strikethrough when todo is completed', () => {
    // Complete the todo
    cy.contains('Complete this task')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
    
    // Verify strikethrough is applied
    cy.contains('Complete this task')
      .should('have.css', 'text-decoration')
      .and('include', 'line-through')
  })

  it('should update completed count when toggling completion', () => {
    // Initial state - 0 completed
    cy.contains('Completed').parent().should('contain', '0')
    
    // Complete the todo
    cy.contains('Complete this task')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
    
    // Verify completed count is 1
    cy.contains('Completed').parent().should('contain', '1')
  })

  it('should update remaining count when toggling completion', () => {
    // Initial state - 1 remaining
    cy.contains('Remaining').parent().should('contain', '1')
    
    // Complete the todo
    cy.contains('Complete this task')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
    
    // Verify remaining count is 0
    cy.contains('Remaining').parent().should('contain', '0')
  })

  it('should toggle completion back to incomplete', () => {
    // Complete the todo
    cy.contains('Complete this task')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
      .should('be.checked')
    
    // Uncomplete the todo
    cy.contains('Complete this task')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
      .should('not.be.checked')
    
    // Verify completed count is back to 0
    cy.contains('Completed').parent().should('contain', '0')
  })

  it('should handle multiple todos completion independently', () => {
    // Add another todo
    cy.get('.input-field').type('Another task')
    cy.get('button').contains(/Add|\+/).click()
    
    // Complete first todo
    cy.contains('Complete this task')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .click()
    
    // Second todo should still be incomplete
    cy.contains('Another task')
      .closest('.todo-item')
      .find('input[type="checkbox"]')
      .should('not.be.checked')
    
    // Verify counts
    cy.contains('Completed').parent().should('contain', '1')
    cy.contains('Remaining').parent().should('contain', '1')
  })
})
