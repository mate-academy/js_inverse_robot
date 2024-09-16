'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const invRobot = {};

  for (const key in robot) {
    if (invRobot.hasOwnProperty(robot[key])) {
      return null;
    } else {
      const newKey = robot[key];

      invRobot[newKey] = key;
    }
  }

  return invRobot;
}

module.exports = inverseRobot;
