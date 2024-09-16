'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const correctRobot = {};

  for (const key in robot) {
    if (!correctRobot[robot[key]]) {
      correctRobot[robot[key]] = key;
    } else {
      return null;
    }
  }

  return correctRobot;
}

module.exports = inverseRobot;
