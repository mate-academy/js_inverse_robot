'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const part in robot) {
    const key = robot[part];
    const value = part;

    if (newRobot.hasOwnProperty(key)) {
      return null;
    }

    newRobot[key] = value;
  }

  return newRobot;
}

module.exports = inverseRobot;
