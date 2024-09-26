'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const fixedRobots = {};

  for (const key in robot) {
    if (robot[key] in fixedRobots) {
      return null;
    }
    fixedRobots[robot[key]] = key;
  }

  return fixedRobots;
}

module.exports = inverseRobot;
