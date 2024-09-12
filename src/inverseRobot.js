'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotReverse = {};

  for (const key in robot) {
    const reversedKey = robot[key];

    if (reversedKey in robotReverse) {
      return null;
    }

    robotReverse[reversedKey] = key;
  }

  return robotReverse;
}

module.exports = inverseRobot;
