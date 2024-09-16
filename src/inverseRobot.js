'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversedRobot = {};

  for (const item in robot) {
    const key = robot[item];

    if (reversedRobot.hasOwnProperty(key)) {
      return null;
    } else {
      reversedRobot[key] = item;
    }
  }

  return reversedRobot;
}

module.exports = inverseRobot;
