'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const modifiedRobot = {};

  for (const key in robot) {
    if (modifiedRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    modifiedRobot[robot[key]] = key;
  }

  return modifiedRobot;
}

module.exports = inverseRobot;
