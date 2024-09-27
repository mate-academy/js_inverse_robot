'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverseRobot = {};

  for (const property in robot) {
    if (reverseRobot.hasOwnProperty(robot[property])) {
      return null;
    }

    reverseRobot[robot[property]] = property;
  }

  return reverseRobot;
}

module.exports = inverseRobot;
