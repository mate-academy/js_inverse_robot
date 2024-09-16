'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const [key, value] of Object.entries(robot)) {
    if (!inversedRobot[value]) {
      inversedRobot[value] = key;
    } else {
      return null;
    }
  }

  return inversedRobot;
}

module.exports = inverseRobot;
