'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const key in robot) {
    const newKey = robot[key];
    const newValue = key;

    if (newKey in inversedRobot) {
      return null;
    }

    inversedRobot[newKey] = newValue;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
