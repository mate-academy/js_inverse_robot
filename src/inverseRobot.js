'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const secondRobot = {};

  for (const key in robot) {
    if (secondRobot.hasOwnProperty(robot[key])) {
      return null;
    }
    secondRobot[robot[key]] = key;
  }

  return secondRobot;
}

module.exports = inverseRobot;
