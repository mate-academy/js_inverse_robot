'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const correctRobot = {};

  for (const key in robot) {
    if (robot.length !== 0) {
      if (correctRobot[robot[key]]) {
        return null;
      }

      correctRobot[robot[key]] = key;
    }
  }

  return correctRobot;
}

module.exports = inverseRobot;
