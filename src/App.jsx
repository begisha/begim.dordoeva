import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, removeUser } from './redux/userSlice'; 
import { useUserStore } from './zustand/useUserStore';   
import './index.css'; 

function App() {
  const dispatch = useDispatch();

  const reduxUsers = useSelector((state) => state.users.items);
  const reduxLoading = useSelector((state) => state.users.loading);

  const { 
    users: zustandUsers, 
    getUsers, 
    deleteUser, 
    loading: zustandLoading 
  } = useUserStore();

  useEffect(() => {
    dispatch(fetchUsers()); 
    if (getUsers) {
      getUsers(); 
    }
  }, [dispatch, getUsers]);

  return (
    <div className="app-container">
      
      <div className="column">
        <h2>Redux Toolkit (API)</h2>
        {reduxLoading && <p className="loading-text">Загрузка...</p>}
        <div className="user-list">
          {reduxUsers && reduxUsers.map((user) => (
            <div key={user.id} className="user-item">
              <span>{user.name}</span>
              <button 
                className="delete-btn" 
                onClick={() => dispatch(removeUser(user.id))}
              >
                Удалить
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="column">
        <h2>Zustand (API)</h2>
        {zustandLoading && <p className="loading-text">Загрузка...</p>}
        <div className="user-list">
          {zustandUsers && zustandUsers.map((user) => (
            <div key={user.id} className="user-item">
              <span>{user.name}</span>
              <button 
                className="delete-btn" 
                onClick={() => deleteUser(user.id)}
              >
                Удалить
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default App;