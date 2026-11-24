// Sample Puzzle (0 = empty cell) and its Solution
const initialBoard = [
  5,3,0, 0,7,0, 0,0,0,
  6,0,0, 1,9,5, 0,0,0,
  0,9,8, 0,0,0, 0,6,0,
  8,0,0, 0,6,0, 0,0,3,
  4,0,0, 8,0,3, 0,0,1,
  7,0,0, 0,2,0, 0,0,6,
  0,6,0, 0,0,0, 2,8,0,
  0,0,0, 4,1,9, 0,0,5,
  0,0,0, 0,8,0, 0,7,9
];

const solutionBoard = [
  5,3,4, 6,7,8, 9,1,2,
  6,7,2, 1,9,5, 3,4,8,
  1,9,8, 3,4,2, 5,6,7,
  8,5,9, 7,6,1, 4,2,3,
  4,2,6, 8,5,3, 7,9,1,
  7,1,3, 9,2,4, 8,5,6,
  9,6,1, 5,3,7, 2,8,4,
  2,8,7, 4,1,9, 6,3,5,
  3,4,5, 2,8,6, 1,7,9
];

// 1. Tab Switcher
function openTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
  document.getElementById(tabId).style.display = 'block';
}

// 2. Build the 9x9 Grid
function createBoard() {
  const board = document.getElementById('sudoku-board');
  board.innerHTML = '';

  initialBoard.forEach((num, index) => {
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 1;
    input.classList.add('cell');
    input.dataset.index = index;

    if (num !== 0) {
      input.value = num;
      input.disabled = true;
      input.classList.add('prefilled');
    } else {
      // Allow only numbers 1-9
      input.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^1-9]/g, '');
      });
    }
    board.appendChild(input);
  });
}

function checkValidity() {
    
}

// 3. Validate User Solution
function check_sudoku() {
  const cells = document.querySelectorAll('.cell');
  let isComplete = true;
  let hasErrors = false;

  cells.forEach((cell, index) => {
    const val = parseInt(cell.value);
    if (!val) {
      isComplete = false;
    } else if (val !== solutionBoard[index]) {
      cell.style.color = 'red';
      hasErrors = true;
    } else if (!cell.disabled) {
      cell.style.color = 'green';
    }
  });

  const status = document.getElementById('status-message');
  if (hasErrors) status.textContent = 'Some numbers are incorrect (highlighted in red).';
  else if (!isComplete) status.textContent = 'Looking good so far, keep going!';
  else status.textContent = 'Congratulations! You solved the Sudoku.';
}

function reset_sudoku() {
  document.getElementById('status-message').textContent = '';
  createBoard();
}

// Initialize on page load
createBoard();
