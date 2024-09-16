'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};

  for (const key in robot) {
    const validKey = robot[key];

    if (repairedRobot.hasOwnProperty(validKey)) {
      return null;
    }

    repairedRobot[validKey] = key;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
