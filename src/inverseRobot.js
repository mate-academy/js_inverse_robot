'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newObj = {};

  for (const key in robot) {
    const newKeys = robot[key];
    const newValues = key;

    if (newObj.hasOwnProperty(newKeys)) {
      return null;
    }
    newObj[newKeys] = newValues;
  }

  return newObj;
}

module.exports = inverseRobot;
