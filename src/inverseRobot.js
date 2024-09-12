'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const correctRobot = {};

  for (const [value, key] of Object.entries(robot)) {
    if (!correctRobot[key]) {
      correctRobot[key] = value;
    } else {
      return null;
    }
  }

  return correctRobot;
}

module.exports = inverseRobot;
