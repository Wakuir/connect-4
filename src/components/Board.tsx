import { useEffect } from "react";
import Token from "./Token"

const cellWidth: number = 3.5;
const cellSpacing = 1;
const boardPadding: number = 1;

type TokenInfo = {
    colIndex: number;
    rowIndex: number;
};

type BoardProps = {
    cancelAction: Function;
    placeAction: Function;
    cells: Array<Array<string>>;
    defaultColor: string;
    playerName: string;
    playerColor: string;
    playerColorStyles: { [key: string]: string }; // color: color style class
    lastPlacedToken: TokenInfo;
    ended: boolean;
};

function Board({ cancelAction, placeAction, cells, defaultColor, playerName, playerColor, playerColorStyles, lastPlacedToken, ended }: BoardProps) {
    // Prevent from starting a game without set player names. It happened when deployed on a server after a refresh.
    if (playerName === undefined || playerName.length === 0) {
        useEffect(() => {
            cancelAction();
        });
    }

    const cols = cells.length;
    const rows = cells[0].length;

    const colHeight: number = cellWidth * rows + (rows - 1) * cellSpacing;
    const colWidth: number = cellWidth + cellSpacing
    const boardHeight: number = colHeight + 2 * boardPadding;
    const boardWidth: number = cols * (cellWidth + cellSpacing) + 2 * boardPadding;

    return (
        <>
            {!ended && 
            <div className="ui-background mb-4">
                <h2 className='ui-title mb-0'>
                    It's <span className={playerColorStyles[playerColor]}>{playerName}</span>'s turn !
                </h2>
            </div>}
            <div style={{
                width: `${boardWidth}rem`,
                height: `${boardHeight}rem`
            }}
                className='relative bg-blue-500 p-4 border-4 border-gray-500 rounded-2xl'>
                {/* Iterate over columns */}
                {cells.map((col, colIndex) => (
                    // Place a div that contains the column
                    <div key={colIndex}
                        style={{
                            paddingLeft: `${cellSpacing / 2}rem`,
                            width: `${colWidth}rem`,
                            height: `${colHeight}rem`,
                            left: getColumnOffset(colIndex)
                        }}
                        className="absolute"
                        onClick={() => addToken(cells, colIndex, playerColor, defaultColor, placeAction)}
                        onMouseOver={() => { }}>
                        {/* Iterate over rows */}
                        {col.map((cell, rowIndex) => (
                            <div>
                                {/* Add a fixed token in the default color so a slot doesn't disappear magically */}
                                {(colIndex === lastPlacedToken.colIndex && rowIndex === lastPlacedToken.rowIndex) &&
                                    <Token
                                        key={`${colIndex}-${rowIndex}-slot`}
                                        color={defaultColor}
                                        cellY={rowIndex}
                                        cellWidth={cellWidth}
                                        cellSpacing={cellSpacing}
                                        animate={false}
                                    />}
                                <Token
                                    key={`${colIndex}-${rowIndex}`}
                                    color={cell}
                                    cellY={rowIndex}
                                    cellWidth={cellWidth}
                                    cellSpacing={cellSpacing}
                                    animate={colIndex === lastPlacedToken.colIndex && rowIndex === lastPlacedToken.rowIndex}
                                />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </>
    )
}

//Returns the left offset for a given column
function getColumnOffset(colIndex: number) {
    return `${colIndex * cellWidth + colIndex * cellSpacing + boardPadding}rem`;
}

// Tries to add a token at a specific column. If it can be placed, displays it and makes it fall.
// Returns true if it was possible, false otherwise
function addToken(cells: Array<Array<string>>, colIndex: number, playerColor: string, defaultColor: string, playAction: Function): void {
    let rowIndex: number = getLowestEmptyRow(cells, colIndex, defaultColor);

    if (rowIndex >= 0) {
        playAction(colIndex, rowIndex, playerColor);
    }
}

function getLowestEmptyRow(cells: Array<Array<string>>, colIndex: number, defaultColor: string): number {
    const col = cells[colIndex];

    let rowIndex: number = 0;

    // Iterate the column from top to bottom
    while (rowIndex < col.length) {
        // Get out of the loop when we find an occupied cell
        if (col[rowIndex] !== defaultColor) break;
        rowIndex++;
    }

    return rowIndex - 1;
}

export default Board