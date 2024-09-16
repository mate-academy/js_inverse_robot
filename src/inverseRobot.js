'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobots = {};

  for (const [key, value] of Object.entries(robot)) {
    if (inversedRobots.hasOwnProperty(value)) {
      return null;
    }

    inversedRobots[value] = key;
  }

  return inversedRobots;
}

module.exports = inverseRobot;
