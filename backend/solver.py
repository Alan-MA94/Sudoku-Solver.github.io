def solve_sudoku(grid):
    def is_valid(r, c, val):
        for i in range(9):
            if grid[r][i] == val or grid[i][c] == val:
                return False
        br, bc = 3 * (r // 3), 3 * (c // 3)
        for i in range(br, br + 3):
            for j in range(bc, bc + 3):
                if grid[i][j] == val:
                    return False
        return True

    def find_empty():
        for i in range(9):
            for j in range(9):
                if grid[i][j] == 0:
                    return i, j
        return None

    empty = find_empty()
    if not empty:
        return True
    r, c = empty
    for val in range(1, 10):
        if is_valid(r, c, val):
            grid[r][c] = val
            if solve_sudoku(grid):
                return True
            grid[r][c] = 0
    return False



