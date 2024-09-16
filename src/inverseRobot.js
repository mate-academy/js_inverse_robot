'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const key in robot) {
    const nameProperty = robot[key];

    if (newRobot.hasOwnProperty(nameProperty)) {
      return null;
    }
    newRobot[nameProperty] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
