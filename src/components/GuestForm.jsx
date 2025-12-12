import { useState } from 'react';
import './GuestForm.css';
export default function GuestForm({onAddGuest}) {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [rsvp, setRsvp]= useState(false);
    function handleSubmit(e){
        e.preventDefault();
        if(name.trim()=== '' || email.trim()=== ''){
            return;
        }
        const guest={name, email, rsvp};
        onAddGuest(guest);
        console.log("Form Data: ",guest);
        setName('');
        setEmail('');
        setRsvp(false);
    }

    return (
    <>
        <form onSubmit={handleSubmit} className="guest-form" >
        <input
            type="text"
            name="inputField"
            placeholder="Enter Name for Guest"
            value={name}
            onChange={(e)=>{
                setName(e.target.value);  
            }}
        />
        <input
            type="email"
            name="emailField"
            placeholder="Enter Email for Guest"
            value={email}
            onChange={(e)=>{
                 setEmail(e.target.value);
            }}
        />
        <button type="submit">submit</button>
        </form>
    </>
    );
    }
