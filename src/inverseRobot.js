'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversedKeysRobot = {};

  for (const key in robot) {
    if (reversedKeysRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    reversedKeysRobot[robot[key]] = key;
  }

  return reversedKeysRobot;
}

module.exports = inverseRobot;
