import AuthActionTypes from "./auth.types";

// Set the reducers initial state.
const INITIAL_STATE = {
    loading: false,
    signinSuccess: null,
    errorMessage: null,
    user: null,
};

// Define scenarios for reducers.
const authReducer = (state = INITIAL_STATE, action) => {
    switch (action.type) {
        case AuthActionTypes.SIGNIN_SUCCESS:
            return {
                ...state,
                signinSuccess: action.payload.signinSuccess,
                loading: action.payload.loading,
                user: action.payload.user,
            };
        case AuthActionTypes.SIGNIN_FAILURE:
            return {
                ...state,
                signinSuccess: action.payload.signinSuccess,
                loading: action.payload.loading,
                errorMessage: action.payload.err,
            };
        case AuthActionTypes.SIGN_OUT:
            return {
                ...state,
                user: null,
            };
        default:
            return state;
    }
};

export default authReducer;
