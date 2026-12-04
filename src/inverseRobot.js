'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverseKeyRobot = {};

  for (const key in robot) {
    if (reverseKeyRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    reverseKeyRobot[robot[key]] = key;
  }

  return reverseKeyRobot;
}

module.exports = inverseRobot;
