import React from 'react';

import Cards from '../ui/cards/Cards';

const AvailablePlayers = ({ players, setCoin, coin, selectedPlayers, setSelectedPlayers }) => {
    // console.log(players);
    return (
        <div className="">
            <div className='grid grid-cols-3 gap-5'>
            {
                players.map((player, i) => {
                    return <Cards key={i} player={player} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} ></Cards>
              
                }
                )
            }
            
        </div>
        </div>
    );
};

export default AvailablePlayers;