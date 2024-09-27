'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotInversed = {};

  for (const key in robot) {
    const robotKey = robot[key];

    if (robotInversed.hasOwnProperty(robotKey)) {
      return null;
    }

    robotInversed[robotKey] = key;
  }

  return robotInversed;
}

module.exports = inverseRobot;
