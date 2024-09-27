'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotReverse = {};

  for (const key in robot) {
    const value = robot[key];

    if (robotReverse.hasOwnProperty(value)) {
      return null;
    }

    robotReverse[value] = key;
  }

  return robotReverse;
}

module.exports = inverseRobot;
