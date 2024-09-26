'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotWithInverse = {};

  for (const key in robot) {
    const inverseValue = robot[key];

    if (inverseValue in robotWithInverse) {
      return null;
    }

    robotWithInverse[inverseValue] = key;
  }

  return robotWithInverse;
}

module.exports = inverseRobot;
