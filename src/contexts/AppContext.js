import { createContext, useContext, useReducer, useCallback } from 'react';

const AppContext = createContext();

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER':
      return { 
        ...state, 
        user: action.payload,
        loading: false 
      };
    case 'SET_LOADING':
      return { 
        ...state, 
        loading: action.payload 
      };
    case 'LOGOUT':
      return { 
        ...state, 
        user: null,
        loading: false 
      };
    case 'AUTH_CHECKED':
      return {
        ...state,
        authChecked: true
      };
    default:
      return state;
  }
};

const initialState = {
  user: null,
  loading: true,
  authChecked: false
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Use useCallback to prevent unnecessary re-renders
  const setUser = useCallback((user) => {
    dispatch({ type: 'SET_USER', payload: user });
  }, []);

  const setLoading = useCallback((loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    dispatch({ type: 'LOGOUT' });
  }, []);

  const value = {
    user: state.user,
    loading: state.loading,
    authChecked: state.authChecked,
    setUser,
    setLoading,
    logout,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};