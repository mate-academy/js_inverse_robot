'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let android = {};

  for (const key in robot) {
    if (android.hasOwnProperty([robot[key]])) {
      android = null;
      break;
    }
    android[robot[key]] = key;
  }

  return android;
}

module.exports = inverseRobot;
