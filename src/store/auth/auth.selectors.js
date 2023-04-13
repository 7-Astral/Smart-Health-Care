import { createSelector } from "reselect";

const selectAuth = (state) => state.auth;

export const selectSigninStatus = createSelector([selectAuth], (auth) => {
    return {
        signinSuccess: auth.signinSuccess,
        loading: auth.loading,
        error: auth.errorMessage,
        user: auth.user,
        auth:auth,
        doctor:auth.doctor
    };
});
