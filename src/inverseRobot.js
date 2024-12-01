'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let rightRobot = {};

  for (const key in robot) {
    if (rightRobot.hasOwnProperty(robot[key])) {
      rightRobot = null;
      break;
    }

    rightRobot[robot[key]] = key;
  }

  return rightRobot;
}

module.exports = inverseRobot;
