import React, { useState } from "react";

type FormProps = {
  onSubmit: Function;
}

function WelcomeScreen({ onSubmit }: FormProps) {
  const [firstPlayer, setFirstPlayer] = useState("");
  const [secondPlayer, setSecondPlayer] = useState("");


  const handleSubmit = (e: React.FormEvent) => {
    // Use custom treatment
    e.preventDefault();
    // Prevent submission when names are identical (case-insensitive, trimmed)
    if (firstPlayer.trim().toLowerCase() === secondPlayer.trim().toLowerCase()) {
      return;
    }


    onSubmit(firstPlayer, secondPlayer);
  };

  return (
    <div className="bg-component">
      <form
        onSubmit={handleSubmit}
        className="ui-background"
      >
        <h1 className="ui-title">Welcome to connect 4 !</h1>


        <div className="flex flex-col space-y-2 items-start">
          <label className="font-semibold text-gray-700">First Player Name</label>
          <input
            type="text"
            value={firstPlayer}
            onChange={(e) => setFirstPlayer(e.target.value)}
            className="w-full border border-red-400 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-300 text-gray-800"
            placeholder="Enter Red player's name"
            required
          />
        </div>

        <div className="flex flex-col space-y-2 items-start">
          <label className="font-semibold text-gray-700">Second Player Name</label>
          <input
            type="text"
            value={secondPlayer}
            onChange={(e) => setSecondPlayer(e.target.value)}
            className="w-full border border-yellow-400 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-yellow-300 text-gray-800"
            placeholder="Enter Yellow player's name"
            required
          />
        </div>

        {/* Error if names are the same */}
        { firstPlayer.trim().toLowerCase() === secondPlayer.trim().toLowerCase() && (
          <p className="text-sm text-red-600">Player names must be different.</p>
        )}

        <button
          type="submit"
          disabled={firstPlayer.trim() !== "" && secondPlayer.trim() !== "" && firstPlayer.trim().toLowerCase() === secondPlayer.trim().toLowerCase()}
          className={`ui-button ${firstPlayer.trim() !== "" && secondPlayer.trim() !== "" && firstPlayer.trim().toLowerCase() === secondPlayer.trim().toLowerCase() ? 'opacity-50 cursor-not-allowed hover:scale-100' : ''}`}
        >
          Start Game
        </button>
      </form>
    </div>
  );
}

export default WelcomeScreen;