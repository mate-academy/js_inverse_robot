'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inverseR = {};

  for (const key in robot) {
    for (const keys in inverseR) {
      if (robot[key] === keys) {
        return null;
      }
    }

    inverseR[robot[key]] = key;
  }

  return inverseR;
}

module.exports = inverseRobot;
