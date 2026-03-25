import './App.css'
import Navber from './Components/Navber/Navber'
import AvailablePlayers from './Components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './Components/SelectedPlayers/SelectedPlayers'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Suspense, useState } from 'react'

const fetchPlayers = () =>{
 return fetch('/players.json').then(res => res.json());
}

const PlayersPromise = fetchPlayers();


function App() {

  const [coin, setCoin] = useState(10000000);


  const [toggle, setToggle] = useState(true);



   const [selectedPlayers, setSelectedPlayers] = useState([]);

  const SelectedBtn = (player) => {
   
    if (!selectedPlayers.find(p => p.id === player.id)) {
      setSelectedPlayers([...selectedPlayers, player]);
    }
  }

  const removePlayer = (id) => {
  const remove = selectedPlayers.filter(p => p.id !== id);
  setSelectedPlayers(remove);
};


  return (
    <>

     

     <Navber coin={coin}></Navber>
 
    <div className='flex justify-between max-w-[1180px] mx-3 md:mx-auto my-8 items-center '>
      <h1 className='text-2xl text-black font-semibold'>
        {
          toggle === true ? "Available Players" : `Selected Players(${selectedPlayers.length}/20)`
        }
        </h1> 

      <div className='flex'>
          <button 
          onClick={() => {setToggle(true)}} 
          className={`border-1 border-gray-400 border-r-0
           px-3 py-2 rounded-l-[12px] cursor-pointer font-medium text-gray-900 
           ${toggle === true ? "bg-lime-500" : ""}`}>
            Available
           </button>

          <button 
          onClick={() => {setToggle(false)}}
           className={`border-1 border-gray-400 border-l-0
            px-3 py-2 rounded-r-[12px] cursor-pointer font-medium text-gray-900 
            ${toggle === false ? "bg-lime-500" : ""}`}
            >Selected 
            <span>({selectedPlayers.length})</span>
            </button>
      </div>
      
    </div>

    {
      toggle === true ? <Suspense fallback={
       <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner text-info text-4xl"></span>
       </div>
        }>
       <AvailablePlayers 
       PlayersPromise={PlayersPromise} 
       SelectedBtn={SelectedBtn} 
       selectedPlayers={selectedPlayers} 
       setCoin={setCoin} 
       coin={coin}/>
     </Suspense> :  
     <SelectedPlayers 
     selectedPlayers={selectedPlayers} 
     removePlayer={removePlayer}
     coin={coin}
     setCoin={setCoin} 
     ></SelectedPlayers>
    }

    <ToastContainer />
    </>
  )
}

export default App;
