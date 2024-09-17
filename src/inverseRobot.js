'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  const reverseRobot = {};

  for (const [key, value] of Object.entries(robot)) {
    if (!reverseRobot.hasOwnProperty(value)) {
      reverseRobot[value] = key;
    } else {
      return null;
    }
  }

  return reverseRobot;
}

module.exports = inverseRobot;
