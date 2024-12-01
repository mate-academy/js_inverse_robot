'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const zbsRobot = {};

  for (const key in robot) {
    if (robot[key] in zbsRobot) {
      return null;
    } else {
      zbsRobot[robot[key]] = key;
    }
  }

  return zbsRobot;
}

module.exports = inverseRobot;
