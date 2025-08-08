
import React from 'react';
import { Provider } from 'react-redux';
import store from './src/component/redux/store';
import TodoList from './src/screen/TodoList';

const App = () => {
  return (
    <Provider store={store}>
      <TodoList />
    </Provider>
  );
};

export default App;
