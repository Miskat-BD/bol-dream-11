import React from 'react';
import { MdDelete } from 'react-icons/md';

const SelectedCards = ({player, handleDeleteSelectedplayer, i}) => {
    return (
        <div>
            <div className="flex justify-between items-center p-6 border rounded-md mb-4" key={i}>
                <div className="flex gap-4" >
                    <div className="">
                        <img className='h-18.75' src={player.playerImg} alt="" />
                    </div>
                    <div className="">
                        <h2 className='font-semibold'>{player.playerName}</h2>
                        <h2>{player.playerType}</h2>
                    </div>
                </div>
                <div className="">
                    <button className='btn text-red-500 rounded-full'
                        onClick={() => handleDeleteSelectedplayer(player)}
                    ><MdDelete /></button>
                </div>
            </div>
        </div>
    );
};

export default SelectedCards;