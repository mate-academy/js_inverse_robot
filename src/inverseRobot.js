'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};
  const keys = Object.keys(robot);

  for (const key of keys) {
    if (repairedRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    repairedRobot[robot[key]] = key;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
