'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const robotReverse = {};

  for (const key in robot) {
    robotReverse[robot[key]] = key;
  }

  if (Object.values(robot).length === Object.values(robotReverse).length) {
    return robotReverse;
  }

  return null;
}

module.exports = inverseRobot;
