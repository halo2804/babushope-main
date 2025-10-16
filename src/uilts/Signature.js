import { Component } from 'react';
// import { sha256, sha224 } from 'js-sha256';
import hmacSHA256 from 'crypto-js/hmac-sha256';
import Const from './const';
export default class Signature extends Component {
    static makeSign = (url,params) => {
       return hmacSHA256(url+"|"+JSON.stringify(params),Const.barbucode);
    }
}