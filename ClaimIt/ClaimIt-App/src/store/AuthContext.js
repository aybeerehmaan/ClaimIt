import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../utils/api';

const AuthContext = createContext(null);

const init = { user: null, token: null, loading: true, error: null };

function reducer(state, action) {
  switch (action.type) {
    case 'RESTORE_DONE':  return { ...state, loading: false };
    case 'AUTH_SUCCESS':  return { ...state, user: action.user, token: action.token, loading: false, error: null };
    case 'LOGOUT':        return { ...init, loading: false };
    case 'UPDATE_USER':   return { ...state, user: { ...state.user, ...action.user } };
    case 'SET_ERROR':     return { ...state, error: action.message, loading: false };
    case 'CLEAR_ERROR':   return { ...state, error: null };
    default:              return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, init);

  useEffect(() => {
    (async () => {
      try {
        const token   = await AsyncStorage.getItem('claimit_token');
        const userStr = await AsyncStorage.getItem('claimit_user');
        if (token && userStr) {
          dispatch({ type: 'AUTH_SUCCESS', user: JSON.parse(userStr), token });
        } else {
          dispatch({ type: 'RESTORE_DONE' });
        }
      } catch {
        dispatch({ type: 'RESTORE_DONE' });
      }
    })();
  }, []);

  async function login(email, password) {
    try {
      dispatch({ type: 'CLEAR_ERROR' });
      const res = await api.post('/auth/login', { email, password });
      await AsyncStorage.setItem('claimit_token', res.data.token);
      await AsyncStorage.setItem('claimit_user', JSON.stringify(res.data.user));
      dispatch({ type: 'AUTH_SUCCESS', user: res.data.user, token: res.data.token });
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Check your connection.';
      dispatch({ type: 'SET_ERROR', message: msg });
      return { success: false, message: msg };
    }
  }

  async function register(name, email, password) {
    try {
      dispatch({ type: 'CLEAR_ERROR' });
      const res = await api.post('/auth/register', { name, email, password });
      await AsyncStorage.setItem('claimit_token', res.data.token);
      await AsyncStorage.setItem('claimit_user', JSON.stringify(res.data.user));
      dispatch({ type: 'AUTH_SUCCESS', user: res.data.user, token: res.data.token });
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Check your connection.';
      dispatch({ type: 'SET_ERROR', message: msg });
      return { success: false, message: msg };
    }
  }

  async function logout() {
    await AsyncStorage.multiRemove(['claimit_token', 'claimit_user']);
    dispatch({ type: 'LOGOUT' });
  }

  function updateUser(updates) {
    const merged = { ...state.user, ...updates };
    dispatch({ type: 'UPDATE_USER', user: updates });
    AsyncStorage.setItem('claimit_user', JSON.stringify(merged));
  }

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);