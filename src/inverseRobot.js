'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const copyObj = {};

  for (const key in robot) {
    if (robot[key] in copyObj) {
      return null;
    }
    copyObj[robot[key]] = key;
  }

  return copyObj;
}

module.exports = inverseRobot;
