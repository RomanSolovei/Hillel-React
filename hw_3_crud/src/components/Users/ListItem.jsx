import React from 'react';
import Button from "../button/Button";

export default function ListItem({item, changeName, deleteItem}) {

  const getClassName = () => {
    const classes = ['list__item'];

    if (item.married) {
      classes.push('list__item--married');
    }

    return classes.join(' ');
  }

  return <li className={getClassName()}>{item.name}
    <Button handleClick={() => {changeName(item)}} title={'Change name'}/>
    <Button handleClick={() => {deleteItem(item)}} title={'Delete'}/>
  </li>
}