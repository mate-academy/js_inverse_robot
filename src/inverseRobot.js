'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const trueRobot = {};

  for (const key in robot) {
    if (trueRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    trueRobot[robot[key]] = key;
  }

  return trueRobot;
}

module.exports = inverseRobot;
