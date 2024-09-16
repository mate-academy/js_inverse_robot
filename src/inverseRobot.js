'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const normalRobot = {};

  for (const property in robot) {
    for (const normalProperty in normalRobot) {
      if (normalProperty === robot[property]) {
        return null;
      }
    }

    normalRobot[robot[property]] = property;
  }

  return normalRobot;
}

module.exports = inverseRobot;
