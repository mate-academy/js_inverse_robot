'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inversedRobot = {};

  for (const property in robot) {
    if (inversedRobot.hasOwnProperty(robot[property])) {
      return null;
    } else {
      inversedRobot[robot[property]] = property;
    }
  }

  return inversedRobot;
}

module.exports = inverseRobot;
