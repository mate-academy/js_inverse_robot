'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newObj = {};

  for (const key in robot) {
    const newVal = key;
    const newKey = robot[key];

    if (newObj[newKey]) {
      return null;
    }
    newObj[newKey] = newVal;
  }

  return newObj;
}

module.exports = inverseRobot;
