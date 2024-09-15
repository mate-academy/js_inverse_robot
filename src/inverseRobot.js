'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversed = {};

  for (const [key, value] of Object.entries(robot)) {
    if (value in inversed) {
      return null;
    }

    inversed[value] = key;
  }

  return inversed;
}

module.exports = inverseRobot;
