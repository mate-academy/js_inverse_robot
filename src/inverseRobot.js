'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newInverseRobot = {};

  for (const key in robot) {
    if (newInverseRobot[robot[key]]) {
      return null;
    }

    newInverseRobot[robot[key]] = key;
  }

  return newInverseRobot;
}

module.exports = inverseRobot;
