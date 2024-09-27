'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const invRobot = {};
  // let count = 0;

  for (const key in robot) {
    if (Object.keys(invRobot).includes(robot[key])) {
      return null;
    } else {
      invRobot[robot[key]] = key;
    }
  }

  return invRobot;
}

module.exports = inverseRobot;
