import { SHOW_PROCESS, HIDE_ALERT, SHOW_ALERT, HIDE_PROCESS,REDIRECT } from './actionTypes';
const showProcess = () => {
  return {
    type: SHOW_PROCESS,

  };
};
const hideProcess = (state) => {
  return {
    type: HIDE_PROCESS,

  };
};
const showAlert = (mess,callback) => {
  return {
    type: SHOW_ALERT,
    mess:mess,
    callback:callback
  };
};
const hideAlert = () => {
  return {
    type: HIDE_ALERT,
  };
};
const redirect = (redirect) => {
  return {
    type: REDIRECT,
    redirect:redirect
  };
};



export { showProcess,hideProcess,showAlert,hideAlert,redirect };
