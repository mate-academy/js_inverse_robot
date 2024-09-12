'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const originalKey in robot) {
    const inversedKey = robot[originalKey];
    const inversedValue = originalKey;

    if (inversedKey in inversedRobot) {
      return null;
    }

    inversedRobot[inversedKey] = inversedValue;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
