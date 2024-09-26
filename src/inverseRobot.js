'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversRobot = {};

  for (const key in robot) {
    if (robot[key] in inversRobot) {
      return null;
    } else {
      inversRobot[robot[key]] = key;
    }
  }

  return inversRobot;
}

module.exports = inverseRobot;
