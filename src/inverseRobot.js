'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const swapKey in robot) {
    if (result.hasOwnProperty(robot[swapKey])) {
      return null;
    }

    result[robot[swapKey]] = swapKey;
  }

  return result;
}

module.exports = inverseRobot;
