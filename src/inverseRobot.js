'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};

  for (const key in robot) {
    const repairedKey = robot[key];

    if (repairedRobot.hasOwnProperty(repairedKey)) {
      return null;
    }

    repairedRobot[repairedKey] = key;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
