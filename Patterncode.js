// Validate input
function validateInput(n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new Error("Input must be a positive integer");
  }
}

// Calculate value for each cell based on distance from edges
function getCellValue(row, col, size, n) {
  const minDistance = Math.min(
    row,
    col,
    size - 1 - row,
    size - 1 - col
  );

  return n - minDistance;
}

// Generate matrix pattern
function generatePattern(n) {
  const size = 2 * n - 1;
  const matrix = [];

  for (let row = 0; row < size; row++) {
    const currentRow = [];

    for (let col = 0; col < size; col++) {
      currentRow.push(getCellValue(row, col, size, n));
    }

    matrix.push(currentRow);
  }

  return matrix;
}

// Print matrix
function printMatrix(matrix) {
  matrix.forEach(row => {
    console.log(row.join(" "));
  });
}

// Main function
function main() {
  const n = 4;

  try {
    validateInput(n);
    const matrix = generatePattern(n);
    printMatrix(matrix);
  } catch (error) {
    console.error(error.message);
  }
}

main();
