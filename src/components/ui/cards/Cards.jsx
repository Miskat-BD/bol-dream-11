import React, { useState } from 'react';
import { FaUserAlt } from 'react-icons/fa';
import { PiFlagDuotone } from "react-icons/pi";
import { toast } from 'react-toastify';
const Cards = ({ player, setCoin, coin, selectedPlayers, setSelectedPlayers }) => {

    const [isSelected, setIsSelected] = useState(false)
    const handlerChoosePlayer = () => {
        let newCoin =  coin - player.price;
        if(newCoin >= 0){
            setCoin(coin - player.price);
            
        } else{
            toast.error('Not enough coin to purchase this player')
            return;
        }
        toast.success(`${player.playerName} is Selected`)
        setIsSelected(true);
        setSelectedPlayers([...selectedPlayers, player])
    }
    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
                <figure>
                    <img
                        className='w-50'
                        src={player.playerImg}
                        alt="Shoes" />
                </figure>

                <div className="card-body">
                    <h2 className="card-title"> <FaUserAlt></FaUserAlt> {player.playerName}</h2>
                    <div className="flex justify-between items-center">
                        <div className="flex gap-2 items-center">
                            <PiFlagDuotone />
                            <p>{player.playerCountry}</p>
                        </div>
                        <button className='btn'>{player.playerType}</button>
                    </div>
                    <div className="divider"></div>
                    <div className="">
                        <p className='font-bold'>Rating ({player.rating})</p>
                    </div>

                    <div className="flex justify-between items-center">
                        <p className='font-bold'>{player.battingStyle}</p>
                        <p>{player.bowlingStyle}</p>
                    </div>
                    <div className="card-actions justify-between items-center">
                        <p className='font-bold'>Price: $ {player.price}</p>
                        <button className="btn"
                            onClick={handlerChoosePlayer}
                            disabled={isSelected ? true : false}
                        >
                            {isSelected ? 'Selected' : 'Choose Player'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cards;