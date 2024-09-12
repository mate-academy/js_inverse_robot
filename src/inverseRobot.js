'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inverseObj = {};

  for (const key in robot) {
    if (robot[key] in inverseObj) {
      return null;
    }
    inverseObj[robot[key]] = key;
  }

  return inverseObj;
}

module.exports = inverseRobot;
