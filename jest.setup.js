jest.mock('react-native-gesture-handler', () => {
  const React = require('react');
  const {View} = require('react-native');

  const MockGestureHandler = props =>
    React.createElement(View, props);

  return {
    GestureHandlerRootView: MockGestureHandler,
    PanGestureHandler: MockGestureHandler,
    TapGestureHandler: MockGestureHandler,
    LongPressGestureHandler: MockGestureHandler,
    FlingGestureHandler: MockGestureHandler,
    ForceTouchGestureHandler: MockGestureHandler,
    PinchGestureHandler: MockGestureHandler,
    RotationGestureHandler: MockGestureHandler,
    NativeViewGestureHandler: MockGestureHandler,
    RawButton: MockGestureHandler,
    BaseButton: MockGestureHandler,
    RectButton: MockGestureHandler,
    BorderlessButton: MockGestureHandler,
    TouchableOpacity: MockGestureHandler,
    TouchableHighlight: MockGestureHandler,
    TouchableWithoutFeedback: MockGestureHandler,
    Swipeable: MockGestureHandler,
    DrawerLayout: MockGestureHandler,
    Directions: {},
    State: {},
  };
});

jest.mock(
  '@react-native-async-storage/async-storage',
  () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('react-native-worklets', () =>
  require('react-native-worklets/lib/module/mock'),
);

jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock'),
);

jest.mock('@react-native-community/geolocation', () => ({
  getCurrentPosition: jest.fn(),
  watchPosition: jest.fn(),
  clearWatch: jest.fn(),
  stopObserving: jest.fn(),
  requestAuthorization: jest.fn(),
  setRNConfiguration: jest.fn(),
}));

jest.mock('@react-native-community/datetimepicker', () => {
  const React = require('react');
  const {View} = require('react-native');

  return {
    __esModule: true,
    default: props => React.createElement(View, props),
  };
});

jest.mock('react-native-maps', () => {
  const React = require('react');
  const {View} = require('react-native');

  const MockMapView = props => React.createElement(View, props);

  MockMapView.Marker = props => React.createElement(View, props);
  MockMapView.Polyline = props => React.createElement(View, props);
  MockMapView.Callout = props => React.createElement(View, props);
  MockMapView.Circle = props => React.createElement(View, props);

  return {
    __esModule: true,
    default: MockMapView,
    Marker: MockMapView.Marker,
    Polyline: MockMapView.Polyline,
    Callout: MockMapView.Callout,
    Circle: MockMapView.Circle,
  };
});

jest.mock('react-native-sound', () => {
  return jest.fn().mockImplementation(() => ({
    play: jest.fn(callback => callback && callback(true)),
    pause: jest.fn(),
    stop: jest.fn(),
    release: jest.fn(),
    setVolume: jest.fn(),
    setCurrentTime: jest.fn(),
    getCurrentTime: jest.fn(callback => callback && callback(0)),
    getDuration: jest.fn(() => 0),
    isLoaded: jest.fn(() => true),
  }));
});

jest.mock('react-native-maps-directions', () => {
  const React = require('react');
  const {View} = require('react-native');

  return {
    __esModule: true,
    default: props => React.createElement(View, props),
  };
});

jest.mock('react-native-image-picker', () => ({
  launchCamera: jest.fn(),
  launchImageLibrary: jest.fn(),
}));

jest.mock('react-native-webview', () => {
  const React = require('react');
  const {View} = require('react-native');

  return {
    WebView: props => React.createElement(View, props),
    default: props => React.createElement(View, props),
  };
});

jest.mock('react-native-video', () => {
  const React = require('react');
  const {View} = require('react-native');

  return {
    __esModule: true,
    default: props => React.createElement(View, props),
  };
});

jest.mock('socket.io-client', () => {
  const socket = {
    on: jest.fn(),
    off: jest.fn(),
    emit: jest.fn(),
    connect: jest.fn(),
    disconnect: jest.fn(),
    once: jest.fn(),
    removeAllListeners: jest.fn(),
  };

  return {
    io: jest.fn(() => socket),
  };
});