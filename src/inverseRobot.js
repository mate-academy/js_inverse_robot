'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const fixedRobot = {};

  for (const property in robot) {
    if (robot[property] in fixedRobot) {
      return null;
    }

    fixedRobot[robot[property]] = property;
  }

  return fixedRobot;
}

module.exports = inverseRobot;
