export function generateMaze(size) {
  const maze = Array(size).fill().map(() => Array(size).fill(1)); // 1 - стена, 0 - путь
  const stack = [[1, 1]];
  maze[1][1] = 0;

  const directions = [
    [0, 2],
    [0, -2],
    [2, 0],
    [-2, 0]
  ];

  while (stack.length > 0) {
    const [x, y] = stack.pop();
    const shuffled = directions.sort(() => Math.random() - 0.5);
    for (let [dx, dy] of shuffled) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx > 0 && ny > 0 && nx < size - 1 && ny < size - 1 && maze[nx][ny] === 1) {
        maze[nx - dx / 2][ny - dy / 2] = 0;
        maze[nx][ny] = 0;
        stack.push([nx, ny]);
      }
    }
  }

  maze[size - 2][size - 2] = 2; // выход
  return maze;
}
