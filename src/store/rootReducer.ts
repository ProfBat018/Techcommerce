// store/rootReducer.ts
import { combineReducers } from 'redux';
import { i18nReducer } from 'react-redux-i18n';
// Импортируйте другие редьюсеры

const rootReducer = combineReducers({
  i18n: i18nReducer,
  // другие редьюсеры
});

export default rootReducer;
