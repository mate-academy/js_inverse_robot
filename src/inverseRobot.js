'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const [key, velue] of Object.entries(robot)) {
    if (!result[velue]) {
      result[velue] = key;
    } else {
      return null;
    }
  }

  return result;
}

module.exports = inverseRobot;
