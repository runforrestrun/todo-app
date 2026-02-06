#!/bin/bash

# Todo App - Test Runner Script
# Runs all unit tests (Vitest) and acceptance tests (Cypress)

set -e  # Exit on any error

echo "=========================================="
echo "Todo App - Running All Tests"
echo "=========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Parse command line arguments
RUN_UNIT=true
RUN_E2E=true
COVERAGE=false

for arg in "$@"; do
  case $arg in
    --unit-only)
      RUN_E2E=false
      ;;
    --e2e-only)
      RUN_UNIT=false
      ;;
    --coverage)
      COVERAGE=true
      ;;
    --help)
      echo "Usage: ./run-tests.sh [options]"
      echo ""
      echo "Options:"
      echo "  --unit-only      Run only unit tests"
      echo "  --e2e-only       Run only acceptance tests"
      echo "  --coverage       Generate coverage report"
      echo "  --help           Show this help message"
      exit 0
      ;;
  esac
done

# Run Unit Tests
if [ "$RUN_UNIT" = true ]; then
  echo -e "${BLUE}▶ Running Unit Tests (Vitest)...${NC}"
  echo ""
  
  if [ "$COVERAGE" = true ]; then
    npm run test:coverage -- --run
  else
    npm test -- --run
  fi
  
  echo ""
  echo -e "${GREEN}✓ Unit Tests Passed${NC}"
  echo ""
fi

# Run E2E Tests
if [ "$RUN_E2E" = true ]; then
  echo -e "${BLUE}▶ Running Acceptance Tests (Cypress)...${NC}"
  echo ""
  
  # Check if app is running, if not start it
  if ! curl -s http://localhost:3000 > /dev/null; then
    echo -e "${YELLOW}Starting Nuxt dev server...${NC}"
    npm run dev > /tmp/nuxt-dev.log 2>&1 &
    NUXT_PID=$!
    
    # Wait for server to start
    echo "Waiting for server to start..."
    sleep 10
    
    # Check if server started
    if ! curl -s http://localhost:3000 > /dev/null; then
      echo -e "${YELLOW}Server may take longer, waiting a bit more...${NC}"
      sleep 5
    fi
  fi
  
  npm run cypress:run
  
  echo ""
  echo -e "${GREEN}✓ Acceptance Tests Passed${NC}"
  echo ""
fi

echo "=========================================="
echo -e "${GREEN}✓ All Tests Passed!${NC}"
echo "=========================================="
