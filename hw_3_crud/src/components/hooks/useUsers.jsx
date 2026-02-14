import React, {useState, useEffect} from 'react';

import api from "../../services/api.js";

export default function UseUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await api.get();
      setUsers(response);
    } catch (error) {
      console.log('fetchUsers function', error);
    }
  }

  const changeName = async (item) => {
    const name = prompt('Change name', 'Lorem ipsum');
    try {
      await api.put(item.id, {name});
      fetchUsers();
    } catch (error) {
      console.log('changeName function', error);
    }

  }

  const deleteItem = async (item) => {
    try {
      await api.delete(item.id);
      fetchUsers();
    } catch (error) {
      console.log('deleteItem function', error);
    }
  }

  const addItem = async (item) => {
    try {
      await api.post(item);
      fetchUsers();
    } catch (err) {
      console.log('handleSubmit function', err);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return {users, changeName, deleteItem, addItem};
}