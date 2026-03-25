import React from 'react';
 import { toast } from 'react-toastify';
import { Flag, ShieldUser } from 'lucide-react';

const SelectedPlayers = ({selectedPlayers, removePlayer, coin, setCoin}) => {
  if(selectedPlayers.length === 0) return(
    <div className='text-center text-gray-500'>
       <p className=''>No players selected yet.</p>
       <p className='text-sm'>Please choose players from Available section</p>
    </div>
  )



  return (
     <div className='grid grid-cols-1 md:grid-cols-3 justify-items-center max-w-[1180px] mx-auto mt-5 gap-3'>
        {selectedPlayers.map(player => {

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

        const removePlayerHandle = ()=>{
          toast.success(`${player_name} Remove successfully!`);
          removePlayer(id);
           setCoin(price + coin);
        }
        
        return(
         <div key={player.id} className="card bg-white w-96 shadow-sm">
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
                     


                     <p className='text-gray-900'><span className='font-semibold text-gray-900'>Rating : </span> {rating}</p>

                     <div className='flex'>
                           <p className='text-gray-900'>{batting_style}</p>
                           <p className='text-end text-gray-900'>{bowling_style}</p>
                     </div>

                    <div className='flex items-center justify-between'>
                         <p className='text-gray-900 font-semibold'>Price : {price}</p>

                           <div className="card-actions justify-end">
                              <button type="button"  onClick={removePlayerHandle} className="btn btn-xs">Remove</button>
                           </div>
                    </div>
                 </div>
            </div>
            )
        })}
      </div>
   );
};

export default SelectedPlayers;