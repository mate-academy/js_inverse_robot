'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inverse = {};

  for (const robotPart in robot) {
    const robotValue = robot[robotPart];

    if (inverse.hasOwnProperty(robotValue)) {
      return null;
    }

    inverse[robotValue] = robotPart;
  }

  return inverse;
}

module.exports = inverseRobot;
