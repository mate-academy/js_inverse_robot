'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const copyObj = {};

  for (const key in robot) {
    if (copyObj[robot[key]]) {
      return null;
    }
    copyObj[robot[key]] = key;
  }

  return copyObj;
}

module.exports = inverseRobot;
