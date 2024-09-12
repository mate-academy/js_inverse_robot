'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversedRobot = {};

  for (const property in robot) {
    if (reversedRobot.hasOwnProperty(robot[property])) {
      return null;
    }

    reversedRobot[robot[property]] = property;
  }

  return reversedRobot;
}

module.exports = inverseRobot;
