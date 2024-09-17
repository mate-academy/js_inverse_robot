'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverseBot = {};

  for (const key in robot) {
    const val = robot[key];

    if (reverseBot.hasOwnProperty(val)) {
      return null;
    }
    reverseBot[val] = key;
  }

  return reverseBot;
}

module.exports = inverseRobot;
