import './GuestInfo.css';

export default function GuestInfo({totalGuests, rsvpGuests, notRsvpGuests}) {
  return (
    <div className="guest-info">
      <div>
        <p>Total Guests</p>
        <p><strong>{totalGuests}</strong></p>
      </div>
      <div>
        <p>Confirmed</p>
        <p><strong>{rsvpGuests}</strong></p>
      </div>
      <div>
        <p>Pending</p>
        <p><strong>{notRsvpGuests}</strong></p>
      </div>
    </div>
  );
}
