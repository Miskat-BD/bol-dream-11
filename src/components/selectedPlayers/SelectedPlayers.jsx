import React from 'react';
import SelectedCards from '../ui/cards/SelectedCards';

const SelectedPlayers = ({ selectedPlayers, setSelectedPlayers, coin, setCoin }) => {
    // console.log(selectedPlayers);
    const handleDeleteSelectedplayer = (player) => {
        const filterPlayers = selectedPlayers.filter(selectedPlayer => selectedPlayer.playerName !== player.playerName);
        setSelectedPlayers(filterPlayers)
        setCoin(coin + player.price)
    }
    return (
        <div>
            {
                selectedPlayers.length === 0 ? (
                    <div className="text-center">
                        <h2>No Players Selected yet</h2>
                        <h2>Go to available tab select the players</h2>
                    </div>
                ) :
                    selectedPlayers.map((player, i) => {
                        return (
                            <SelectedCards handleDeleteSelectedplayer={handleDeleteSelectedplayer} player={player} key={i} />
                        )
                    })
            }
        </div>

    );
};

export default SelectedPlayers;