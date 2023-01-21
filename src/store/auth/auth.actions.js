import AuthActionTypes from "./auth.types";

export const userSignin = (payload) => ({
    type: AuthActionTypes.SIGNIN_START,
    payload,
});

export const userSigninSuccess = (payload) => ({
    type: AuthActionTypes.SIGNIN_SUCCESS,
    payload,
});

export const userSigninFailure = (payload) => ({
    type: AuthActionTypes.SIGNIN_FAILURE,
    payload,
});

export const userSignOut = (payload) => ({
    type: AuthActionTypes.SIGN_OUT,
    payload,
});
