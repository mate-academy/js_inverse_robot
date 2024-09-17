'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverseRobot = {};

  for (const prop in robot) {
    if (reverseRobot.hasOwnProperty(robot[prop])) {
      return null;
    }
    reverseRobot[robot[prop]] = prop;
  }

  return reverseRobot;
}

module.exports = inverseRobot;
