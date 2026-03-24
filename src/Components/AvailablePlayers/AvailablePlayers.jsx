import React, { use } from 'react';
import Player from './Player';

const AvailablePlayers = ({PlayersPromise, SelectedBtn, selectedPlayers, setCoin, coin}) => {
    const playerData = use(PlayersPromise);
    

    return (
        <div className='grid grid-cols-1 md:grid-cols-3 justify-items-center max-w-[1180px] mx-auto mt-5 gap-3'>

            {
                playerData.map(player =>  
                <Player
                key={player.id} 
                player={player} 
                selectedPlayers={selectedPlayers} 
                SelectedBtn={()=>SelectedBtn(player)} 
                setCoin={setCoin} 
                coin={coin}
                ></Player>)
            }
         
        </div>
    );
};

export default AvailablePlayers;