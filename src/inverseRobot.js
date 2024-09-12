'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const restoredRobot = {};

  for (const key in robot) {
    if (restoredRobot.hasOwnProperty(robot[key])) {
      return null;
    }
    restoredRobot[robot[key]] = key;
  }

  return restoredRobot;
}

module.exports = inverseRobot;
