
import { Platform } from 'react-native';
import SQLite from 'react-native-sqlite-storage';
// SQLite.DEBUG(true);
SQLite.enablePromise(false);
const database_name = 'app_db.db';
const database_version = '3.3';
const database_displayname = 'VssIdDB';
const database_size = 20 * 1024 * 1024;
let db = null;
const open = () => {
  if (db != null) {
    return db;
  }
  if (Platform.OS === 'android') {
    db = SQLite.openDatabase(
      database_name,
      database_version,
      database_displayname,
      database_size,
      () => { },
      () => { },
    );
  } else {
    db = SQLite.openDatabase({
      name: database_name,
      location: 'Documents',
      database_version,
      database_displayname,
      database_size,
    });
  }
  return db;
};
const close = () => {
  if (db) {
    db.close();
    db = null;
  }
};
const initDatabase = (success, failure) => {
  db = open();
  db.transaction(function (txn) {
    txn.executeSql(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='notify'",
      [],
      function (tx, res) {
        if (res.rows.length === 0) {
          tx.executeSql('DROP TABLE IF EXISTS notify');
          tx.executeSql(
            'CREATE TABLE IF NOT EXISTS notify(id INTEGER PRIMARY KEY AUTOINCREMENT, notifyId TEXT, noti_type TEXT, noti_des TEXT, noti_title TEXT, noti_content TEXT, created_at TEXT,status INTEGER,timestamp REAL)',
          );
          tx.executeSql(
            'CREATE UNIQUE INDEX idx_positions_title ON notify (notifyId)',
          );
        }
      },
    );
  });
};
const replaceNotify = (notify, success, failure) => {
  console.log("đmdmdmd", notify.data.Notify.created_at);
  if (notify.data.Notify.noti_title != null) {
    db = open();
    db.transaction(function (txn) {
      txn.executeSql(
        'INSERT OR REPLACE INTO notify(notifyId,noti_type,noti_title,noti_des,noti_content,created_at,status,timestamp) VALUES (?,?,?,?,?,?,?,?)',
        [
          notify.data.notifyId,
          notify.data.Notify.noti_type,
          notify.data.Notify.noti_title,
          notify.data.Notify.noti_des,
          notify.data.Notify.noti_content,
          notify.data.Notify.created_at,
          0,
          new Date().getTime()
        ],
        success,
        failure,
      );
    });
  }

};
const mergeNotify = (notify, success, failure) => {
  db = open();
  db.transaction(function (txn) {
    txn.executeSql(
      `SELECT * FROM notify WHERE notifyId ="${notify.data.notifyId}"`,
      [],
      (tx, results) => {
        let oldNotify = results.rows.length > 0 ? results.rows.item(0) : {};
        tx.executeSql(
          'INSERT OR REPLACE INTO notify(notifyId,noti_type,noti_title,noti_des,noti_content,created_at,status,timestamp) VALUES (?,?,?,?,?,?,?,?)',
          [
            notify.data.notifyId,
            notify.data.Notify.noti_type || oldNotify.noti_type,
            notify.data.Notify.noti_title || oldNotify.noti_title,
            notify.data.Notify.noti_des || oldNotify.noti_des,
            notify.data.Notify.noti_content || oldNotify.noti_content,
            notify.data.created_at || new Date().getTime(),
            0,
            new Date().getTime()
          ],
          success,
          failure,
        );
      },
    );
  });
};
const readNotify = (notifyId, success, failure) => {
  db = open();
  db.transaction(function (txn) {
    txn.executeSql(
      'UPDATE notify SET status = ? WHERE notifyId = ?',
      [1, notifyId],
      success,
      failure,
    );
  });
};
const readNotifyAll = (success, failure) => {
  db = open();
  db.transaction(function (txn) {
    txn.executeSql(
      'UPDATE notify SET status = ? where status=?',
      [1, 0],
      success,
      failure,
    );
  });
};
const deleteNotify = (notifyId, success, failure) => {
  db = open();
  db.transaction(function (txn) {
    txn.executeSql(
      'DELETE FROM notify WHERE notifyId = ?',
      [notifyId],
      success,
      failure,
    );
  });
};
const getNotifyList = (callback, count = 15) => {
  let SQL_QUERY = 'SELECT * FROM notify ORDER BY  timestamp DESC LIMIT ?'
  let PARAMS = [count];
  db = open();
  db.transaction(tx => {
    tx.executeSql(
      SQL_QUERY,
      PARAMS,
      (txTemp, results) => {
        let temp = [];
        if (results.rows.length > 0) {
          for (let i = 0; i < results.rows.length; ++i) {
            temp.push(results.rows.item(i));
          }
        }
        callback(temp);
      },
      () => {
        callback([]);
      },
    );
  });
};
const getCountNotification = (callback) => {
  db = open();
  db.transaction(tx => {
    tx.executeSql(
      'SELECT COUNT(*) AS count FROM notify WHERE  status=? and noti_type= ?',
      [0, 'cms'],
      (txTemp, results) => {
        callback(results.rows.item(0).count);
      },
    );
  });
};
const getCountNotificationIsLogin = (callback) => {
  db = open();
  db.transaction(tx => {
    tx.executeSql(
      'SELECT COUNT(*) AS count FROM notify WHERE status=?',
      [0],
      (txTemp, results) => {
        callback(results.rows.item(0).count);
      },
    );
  });
};
const getNotifyById = (id, callback) => {
  let SQL_QUERY = 'SELECT * FROM notify WHERE notifyId=?'
  db = open();
  db.transaction(tx => {
    tx.executeSql(
      SQL_QUERY,
      [id],
      (txTemp, results) => {
        let temp = [];
        if (results.rows.length > 0) {
          for (let i = 0; i < results.rows.length; ++i) {
            temp.push(results.rows.item(i));
          }
        }
        callback(temp);
      },
      () => {
        callback([]);
      },
    );
  });
};

export {
  open,
  close,
  initDatabase,
  replaceNotify,
  mergeNotify,
  readNotify,
  deleteNotify,
  getNotifyList,
  getCountNotification,
  getCountNotificationIsLogin,
  getNotifyById,
  readNotifyAll
};