'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const result = {};

  for (const i in robot) {
    if (result.hasOwnProperty(robot[i])) {
      return null;
    }
    result[robot[i]] = i;
  }

  return result;
}

module.exports = inverseRobot;
