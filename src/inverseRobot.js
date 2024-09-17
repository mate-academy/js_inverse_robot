'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const obj = {};

  for (const key in robot) {
    const keyReverse = robot[key];
    const valueReverse = key;

    if (obj[keyReverse] !== undefined) {
      return null;
    }

    obj[keyReverse] = valueReverse;
  }

  return obj;
}

module.exports = inverseRobot;
