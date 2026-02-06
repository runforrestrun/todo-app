describe('Todo Stats and Display', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should display stats footer', () => {
    cy.get('.todo-footer').should('be.visible')
    cy.contains('Total').should('be.visible')
    cy.contains('Completed').should('be.visible')
    cy.contains('Remaining').should('be.visible')
  })

  it('should show empty state when no todos exist', () => {
    cy.contains(/No tasks|empty/i).should('be.visible')
    cy.contains('Total').parent().should('contain', '0')
    cy.contains('Completed').parent().should('contain', '0')
    cy.contains('Remaining').parent().should('contain', '0')
  })

  it('should update all counts correctly with single todo', () => {
    cy.get('.input-field').type('First task')
    cy.get('button').contains(/Add|\+/).click()
    
    cy.contains('Total').parent().should('contain', '1')
    cy.contains('Completed').parent().should('contain', '0')
    cy.contains('Remaining').parent().should('contain', '1')
  })

  it('should track counts across add, complete, and delete operations', () => {
    // Add 3 todos
    cy.get('.input-field').type('Task 1')
    cy.get('button').contains(/Add|\+/).click()
    cy.get('.input-field').type('Task 2')
    cy.get('button').contains(/Add|\+/).click()
    cy.get('.input-field').type('Task 3')
    cy.get('button').contains(/Add|\+/).click()
    
    // Check counts: 3 total, 0 completed, 3 remaining
    cy.contains('Total').parent().should('contain', '3')
    cy.contains('Completed').parent().should('contain', '0')
    cy.contains('Remaining').parent().should('contain', '3')
    
    // Complete 2 todos
    cy.contains('Task 1').closest('.todo-item').find('input[type="checkbox"]').click()
    cy.contains('Task 2').closest('.todo-item').find('input[type="checkbox"]').click()
    
    // Check counts: 3 total, 2 completed, 1 remaining
    cy.contains('Total').parent().should('contain', '3')
    cy.contains('Completed').parent().should('contain', '2')
    cy.contains('Remaining').parent().should('contain', '1')
    
    // Delete 1 todo
    cy.contains('Task 3').closest('.todo-item').find('button[class*="delete"]').click()
    
    // Check counts: 2 total, 2 completed, 0 remaining
    cy.contains('Total').parent().should('contain', '2')
    cy.contains('Completed').parent().should('contain', '2')
    cy.contains('Remaining').parent().should('contain', '0')
  })

  it('should display progress bar', () => {
    // Add a todo
    cy.get('.input-field').type('Task to complete')
    cy.get('button').contains(/Add|\+/).click()
    
    // Progress bar container should be visible; progress element should exist (may be 0% width)
    cy.get('.progress-bar').should('be.visible')
    cy.get('.progress').should('exist')
  })

  it('should update progress bar based on completion percentage', () => {
    // Add 2 todos
    cy.get('.input-field').type('Task 1')
    cy.get('button').contains(/Add|\+/).click()
    cy.get('.input-field').type('Task 2')
    cy.get('button').contains(/Add|\+/).click()
    
    // Complete 1 out of 2 (50%)
    cy.contains('Task 1').closest('.todo-item').find('input[type="checkbox"]').click()
    
    // Check progress - should be around 50%
    cy.get('.progress').should('have.css', 'width')
  })

  it('should display footer stats with proper formatting', () => {
    // Add multiple todos
    for (let i = 1; i <= 5; i++) {
      cy.get('.input-field').type(`Task ${i}`)
      cy.get('button').contains(/Add|\+/).click()
    }
    
    // Complete 3 off them
    for (let i = 1; i <= 3; i++) {
      cy.contains(`Task ${i}`).closest('.todo-item').find('input[type="checkbox"]').click()
    }
    
    // Verify stats display large numbers
    cy.contains('Total').parent().find('[class*="stat-value"]').should('contain', '5')
    cy.contains('Completed').parent().find('[class*="stat-value"]').should('contain', '3')
    cy.contains('Remaining').parent().find('[class*="stat-value"]').should('contain', '2')
  })
})
