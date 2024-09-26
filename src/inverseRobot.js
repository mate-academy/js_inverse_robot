'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  const reverseRobot = {};

  for (const key in robot) {
    if (!reverseRobot[robot[key]]) {
      reverseRobot[robot[key]] = key;
    } else {
      return null;
    }
  }

  return reverseRobot;
}

module.exports = inverseRobot;
