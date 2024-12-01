'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRoot = {};

  for (const key in robot) {
    const robotKey = robot[key];

    if (!inversedRoot.hasOwnProperty(robotKey)) {
      inversedRoot[robotKey] = key;
    } else {
      return null;
    }
  }

  return inversedRoot;
}

module.exports = inverseRobot;
