type GameOverProps = {
  backHomeAction: Function;
  playAgainAction: Function;
  displayHistoryAction: Function;
  win: boolean;
  winner: string; // Only if win is true
  winnerColor: string;
  playerColorStyles: { [key: string]: string }; // color: color style class
}

function GameOver({ backHomeAction, playAgainAction, displayHistoryAction, win, winner, winnerColor, playerColorStyles }: GameOverProps) {
  // If win or winner is undefined, redirect back home
  if (win === undefined || winner === undefined) {
    backHomeAction();
  }

  return (
    <div className="ui-background absolute w-cen">

      {win ? (
        <h1 className={`ui-title`}><span className={`${playerColorStyles[winnerColor]}`}>{winner}</span> wins!</h1>
      ) : (
        <h1 className="ui-title">It's a draw!</h1>
      )}
      <div className="flex justify-center horizontal space-x-4">
        <button
          onClick={() => backHomeAction()}
          className="ui-button"
        >
          Back Home
        </button>
        <button
          onClick={() => playAgainAction()}
          className="ui-button"
        >
          Play Again
        </button>
      </div>

      <button
        onClick={() => displayHistoryAction()}
        className="ui-button"
      >
        View History
      </button>
    </div>
  )
}

export default GameOver