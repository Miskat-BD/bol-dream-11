import React, { use, useState } from 'react';
import AvailablePlayers from '../availablePlayers/AvailablePlayers';
import SelectedPlayers from '../selectedPlayers/SelectedPlayers';

const Players = ({playersPromise, setCoin, coin}) => {
    const playersData = use(playersPromise)
    const players = playersData.data
    // console.log(players);
    const [selectedType, setSelectedType] = useState('available');
    const [selectedPlayers, setSelectedPlayers] = useState([])
    return (
        <div className='my-16 container mx-auto'>
          <div className="flex justify-between my-4">
            {selectedType === 'available' ? <h1 className='text-[28px] font-bold'>Available Players</h1> : <h1 className='text-[28px] font-bold'>Selected Player ({selectedPlayers.length}/{players.length})</h1>}
            <div className="">
                <button onClick={()=> setSelectedType('available')} className={`btn ${selectedType === 'available' ? 'bg-[#E7FE29]' : ''} rounded-r-none rounded-l-xl`}>Available</button>
                <button onClick={()=> setSelectedType('selected')} className={`btn ${selectedType === 'selected' ? 'bg-[#E7FE29]': ''} rounded-l-none rounded-r-xl`}>Selected ({selectedPlayers.length})</button>
            </div>
          </div>
    {selectedType === 'available' ? <AvailablePlayers players={players} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} /> : <SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} setCoin={setCoin} coin={coin}/>}
        </div>
    );
};

export default Players;