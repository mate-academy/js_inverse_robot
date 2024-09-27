'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inversedRobot = {};

  for (const robotPart in robot) {
    const robotKeyValue = robot[robotPart];

    if (inversedRobot.hasOwnProperty(robotKeyValue)) {
      return null;
    }

    inversedRobot[robotKeyValue] = robotPart;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
