'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};
  const entries = Object.entries(robot);

  for (const [keyRobot, values] of entries) {
    if (newRobot[values]) {
      return null;
    }
    newRobot[values] = keyRobot;
  }

  return newRobot;
}

module.exports = inverseRobot;
