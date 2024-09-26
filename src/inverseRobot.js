'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const invesedRobot = {};

  for (const key in robot) {
    if (invesedRobot[robot[key]] !== undefined) {
      return null;
    }
    invesedRobot[robot[key]] = key;
  }

  return invesedRobot;
}

module.exports = inverseRobot;
