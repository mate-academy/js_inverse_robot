'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const copy = {};

  for (const key in robot) {
    const copyKey = robot[key];
    const copyVal = key;

    if (copy.hasOwnProperty(copyKey)) {
      return null;
    }
    copy[copyKey] = copyVal;
  }

  return copy;
}

module.exports = inverseRobot;
