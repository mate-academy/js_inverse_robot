'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobots = {};

  for (const key in robot) {
    const value = robot[key];

    if (newRobots.hasOwnProperty(value)) {
      return null;
    }

    newRobots[value] = key;
  }

  return newRobots;
}

module.exports = inverseRobot;
