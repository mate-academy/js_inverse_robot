'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const key in robot) {
    const inverseKey = robot[key];

    if (inverseKey in inversedRobot) {
      return null;
    }
    inversedRobot[inverseKey] = key;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
