describe('Add Todo Functionality', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.get('.input-field').should('be.visible')
  })

  it('should add a new todo to the list', () => {
    // Type a new todo
    cy.get('.input-field').type('Buy groceries')
    
    // Click the add button
    cy.get('button').contains(/Add|\+/).click()
    
    // Verify the todo appears in the list
    cy.contains('Buy groceries').should('be.visible')
    
    // Verify input is cleared
    cy.get('.input-field').should('have.value', '')
  })

  it('should add multiple todos', () => {
    const todos = ['Buy groceries', 'Walk the dog', 'Finish project']
    
    todos.forEach((todo) => {
      cy.get('.input-field').type(todo)
      cy.get('button').contains(/Add|\+/).click()
    })
    
    todos.forEach((todo) => {
      cy.contains(todo).should('be.visible')
    })
  })

  it('should not add empty todos', () => {
    // Try to add empty todo
    cy.get('button').contains(/Add|\+/).click()
    
    // Verify no todo was added (input should still be empty)
    cy.get('.input-field').should('have.value', '')
  })

  it('should update total count when adding todos', () => {
    // Add first todo
    cy.get('.input-field').type('First task')
    cy.get('button').contains(/Add|\+/).click()
    cy.contains('Total').parent().should('contain', '1')
    
    // Add second todo
    cy.get('.input-field').type('Second task')
    cy.get('button').contains(/Add|\+/).click()
    cy.contains('Total').parent().should('contain', '2')
  })

  it('should handle special characters in todo text', () => {
    const specialText = 'Call @ 555-1234 & discuss "project"'
    cy.get('.input-field').type(specialText)
    cy.get('button').contains(/Add|\+/).click()
    cy.contains(specialText).should('be.visible')
  })
})
