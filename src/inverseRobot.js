'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverseRobot = {};

  for (const key in robot) {
    if (reverseRobot[robot[key]]) {
      return null;
    } else {
      reverseRobot[robot[key]] = key;
    }
  }

  return reverseRobot;
}

module.exports = inverseRobot;
