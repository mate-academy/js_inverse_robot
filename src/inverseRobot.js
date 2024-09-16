'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const robotPart in robot) {
    if (robot[robotPart] in inversedRobot) {
      return null;
    }
    inversedRobot[robot[robotPart]] = robotPart;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
