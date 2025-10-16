import {UPDATE_USERHS} from './actionTypes';

const updateUserHS = (userdatahs) => {
  return {
    type: UPDATE_USERHS,
    userdatahs: userdatahs,
  };
};

export {updateUserHS};
