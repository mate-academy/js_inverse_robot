'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const res = {};

  for (const i in robot) {
    if (res[robot[i]] !== undefined) {
      return null;
    }
    res[robot[i]] = i;
  }

  return res;
}

module.exports = inverseRobot;
