'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const reversObj = {};

  for (const key in robot) {
    if (reversObj[robot[key]]) {
      return null;
    }
    reversObj[robot[key]] = key;
  }

  return reversObj;
}

module.exports = inverseRobot;
