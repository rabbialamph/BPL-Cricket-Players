import { Flag, ShieldUser } from 'lucide-react';
import React from 'react';
 import { toast } from 'react-toastify';

const Player = ({player, SelectedBtn, selectedPlayers, setCoin, coin}) => {
    
    
    const {
        player_image, 
        player_name, 
        player_country, 
        playing_role, 
        rating, 
        batting_style, 
        bowling_style, 
        price, 
        id
    } = player;

    const handleclick = ()=> {
       let newCoin = coin - price;
       if(newCoin >= 0){
         setCoin(coin - price);
       }else{
        toast.success(`${player_name} Not enough coin to purchase this players`);
        return;
       }
        toast.success(`${player_name} selected successfully!`);
        SelectedBtn(player); 
    }

   const isSelected = selectedPlayers.find(p => p.id === id);
    return (
        <div>

             <div className="card bg-white w-96 shadow-sm">
                 <figure>
                     <img className='h-60 w-full'
                        src={player_image}
                        alt={player_name} />
                 </figure>

                 <div className="card-body">
                     <h2 className="card-title text-2xl text-black"><ShieldUser></ShieldUser> {player_name}</h2>


                     <div className='flex justify-between items-center  my-3 border-b-1 border-gray-300 pb-3'>
                           <div className='flex items-center gap-1 text-gray-600'>
                             <Flag></Flag> 
                             <p className='text-gray-400 text-2xl text-gray-600'>{player_country}</p>
                           </div>

                            <button className='bg-gray-600 text-white px-2 py-0.5 rounded-2xl text-center'>{playing_role}</button>
                     </div>
                     


                     <p className='text-gray-900'>
                        <span className='font-semibold text-gray-900'>Rating : </span> {rating}
                      </p>

                     <div className='flex'>
                           <p className='text-gray-900'>{batting_style}</p>
                           <p className='text-end text-gray-900'>{bowling_style}</p>
                     </div>

                    <div className='flex items-center justify-between'>
                    <p className='text-gray-900 font-semibold'>Price : {price}</p>
                     <div className="card-actions justify-end">
                       <button type="button" 
                       disabled={isSelected ? true : false} 
                       onClick={handleclick} className="btn btn-xs">
                        {
                            isSelected ? "Selected" : "Choose Players"
                        }
                       </button>
                     </div>
                    </div>
                     
                 </div>
            </div> 
            
        </div>
    );
};

export default Player;