'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const rightRobot = {};

  for (const keys in robot) {
    if (rightRobot.hasOwnProperty(robot[keys])) {
      return null;
    }
    rightRobot[robot[keys]] = keys;
  }

  return rightRobot;
}

module.exports = inverseRobot;
