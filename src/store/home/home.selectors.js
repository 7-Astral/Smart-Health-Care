import { createSelector } from 'reselect';

const selectData = state => state.home;

export const selectHomeDataStatus = createSelector(
    [selectData],
    home => { return { 'initialSynced': home.initialSynced, 'syncinghome': home.syncinghome, 'message': home.message } }
);