async function loadMazes() {

    const response = await fetch("mazes.json");

    if (!response.ok) {
        throw new Error("Unable to load maze configurations.");
    }

    const mazes = await response.json();

    const libraryElement =
        document.getElementById("maze-library");

    libraryElement.replaceChildren();

    for (const maze of mazes) {

        const mazeElement = renderMaze(maze);

        libraryElement.appendChild(mazeElement);
    }
}

loadMazes().catch(error => {
    console.error(error);

    document.getElementById("maze-library").textContent =
        "Unable to load the maze library.";
});

function renderMaze(maze) {

    const mazeElement = document.createElement("div");
    mazeElement.classList.add("maze");

    const nameElement = document.createElement("h2");
    nameElement.textContent = maze.id + " - " + maze.name;

    const boardElement = document.createElement("div");
    boardElement.classList.add("maze-board");

    for (let row = 0; row < maze.board.length; row++) {

        for (let col = 0; col < maze.board[row].length; col++) {

            const cellValue = maze.board[row][col];

            const cell = document.createElement("div");
            cell.classList.add("maze-cell");

            switch (cellValue) {

                case "#":
                    cell.classList.add("barrier");
                    break;

                case "S":
                    cell.classList.add("start");
                    cell.textContent = "S";
                    break;

                case "F":
                    cell.classList.add("finish");
                    cell.textContent = "F";
                    break;
            }

            boardElement.appendChild(cell);
        }
    }

    mazeElement.appendChild(nameElement);
    mazeElement.appendChild(boardElement);

    return mazeElement;
}

renderMaze(maze);