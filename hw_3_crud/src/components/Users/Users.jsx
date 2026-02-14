import React from 'react';
import './style.css';

import useUsers from '../hooks/useUsers.jsx'
import List from "./List.jsx";
import Form from "./Form";

export default function Users() {

  const {users, changeName, deleteItem, addItem} = useUsers();

  return (
    <>
      <Form  addItem={addItem}/>
      <List users={users} changeName={changeName} deleteItem={deleteItem} />
    </>

  )
}