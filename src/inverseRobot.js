'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const robotInverse = {};

  for (const key in robot) {
    if (robotInverse.hasOwnProperty(robot[key])) {
      return null;
    } else {
      robotInverse[robot[key]] = key;
    }
  }

  return robotInverse;
}

module.exports = inverseRobot;
