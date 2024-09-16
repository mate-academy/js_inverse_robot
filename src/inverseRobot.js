'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let robotReverse = {};

  for (const key in robot) {
    const currentKey = robot[key];
    const currentValue = key;

    if (robotReverse.hasOwnProperty(currentKey)) {
      robotReverse = null;

      return robotReverse;
    } else {
      robotReverse[currentKey] = currentValue;
    }
  }

  return robotReverse;
}

module.exports = inverseRobot;
