'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const value in robot) {
    const robotKey = robot[value];
    const robotValue = value;

    if (robotKey in inversedRobot) {
      return null;
    }

    inversedRobot[robotKey] = robotValue;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
