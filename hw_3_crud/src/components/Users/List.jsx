import React from 'react';
import ListItem from "./ListItem";

export default function List({users, changeName, deleteItem}) {

  const sortedList = users.sort((a,b) => b.married - a.married);

  return sortedList.length
    ?
    <ul>{users.map((item) =>
      <ListItem key={item.id} item={item} changeName={changeName} deleteItem={deleteItem}/>
    )}</ul>
    :
    null
}