type HistoryProps = {
    playerColorStyles: { [key: string]: string };
}

type GameRecap = {
    date: string;
    players: { [key: string]: string }; // name: color
    winnerName: string;
    gameId?: string
};

function History({ playerColorStyles }: HistoryProps) {

    const history = localStorage.getItem("gameHistory");
    const historyArray: GameRecap[] = history ? JSON.parse(history) : [];

    return (
        <div className="bg-component">
            <div className="ui-background">
                <h1 className="ui-title">Game History</h1>
                <div className="overflow-y-auto max-h-96">
                    {historyArray.length === 0 ? (
                        <p className="text-gray-700">No game history available.</p>
                    ) : (
                        <div className="space-y-4">
                            {historyArray.map((entry, index) => (
                                <div key={entry.gameId || index} className="p-4 bg-gray-300 rounded-lg shadow space-y-2">
                                    <p className="ui-text font-semibold">Date: {entry.date}</p>
                                    {<div className="flex items-center justify-between">
                                            <p className="ui-text"> 
                                                <span className={`mr-2 font-bold ${playerColorStyles[Object.values(entry.players)[0] || ""]}`}>{Object.keys(entry.players)[0]}</span>
                                                vs
                                                <span className={`ml-2 font-bold ${playerColorStyles[Object.values(entry.players)[1] || ""]}`}>{Object.keys(entry.players)[1]}</span></p>
                                            <p className="ui-text font-semibold">Winner: <span className={`font-bold ${playerColorStyles[entry.players[entry.winnerName] || ""]}`}>{entry.winnerName}</span></p>
                                        </div>
                                    }
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <button
                    onClick={() => window.history.back()}
                    className="ui-button mt-4">
                    Back
                </button>
            </div>
        </div>
    )
}

export default History
export type { GameRecap };