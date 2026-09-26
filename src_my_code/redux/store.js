import { configureStore } from '@reduxjs/toolkit'
import { combineReducers } from 'redux'
import loginReducer from './reducers/loginReducer'
import permissionsReducer from './reducers/permissionsReducer'
import testFeaturesReducer from './reducers/testFeaturesReducer'
import dashboardReducer from './reducers/dashboardReducer'
import commonReducer from './reducers/commonReducer'

const appReducer = combineReducers({
    loginReducer,
    permissionsReducer,
    testFeaturesReducer,
    dashboardReducer,
    commonReducer
})

const store = configureStore({
    reducer: appReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            immutableCheck: false,
            serializableCheck: false
        }),
})

module.exports = {
    store
}