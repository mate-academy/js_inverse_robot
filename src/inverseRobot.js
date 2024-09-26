'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let obj = {};

  for (const p in robot) {
    const key = robot[p];
    const value = p;

    if (obj.hasOwnProperty(key)) {
      obj = null;
      break;
    }

    obj[key] = value;
  }

  return obj;
}

module.exports = inverseRobot;
