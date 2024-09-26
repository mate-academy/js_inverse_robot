'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const normalRobot = {};

  for (const val in robot) {
    if (robot[val] in normalRobot) {
      return null;
    } else {
      normalRobot[robot[val]] = val;
    }
  }

  return normalRobot;
}

module.exports = inverseRobot;
