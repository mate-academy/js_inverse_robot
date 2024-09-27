'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const fixedRobot = {};

  for (const key in robot) {
    const robotKeyValue = robot[key];

    if (fixedRobot.hasOwnProperty(robotKeyValue)) {
      return null;
    }

    fixedRobot[robotKeyValue] = key;
  }

  return fixedRobot;
}

module.exports = inverseRobot;
