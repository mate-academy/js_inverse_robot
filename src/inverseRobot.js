'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newObj = {};

  for (const i in robot) {
    if (newObj[robot[i]]) {
      return null;
    } else {
      newObj[robot[i]] = i;
    }
  }

  return newObj;
}

module.exports = inverseRobot;
