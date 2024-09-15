'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inversedRobot = {};

  for (const key in robot) {
    const inverseKey = robot[key];
    const inverseValue = key;

    if (inversedRobot.hasOwnProperty(inverseKey)) {
      return null;
    }
    inversedRobot[inverseKey] = inverseValue;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
