import { SHOW_PROCESS, HIDE_ALERT, SHOW_ALERT, HIDE_PROCESS, REDIRECT} from '../actions/actionTypes';
const initialState = {
  show_Alert: false,
  showProgress: false,
  showCancelButton: true,
  showConfirmButton: true,
  cancelText: "",
  confirmText: "",
  title: "Thông báo",
  message: "",
  redirect: {
    routename:"",
    param:{}
  }
};
const _showProcess = (state) => {
  return {
    ...state,
    showProgress: true
  };
};
const _redirect = (state, action) => {
  return {
    ...state,
    redirect: action.redirect
  };
};
const _hideProcess = (state) => {
  return {
    ...state,
    showProgress: false
  };
};
const _showAlert = (state, action) => {
  return {
    ...state,
    show_Alert: true,
    showProgress: false,
    showCancelButton: true,
    showConfirmButton: typeof showConfirmButton != "undefined" ? showConfirmButton : false,
    cancelText: "Đóng",
    confirmText: "Đồng ý",
    title: "Thông báo",
    message: action.mess
  };
};
const _hideAlert = (state) => {
  return {
    ...state,
    show_Alert: false,
    showProgress: false,
    showCancelButton: true,
    showConfirmButton: false,
    cancelText: "Đóng",
    confirmText: "",
    title: "Thông báo",
    message: ""
  };
};

const alertReducer = (state = initialState, action) => {
  switch (action.type) {
    case SHOW_PROCESS:
      return _showProcess(state);
    case HIDE_PROCESS:
      return _hideProcess(state);
    case SHOW_ALERT:
      return _showAlert(state, action);
    case HIDE_ALERT:
      return _hideAlert(state);
    case REDIRECT:
      return _redirect(state, action);
    default:
      return state;
  }
};

export default alertReducer;
