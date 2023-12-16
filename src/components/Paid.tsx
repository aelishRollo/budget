import React, { useState } from 'react';

interface PaidProps {
  name: string;
}

const Paid: React.FC<PaidProps> = ({ name }) => {
  const [lastPaidDate, setLastPaidDate] = useState<string>('');

  const handlePayment = () => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const monthIndex = currentDate.getMonth(); // Months are 0-indexed
    const day = currentDate.getDate();

    const monthNames = ["January", "February", "March", "April", "May", "June",
                        "July", "August", "September", "October", "November", "December"];
    const monthName = monthNames[monthIndex];

    const formattedDate = `${monthName} ${day}, ${year}`;
    setLastPaidDate(formattedDate);
  };

  return (
    <div>
      <button onClick={handlePayment}>Mark {name} as Paid</button>
      {lastPaidDate && <p>{name} last paid on {lastPaidDate}</p>}
    </div>
  );
};

export default Paid;
