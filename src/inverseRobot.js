'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobots = {};

  for (const key in robot) {
    const value = robot[key];

    if (inversedRobots.hasOwnProperty(value)) {
      return null;
    }

    inversedRobots[value] = key;
  }

  return inversedRobots;
}

module.exports = inverseRobot;
