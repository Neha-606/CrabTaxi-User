
/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('@react-navigation/stack', () => {
  const actual = jest.requireActual('@react-navigation/stack');

  return {
    ...actual,
    createStackNavigator: () => {
      const Stack = actual.createStackNavigator();

      return Stack;
    },
  };
});

test('renders correctly', async () => {
  let renderer;

  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<App />);
  });

  expect(renderer).toBeDefined();

  await ReactTestRenderer.act(async () => {
    renderer.unmount();
  });
});
