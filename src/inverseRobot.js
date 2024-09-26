'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotReversed = {};

  for (const oldKey in robot) {
    const newKey = robot[oldKey];

    if (newKey in robotReversed) {
      return null;
    }

    robotReversed[newKey] = oldKey;
  }

  return robotReversed;
}

module.exports = inverseRobot;
