'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};

  for (const item in robot) {
    if (robot[item] in repairedRobot) {
      return null;
    }

    repairedRobot[robot[item]] = item;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
