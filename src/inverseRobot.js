'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newR = {};

  for (const key in robot) {
    if (robot[key] in newR) {
      return null;
    }

    newR[robot[key]] = key;
  }

  return newR;
}

module.exports = inverseRobot;
