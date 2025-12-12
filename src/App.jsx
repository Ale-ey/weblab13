import {useState, useMemo, useEffect} from 'react';
import GuestForm from './components/GuestForm.jsx'
import GuestList from './components/GuestList.jsx'
import GuestInfo from './components/GuestInfo.jsx'
import './App.css'



function App() {
  const [guests, setGuests]= useState([]);
  
  // useEffect to demonstrate delayed state updates
  useEffect(() => {
    console.log('State updated! Current guests:', guests);
    console.log('Total guests:', guests.length);
  }, [guests]);
  
  function addGuest(guest){
    console.log('Adding guest, current state before update:', guests);
    setGuests([...guests, guest]);
    console.log("old state:", guests);
  }
  
  function toggleRsvp(id){
    console.log('Toggling RSVP for guest', id, 'current state:', guests);
    setGuests(guests.map((guest, index) => {
      if(index === id){
        return {...guest, rsvp: !guest.rsvp};
      }
      return guest;
    }));
    console.log("old state:", guests);
  }
  
  function removeGuest(id){
    console.log('Removing guest at index', id);
    setGuests(guests.filter((_, index) => index !== id));
  }
  
  function updateGuest(id, updatedGuest){
    console.log('Updating guest at index', id, 'with:', updatedGuest);
    setGuests(guests.map((guest, index) => {
      if(index === id){
        return {...guest, ...updatedGuest};
      }
      return guest;
    }));
  }





  const totalGuests = useMemo(() => guests.length, [guests]);
  const rsvpGuests = useMemo(() => guests.filter(g => g.rsvp).length, [guests]);
  const notRsvpGuests = useMemo(() => totalGuests - rsvpGuests, [totalGuests, rsvpGuests]);


  return (
    <>
      <h1>Guest Listing System</h1>
      <GuestForm onAddGuest = {addGuest}/>
      <GuestInfo 
        totalGuests={totalGuests} 
        rsvpGuests={rsvpGuests} 
        notRsvpGuests={notRsvpGuests} 
      />
      <GuestList 
        guests={guests} 
        toggleRsvp={toggleRsvp}
        removeGuest={removeGuest}
        updateGuest={updateGuest}
      />
    </>
  )
}

export default App
