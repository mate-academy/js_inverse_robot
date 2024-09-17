'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  let trueRobot = {};

  for (const key in robot) {
    if (trueRobot.hasOwnProperty(robot[key])) {
      trueRobot = null;

      return trueRobot;
    }

    trueRobot[robot[key]] = key;
  }

  return trueRobot;
}

module.exports = inverseRobot;
