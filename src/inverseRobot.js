'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const correctOrder = {};

  for (const key in robot) {
    if (correctOrder[robot[key]]) {
      return null;
    }

    correctOrder[robot[key]] = key;
  }

  return correctOrder;
}

module.exports = inverseRobot;
