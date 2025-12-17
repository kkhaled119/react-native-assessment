import React from 'react';
import { StyleSheet } from 'react-native';
import { Provider } from 'react-redux';

import PostScreen from './src/screens/PostScreen';
import { store } from './src/redux/store';

const App = () => {
  return (
    <Provider store={store}>
      <PostScreen />
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({});
