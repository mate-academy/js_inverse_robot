'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inversed = {};

  for (const key in robot) {
    if (robot[key] in inversed) {
      return null;
    }

    inversed[robot[key]] = key;
  }

  return inversed;
}

module.exports = inverseRobot;
