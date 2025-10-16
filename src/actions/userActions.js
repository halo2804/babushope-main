import { UPDATE_USER, UPDATE_THONGBAO,UPDATE_THONGBAOROUTE,UPDATE_INTRO } from './actionTypes';
const updateUser = (userdata) => {
  return {
    type: UPDATE_USER,
    userdata: userdata,
  };
};
const updateThongbao = (counttb) => {
  return {
    type: UPDATE_THONGBAO,
    counttb: counttb,
  };
};
const updateIntro = (intro) => {
  console.log("dm ",intro)
  return {
    type: UPDATE_INTRO,
    intro: intro,
  };
};
const updateRouteThongBao =
  (data) => {
    console.log("router",data);
    return {
      type: UPDATE_THONGBAOROUTE,
      data: data,
    };
  };

export { updateUser, updateThongbao,updateRouteThongBao,updateIntro };
