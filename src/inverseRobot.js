'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let correctRobot = {};

  for (const prop in robot) {
    if (correctRobot.hasOwnProperty(robot[prop])) {
      correctRobot = null;
      break;
    }
    correctRobot[robot[prop]] = prop;
  }

  return correctRobot;
}

module.exports = inverseRobot;
