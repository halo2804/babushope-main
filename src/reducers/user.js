import { UPDATE_USER, UPDATE_USERHS, UPDATE_THONGBAO, UPDATE_THONGBAOROUTE, UPDATE_INTRO } from '../actions/actionTypes';
import { localNotificationService } from '../screen/ThongBao/Noti/LocalNotificationService';

const initialState = {
  userdata: {},
  loginStatus: 0, // -1 == loading, 0 = not logged in, 1 == logged in
  userdatahs: {},
  counttb: 0,
  thongbaoroute: {},
  intro: 1,
};
const updateUser = (state, action) => {
  let ud = action.userdata;
  console.log("dm asdassadasd", ud);
  return {
    ...state,
    userdata: ud,
    loginStatus: typeof ud.username!="undefined" ? 1 : 0
  };
};
const updateIntro = (state, action) => {
  return {
    ...state,
    intro: action.intro
  };
};
const updateThongbao = (state, action) => {
  localNotificationService.setBag(action.counttb);
  return {
    ...state,
    counttb: action.counttb
  };
};
const updateUserHs = (state, action) => {
  console.log("dm user hoc sinh", action.userdatahs);
  return {
    ...state,
    userdatahs: action.userdatahs,
  };
};
const updateRouteThongBao = (state, action) => {
  return {
    ...state,
    thongbaoroute: action.data,
  };
};


const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_USER:
      return updateUser(state, action);
    case UPDATE_USERHS:
      return updateUserHs(state, action);
    case UPDATE_THONGBAO:
      return updateThongbao(state, action);
    case UPDATE_THONGBAOROUTE:
      return updateRouteThongBao(state, action);
    case UPDATE_INTRO:
      return updateIntro(state, action);
    default:
      return state;
  }
};

export default userReducer;
