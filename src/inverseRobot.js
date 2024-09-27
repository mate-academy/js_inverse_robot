'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  const obj = {};

  for (const key in robot) {
    if (obj.hasOwnProperty(robot[key])) {
      return null;
    }
    obj[robot[key]] = key;
  }

  return obj;
}

module.exports = inverseRobot;
