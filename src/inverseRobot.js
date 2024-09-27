'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const buildRobots = {};

  for (const key in robot) {
    if (buildRobots.hasOwnProperty(robot[key])) {
      return null;
    }
    buildRobots[robot[key]] = key;
  }

  return buildRobots;
}

module.exports = inverseRobot;
