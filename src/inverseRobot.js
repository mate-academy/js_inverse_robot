'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const invRobot = {};

  for (const key in robot) {
    if (!invRobot[robot[key]]) {
      invRobot[robot[key]] = key;
    } else {
      return null;
    }
  }

  return invRobot;
}

module.exports = inverseRobot;
