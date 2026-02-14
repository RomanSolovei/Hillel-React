import React, {useState, useRef} from 'react';

export default function Form({addItem}) {

  const [data, setData] = useState({
    name: 'Name',
    email: 'name@gmail.com',
    married: true
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    addItem(data);
  }

  const handleName = (e) => {
    setData(prevState => ({...prevState, name: e.target.value}));
  }

  const handleEmail = (e) => {
    setData(prevState => ({...prevState, email: e.target.value }));
  }
  const handleMarried = (e) => {
    setData(prevState => ({...prevState, married: e.target.checked }));
  }


  return (
    <form className={'form'} onSubmit={handleSubmit}>
      <label className={'field'}>
        Name: <input type="text" defaultValue={data.name} onChange={handleName}/>
      </label>
      <label className={'field'}>
        Email: <input type="email" defaultValue={data.email} onChange={handleEmail}/>
      </label>
      <label className={'field'}>
        Married: <input type="checkbox" defaultValue={data.married} onChange={handleMarried}/>
      </label>
      <button>Submit</button>
    </form>
  )
}