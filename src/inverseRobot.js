'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inrsRobot = {};

  for (const key in robot) {
    if (inrsRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    inrsRobot[robot[key]] = key;
  }

  return inrsRobot;
}

module.exports = inverseRobot;
