'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const correctRobot = {};

  for (const entry of Object.entries(robot)) {
    if (entry[1] in correctRobot) {
      return null;
    }
    correctRobot[entry[1]] = entry[0];
  }

  return correctRobot;
}

module.exports = inverseRobot;
