'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const revertedRobot = {};

  for (const key in robot) {
    if (revertedRobot[robot[key]]) {
      return null;
    }
    revertedRobot[robot[key]] = key;
  }

  return revertedRobot;
}

module.exports = inverseRobot;
