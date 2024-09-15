'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const modifiedRobot = {};

  for (const key in robot) {
    if (robot[key] in modifiedRobot) {
      return null;
    }

    modifiedRobot[robot[key]] = key;
  }

  return modifiedRobot;
}

module.exports = inverseRobot;
