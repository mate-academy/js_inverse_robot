'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const repairedRobot = {};

  for (const key in robot) {
    if (repairedRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    const property = robot[key];

    repairedRobot[property] = key;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
