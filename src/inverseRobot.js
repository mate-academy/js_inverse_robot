'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const part in robot) {
    const robotPart = robot[part];

    if (robotPart in newRobot) {
      return null;
    }
    newRobot[robotPart] = part;
  }

  return newRobot;
}

module.exports = inverseRobot;
