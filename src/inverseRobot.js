'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repearedRobot = {};

  for (const key in robot) {
    if (repearedRobot.hasOwnProperty(robot[key])) {
      return null;
    }
    repearedRobot[robot[key]] = key;
  }

  return repearedRobot;
}

module.exports = inverseRobot;
