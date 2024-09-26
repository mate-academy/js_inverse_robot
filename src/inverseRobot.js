'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let inverted = {};

  for (const [value, key] of Object.entries(robot)) {
    if (inverted[key] === undefined) {
      inverted[key] = value;
    } else {
      inverted = null;
      break;
    }
  }

  return inverted;
}

module.exports = inverseRobot;
