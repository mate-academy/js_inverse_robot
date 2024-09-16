'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const correctRobot = {};

  for (const [key, value] of Object.entries(robot)) {
    if (correctRobot.hasOwnProperty(value)) {
      return null;
    }

    correctRobot[value] = key;
  }

  return correctRobot;
}

module.exports = inverseRobot;
