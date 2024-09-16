'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  const inversedRobot = {};

  for (const key in robot) {
    if (robot[key] in inversedRobot) {
      return null;
    } else {
      inversedRobot[robot[key]] = key;
    }
  }

  return inversedRobot;
}

module.exports = inverseRobot;
